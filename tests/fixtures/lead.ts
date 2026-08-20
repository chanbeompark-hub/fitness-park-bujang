import type { LeadInput } from '../../src/features/diagnostic/lead'

export const validLead: LeadInput = {
  name: '박찬범',
  phone: '010-1234-5678',
  audience: 'owner',
  totalScore: 55,
  categoryScores: { acquisition: 10, content: 15, conversion: 10, crm: 10, retention: 10 },
  weakestCategory: 'acquisition',
  answers: {
    'owner-acquisition-1': 5,
    'owner-acquisition-2': 5,
    'owner-content-1': 5,
    'owner-content-2': 5,
    'owner-conversion-1': 5,
    'owner-conversion-2': 5,
    'owner-crm-1': 5,
    'owner-crm-2': 5,
    'owner-retention-1': 5,
    'owner-retention-2': 5,
  },
  requiredConsent: true,
  marketingConsent: false,
  consentVersion: 'privacy-consent-v1-2026-08-20',
  website: '',
}
