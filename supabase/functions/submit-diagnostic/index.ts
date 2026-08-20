import { createClient } from 'npm:@supabase/supabase-js@2'
import { readLimitedBody, validateSubmission } from './validation.ts'

const allowedOrigins = (Deno.env.get('ALLOWED_ORIGINS') ?? 'http://localhost:5173')
  .split(',')
  .map((origin) => origin.trim())

function corsHeaders(origin: string | null) {
  const allowedOrigin = origin && allowedOrigins.includes(origin) ? origin : allowedOrigins[0]
  return {
    'Access-Control-Allow-Origin': allowedOrigin,
    'Access-Control-Allow-Headers': 'content-type',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Vary': 'Origin',
  }
}

function json(status: number, body: unknown, origin: string | null) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders(origin), 'Content-Type': 'application/json' },
  })
}

function getSecretKey() {
  const keyMap = Deno.env.get('SUPABASE_SECRET_KEYS')
  if (keyMap) {
    try {
      const parsed = JSON.parse(keyMap) as Record<string, string>
      if (parsed.default) return parsed.default
      const firstKey = Object.values(parsed)[0]
      if (firstKey) return firstKey
    } catch {
      // Fall through to legacy/local variables.
    }
  }
  return Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? Deno.env.get('SUPABASE_SECRET_KEY')
}

async function fingerprintRequest(request: Request, salt: string) {
  const forwardedFor = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? 'unknown'
  const encoded = new TextEncoder().encode(`${salt}|${forwardedFor}`)
  const digest = await crypto.subtle.digest('SHA-256', encoded)
  return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, '0')).join('')
}

Deno.serve(async (request) => {
  const origin = request.headers.get('Origin')
  if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: corsHeaders(origin) })
  if (request.method !== 'POST') return json(405, { error: 'method_not_allowed' }, origin)
  if (origin && !allowedOrigins.includes(origin)) return json(403, { error: 'origin_not_allowed' }, origin)
  const declaredLength = Number(request.headers.get('content-length') ?? 0)
  if (Number.isFinite(declaredLength) && declaredLength > 20_000) return json(413, { error: 'payload_too_large' }, origin)

  let rawBody: string | null
  try {
    rawBody = await readLimitedBody(request.body, 20_000)
  } catch {
    return json(400, { error: 'invalid_body' }, origin)
  }
  if (rawBody === null) return json(413, { error: 'payload_too_large' }, origin)

  let body: unknown
  try {
    body = JSON.parse(rawBody)
  } catch {
    return json(400, { error: 'invalid_json' }, origin)
  }
  const submission = validateSubmission(body)
  if (!submission) return json(400, { error: 'invalid_payload' }, origin)

  const supabaseUrl = Deno.env.get('SUPABASE_URL')
  const secretKey = getSecretKey()
  if (!supabaseUrl || !secretKey) return json(503, { error: 'storage_unavailable' }, origin)

  const client = createClient(supabaseUrl, secretKey, { auth: { persistSession: false } })
  const rateLimitSalt = Deno.env.get('RATE_LIMIT_SALT') ?? secretKey
  const fingerprintHash = await fingerprintRequest(request, rateLimitSalt)
  const { data: allowed, error: rateLimitError } = await client.rpc('allow_diagnostic_submission', {
    p_fingerprint_hash: fingerprintHash,
    p_limit: 5,
  })
  if (rateLimitError) return json(503, { error: 'rate_limit_unavailable' }, origin)
  if (!allowed) return json(429, { error: 'rate_limited' }, origin)

  const { data, error } = await client
    .from('diagnostic_leads')
    .insert({
      name: submission.name,
      phone: submission.phone,
      audience: submission.audience,
      total_score: submission.totalScore,
      category_scores: submission.categoryScores,
      weakest_category: submission.weakestCategory,
      answers: submission.answers,
      required_consent: true,
      marketing_consent: submission.marketingConsent,
      consent_version: submission.consentVersion,
    })
    .select('id')
    .single()

  if (error || !data) return json(500, { error: 'insert_failed' }, origin)
  return json(201, { id: data.id }, origin)
})
