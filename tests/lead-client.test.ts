import { describe, expect, it, vi } from 'vitest'
import { submitLead } from '../src/features/diagnostic/leadClient'
import { validLead } from './fixtures/lead'

describe('lead client', () => {
  it('posts a validated lead to the configured edge function', async () => {
    const fetcher = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ id: 'lead-id' }),
    })

    await expect(submitLead(validLead, fetcher, 'https://example.supabase.co/functions/v1/submit-diagnostic')).resolves.toEqual({
      ok: true,
      id: 'lead-id',
    })
    expect(fetcher).toHaveBeenCalledWith(
      'https://example.supabase.co/functions/v1/submit-diagnostic',
      expect.objectContaining({ method: 'POST' }),
    )
    const body = JSON.parse(fetcher.mock.calls[0][1].body)
    expect(body.phone).toBe('01012345678')
  })

  it('fails safely when database storage is not configured', async () => {
    const fetcher = vi.fn()
    await expect(submitLead(validLead, fetcher, '')).resolves.toEqual({ ok: false, reason: 'not_configured' })
    expect(fetcher).not.toHaveBeenCalled()
  })

  it('keeps server errors free of submitted personal data', async () => {
    const fetcher = vi.fn().mockResolvedValue({ ok: false, status: 500 })
    await expect(submitLead(validLead, fetcher, 'https://example.com/submit')).resolves.toEqual({ ok: false, reason: 'server_error' })
  })
})
