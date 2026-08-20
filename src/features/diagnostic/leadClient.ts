import { validateLeadInput, type LeadInput } from './lead'

export type SubmitResult =
  | { ok: true; id: string }
  | { ok: false; reason: 'validation' | 'not_configured' | 'server_error' | 'network_error'; message?: string }

export async function submitLead(
  input: LeadInput,
  fetcher: typeof fetch = fetch,
  endpoint = import.meta.env.VITE_LEAD_ENDPOINT ?? '',
): Promise<SubmitResult> {
  const validation = validateLeadInput(input)
  if (!validation.ok) {
    return { ok: false, reason: 'validation', message: validation.message }
  }
  if (!endpoint) {
    return { ok: false, reason: 'not_configured' }
  }

  try {
    const response = await fetcher(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(validation.value),
    })
    if (!response.ok) {
      return { ok: false, reason: 'server_error' }
    }
    const data = (await response.json()) as { id?: string }
    return data.id ? { ok: true, id: data.id } : { ok: false, reason: 'server_error' }
  } catch {
    return { ok: false, reason: 'network_error' }
  }
}
