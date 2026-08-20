import { createClient } from 'npm:@supabase/supabase-js@2'

const consentVersion = 'privacy-consent-v1-2026-08-20'
const categories = ['acquisition', 'content', 'conversion', 'crm', 'retention'] as const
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

function isValidPayload(value: Record<string, unknown>) {
  const name = typeof value.name === 'string' ? value.name.trim() : ''
  const phone = typeof value.phone === 'string' ? value.phone.replace(/\D/g, '') : ''
  const scores = value.categoryScores as Record<string, unknown> | undefined
  const answers = value.answers as Record<string, unknown> | undefined
  const validScores = scores && categories.every((category) => Number.isInteger(scores[category]) && Number(scores[category]) >= 0 && Number(scores[category]) <= 20)
  const validAnswers = answers && Object.keys(answers).length === 10 && Object.values(answers).every((answer) => [0, 5, 10].includes(Number(answer)))

  return name.length >= 2 && name.length <= 30
    && /^0\d{9,10}$/.test(phone)
    && ['owner', 'trainer'].includes(String(value.audience))
    && Number.isInteger(value.totalScore) && Number(value.totalScore) >= 0 && Number(value.totalScore) <= 100
    && categories.includes(value.weakestCategory as typeof categories[number])
    && validScores
    && validAnswers
    && value.requiredConsent === true
    && typeof value.marketingConsent === 'boolean'
    && value.consentVersion === consentVersion
    && value.website === ''
}

Deno.serve(async (request) => {
  const origin = request.headers.get('Origin')
  if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: corsHeaders(origin) })
  if (request.method !== 'POST') return json(405, { error: 'method_not_allowed' }, origin)
  if (origin && !allowedOrigins.includes(origin)) return json(403, { error: 'origin_not_allowed' }, origin)
  if (Number(request.headers.get('Content-Length') ?? 0) > 20_000) return json(413, { error: 'payload_too_large' }, origin)

  let body: Record<string, unknown>
  try {
    body = await request.json()
  } catch {
    return json(400, { error: 'invalid_json' }, origin)
  }
  if (!isValidPayload(body)) return json(400, { error: 'invalid_payload' }, origin)

  const supabaseUrl = Deno.env.get('SUPABASE_URL')
  const secretKey = Deno.env.get('SUPABASE_SECRET_KEY')
  if (!supabaseUrl || !secretKey) return json(503, { error: 'storage_unavailable' }, origin)

  const client = createClient(supabaseUrl, secretKey, { auth: { persistSession: false } })
  const { data, error } = await client
    .from('diagnostic_leads')
    .insert({
      name: String(body.name).trim(),
      phone: String(body.phone).replace(/\D/g, ''),
      audience: body.audience,
      total_score: body.totalScore,
      category_scores: body.categoryScores,
      weakest_category: body.weakestCategory,
      answers: body.answers,
      required_consent: true,
      marketing_consent: body.marketingConsent,
      consent_version: body.consentVersion,
    })
    .select('id')
    .single()

  if (error || !data) return json(500, { error: 'insert_failed' }, origin)
  return json(201, { id: data.id }, origin)
})
