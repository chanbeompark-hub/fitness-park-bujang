# 박부장 FITNESS GROWTH OS Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 센터 대표와 개인 트레이너가 박부장의 마케팅 플랫폼 구축 경험을 확인하고, 무료 성장 진단과 동의 기반 리드 저장을 완료할 수 있는 반응형 웹사이트를 구축한다.

**Architecture:** React·TypeScript·Vite 정적 프론트엔드가 랜딩 콘텐츠와 진단 상태를 담당한다. 순수 도메인 함수가 진단 점수와 입력 검증을 수행하며, 동의한 리드는 Supabase Edge Function을 거쳐 RLS가 활성화된 Postgres 테이블에 저장된다.

**Tech Stack:** React 19.2.8, TypeScript 7.0.2, Vite 8.2.2, Motion 13.1.0, Lucide React 1.33.0, SUIT 2.0.5, Vitest 4.1.11, Testing Library 16.3.2, Playwright 1.62.1, Supabase Edge Functions/Postgres

**Spec:** `docs/superpowers/specs/2026-08-20-park-bujang-fitness-growth-os-design.md`

## Global Constraints

- 브랜드는 `박부장`, 방법론은 `FITNESS GROWTH OS`, 고객 트랙은 `OWNER OS`와 `TRAINER OS`다.
- 색상은 딥 네이비 `#06143D`, 로열 블루 `#0647FF`, 흰색 `#FFFFFF`, 네온 라임 `#B9FF35`만 핵심 역할에 사용한다.
- SUIT를 로컬 패키지에서 불러오고 한국어 본문 행간은 1.7–1.8, `word-break: keep-all`을 기본으로 한다.
- 실제 증거가 없는 수치, 후기, 인물 사진, 센터 사진, 로고를 만들지 않는다.
- 구축 사례는 `마케팅 플랫폼 시스템 구축 사례`로 표기한다.
- 기본 진단 결과는 개인정보 없이 확인할 수 있다.
- 이름·연락처 저장은 필수 동의 후에만 가능하고 마케팅 연락 동의는 별도 선택 항목이며 기본 미선택이다.
- 개인정보처리자는 `박부장`, 문의 이메일은 `pcbpcb1990@gmail.com`, 보유기간은 수집일로부터 1년이다.
- 네이버 교육 신청 CTA는 `https://naver.me/5ajgXgSg`로 연결한다.
- 비밀 키와 개인정보를 정적 번들, URL, 로그, 저장소에 포함하지 않는다.
- 공개 사이트는 320px, 360px, 390px, 430px과 데스크톱에서 가로 스크롤 없이 동작해야 한다.

---

## File Map

- `package.json`: 명령과 고정된 런타임·테스트 의존성
- `src/app/App.tsx`: 페이지 섹션 조합과 진단 진입점
- `src/app/content.ts`: 검증된 브랜드·사례·교육 카피
- `src/components/*.tsx`: 내비게이션, 히어로, 문제, 트랙, 루프, 생태계, 사례, 교육, 소개, CTA, 푸터
- `src/features/diagnostic/model.ts`: 질문, 답변, 점수, 결과 타입
- `src/features/diagnostic/questions.ts`: 대표·트레이너 진단 문항
- `src/features/diagnostic/scoring.ts`: 순수 점수 계산과 추천 생성
- `src/features/diagnostic/lead.ts`: 리드 입력 정규화·검증과 제출 타입
- `src/features/diagnostic/leadClient.ts`: Edge Function 호출 어댑터
- `src/features/diagnostic/Diagnostic.tsx`: 진단 UI 상태 흐름
- `src/features/privacy/PrivacyPanel.tsx`: 수집·이용과 선택 마케팅 동의 표시
- `src/styles/*.css`: 토큰, 기반, 레이아웃, 컴포넌트, 반응형, 모션 감소
- `supabase/migrations/202608200001_create_diagnostic_leads.sql`: 테이블, RLS, 만료 삭제 함수
- `supabase/functions/submit-diagnostic/index.ts`: 공개 입력 검증과 서버 저장
- `tests/*.test.ts(x)`: 도메인·컴포넌트 테스트
- `e2e/site.spec.ts`: 공개 경로, 진단, 반응형, 링크 검증
- `DESIGN_BRIEF.md`: 레퍼런스·시그니처·모션·검증 증거

---

### Task 1: 프로젝트 기반과 테스트 셸

**Files:**
- Create: `package.json`, `tsconfig.json`, `vite.config.ts`, `vitest.setup.ts`, `index.html`
- Create: `src/main.tsx`, `src/app/App.tsx`, `src/styles/tokens.css`, `src/styles/base.css`
- Test: `tests/app-shell.test.tsx`

**Interfaces:**
- Produces: `App(): JSX.Element`, `pnpm test`, `pnpm build`, `pnpm dev`

- [ ] **Step 1: 실패하는 앱 셸 테스트 작성**

```tsx
render(<App />)
expect(screen.getByRole('banner')).toBeInTheDocument()
expect(screen.getByRole('main')).toBeInTheDocument()
expect(screen.getByText('박부장')).toBeInTheDocument()
```

- [ ] **Step 2: 실패 확인**

Run: `pnpm test -- tests/app-shell.test.tsx`
Expected: FAIL because `src/app/App.tsx` does not exist.

- [ ] **Step 3: Vite·React·Vitest 설정과 최소 앱 구현**

```tsx
export function App() {
  return <><header role="banner">박부장</header><main /></>
}
```

`package.json`에는 `dev`, `build`, `test`, `test:run`, `e2e` 스크립트와 계획 헤더의 고정 버전을 넣는다. `@sun-typeface/suit/variable.css`를 `src/main.tsx`에서 불러온다.

- [ ] **Step 4: 테스트와 빌드 통과 확인**

Run: `pnpm test:run -- tests/app-shell.test.tsx && pnpm build`
Expected: PASS and `dist/` generated.

- [ ] **Step 5: 커밋**

```bash
git add package.json pnpm-lock.yaml tsconfig.json vite.config.ts vitest.setup.ts index.html src tests/app-shell.test.tsx
git commit -m "chore: scaffold fitness growth site"
```

---

### Task 2: 진단 도메인과 점수 계산

**Files:**
- Create: `src/features/diagnostic/model.ts`
- Create: `src/features/diagnostic/questions.ts`
- Create: `src/features/diagnostic/scoring.ts`
- Test: `tests/diagnostic-scoring.test.ts`

**Interfaces:**
- Produces: `Audience = 'owner' | 'trainer'`
- Produces: `Category = 'acquisition' | 'content' | 'conversion' | 'crm' | 'retention'`
- Produces: `calculateResult(audience: Audience, answers: Record<string, 0 | 5 | 10>): DiagnosticResult`
- Produces: `getQuestions(audience: Audience): DiagnosticQuestion[]`

- [ ] **Step 1: 대표·트레이너 문항 수와 점수 구간 테스트 작성**

```ts
expect(getQuestions('owner')).toHaveLength(10)
expect(getQuestions('trainer')).toHaveLength(10)
expect(calculateResult('owner', allZero).stage).toBe('foundation')
expect(calculateResult('owner', allTen).totalScore).toBe(100)
expect(calculateResult('owner', mixed).recommendations).toHaveLength(3)
```

- [ ] **Step 2: 실패 확인**

Run: `pnpm test:run -- tests/diagnostic-scoring.test.ts`
Expected: FAIL because diagnostic modules do not exist.

- [ ] **Step 3: 질문과 순수 계산 함수 구현**

```ts
export type DiagnosticResult = {
  totalScore: number
  stage: 'foundation' | 'systemizing' | 'optimizing' | 'scaling'
  categoryScores: Record<Category, number>
  weakestCategory: Category
  recommendations: [string, string, string]
}
```

각 영역에 정확히 두 문항을 두고 동점인 취약 영역은 `acquisition → content → conversion → crm → retention` 순으로 일관되게 선택한다.

- [ ] **Step 4: 전체 점수 테스트 통과 확인**

Run: `pnpm test:run -- tests/diagnostic-scoring.test.ts`
Expected: PASS.

- [ ] **Step 5: 커밋**

```bash
git add src/features/diagnostic tests/diagnostic-scoring.test.ts
git commit -m "feat: add fitness growth diagnostic model"
```

---

### Task 3: 리드 검증, 개인정보 동의, Supabase 저장 경계

**Files:**
- Create: `src/features/diagnostic/lead.ts`
- Create: `src/features/diagnostic/leadClient.ts`
- Create: `src/features/privacy/PrivacyPanel.tsx`
- Create: `supabase/migrations/202608200001_create_diagnostic_leads.sql`
- Create: `supabase/functions/submit-diagnostic/index.ts`
- Create: `.env.example`
- Test: `tests/lead-validation.test.ts`
- Test: `tests/lead-client.test.ts`

**Interfaces:**
- Produces: `validateLeadInput(input: LeadInput): ValidationResult`
- Produces: `submitLead(input: LeadSubmission, fetcher?: typeof fetch): Promise<SubmitResult>`
- Consumes: `Audience`, `DiagnosticResult`, answer map from Task 2

- [ ] **Step 1: 이름·연락처·동의 검증 실패 테스트 작성**

```ts
expect(validateLeadInput({ ...valid, name: '' }).ok).toBe(false)
expect(validateLeadInput({ ...valid, phone: '123' }).ok).toBe(false)
expect(validateLeadInput({ ...valid, requiredConsent: false }).ok).toBe(false)
expect(validateLeadInput(valid)).toEqual({ ok: true, value: expect.objectContaining({ phone: '01012345678' }) })
```

- [ ] **Step 2: 클라이언트 네트워크 테스트 작성과 실패 확인**

```ts
const fetcher = vi.fn().mockResolvedValue({ ok: true, json: async () => ({ id: 'lead-id' }) })
await expect(submitLead(validSubmission, fetcher)).resolves.toEqual({ ok: true, id: 'lead-id' })
expect(fetcher).toHaveBeenCalledWith(expect.stringContaining('/submit-diagnostic'), expect.objectContaining({ method: 'POST' }))
```

Run: `pnpm test:run -- tests/lead-validation.test.ts tests/lead-client.test.ts`
Expected: FAIL because lead modules do not exist.

- [ ] **Step 3: 프론트 검증과 제출 어댑터 구현**

연락처는 숫자만 남겨 `01012345678` 형태로 정규화한다. 이름은 2–30자, 연락처는 10–11자리, 필수 동의는 `true`, 허니팟은 빈 값이어야 한다. 환경변수가 없으면 `{ ok: false, reason: 'not_configured' }`를 반환하고 개인정보를 로그에 쓰지 않는다.

- [ ] **Step 4: SQL과 Edge Function 구현**

```sql
alter table public.diagnostic_leads enable row level security;
revoke all on public.diagnostic_leads from anon, authenticated;
create index diagnostic_leads_expires_at_idx on public.diagnostic_leads (expires_at);
```

Edge Function은 CORS 허용 출처, JSON 크기, 동일한 필드 검증을 적용하고 서버 secret으로 insert한다. `expires_at`은 `created_at + interval '1 year'`로 데이터베이스가 계산한다. 만료 삭제 함수는 `security definer`와 고정 `search_path`를 사용한다.

- [ ] **Step 5: 테스트 통과와 비밀 스캔**

Run: `pnpm test:run -- tests/lead-validation.test.ts tests/lead-client.test.ts`
Expected: PASS.

Run: `rg -n "service_role|sb_secret_|SUPABASE_SECRET" src index.html`
Expected: no matches.

- [ ] **Step 6: 커밋**

```bash
git add src/features/diagnostic src/features/privacy supabase .env.example tests/lead-*.test.ts
git commit -m "feat: add consented diagnostic lead storage boundary"
```

---

### Task 4: 브랜드 랜딩 콘텐츠와 사례 생태계

**Files:**
- Create: `src/app/content.ts`
- Create: `src/components/SiteHeader.tsx`, `Hero.tsx`, `Problems.tsx`, `AudienceTracks.tsx`
- Create: `src/components/GrowthLoop.tsx`, `PlatformEcosystem.tsx`, `CaseStudies.tsx`
- Create: `src/components/Programs.tsx`, `About.tsx`, `FinalCta.tsx`, `SiteFooter.tsx`
- Modify: `src/app/App.tsx`
- Test: `tests/landing-content.test.tsx`

**Interfaces:**
- Produces: accessible section ids `top`, `tracks`, `framework`, `cases`, `diagnostic`, `programs`, `about`
- Produces: Task 5가 실제 진단 UI로 교체할 `id="diagnostic"` 섹션 경계

- [ ] **Step 1: 사실성·내비게이션·CTA 테스트 작성**

```tsx
render(<App />)
expect(screen.getByRole('heading', { name: /피트니스 사업을/ })).toBeVisible()
expect(screen.getAllByText('마케팅 플랫폼 시스템 구축 사례').length).toBeGreaterThan(0)
expect(screen.queryByText(/\+\d+%/)).not.toBeInTheDocument()
expect(screen.getByRole('link', { name: /교육 참가 신청/ })).toHaveAttribute('href', 'https://naver.me/5ajgXgSg')
```

- [ ] **Step 2: 실패 확인**

Run: `pnpm test:run -- tests/landing-content.test.tsx`
Expected: FAIL because content sections are absent.

- [ ] **Step 3: 검증된 카피와 섹션 구현**

`content.ts`에는 네이버 지역검색, 블로그, 클립, 당근 소식, 스토리, 단골, Threads, CRM, 블로그 체험단, 지역 플랫폼을 다섯 시스템 그룹으로 저장한다. 모든 목록은 텍스트가 제거되어도 서로 다른 공간 역할을 갖도록 루프·지도·인덱스 형식으로 배치한다.

- [ ] **Step 4: 테스트와 접근 가능한 구조 확인**

Run: `pnpm test:run -- tests/landing-content.test.tsx`
Expected: PASS with one `h1`, labeled navigation, external link `rel="noreferrer"`.

- [ ] **Step 5: 커밋**

```bash
git add src/app src/components tests/landing-content.test.tsx
git commit -m "feat: build Park Bujang brand landing content"
```

---

### Task 5: 상호작용 진단 UI

**Files:**
- Create: `src/features/diagnostic/Diagnostic.tsx`
- Create: `src/features/diagnostic/DiagnosticResult.tsx`
- Modify: `src/app/App.tsx`
- Test: `tests/diagnostic-ui.test.tsx`

**Interfaces:**
- Consumes: `getQuestions`, `calculateResult`, `validateLeadInput`, `submitLead`, `PrivacyPanel`
- Produces: 유형 선택 → 10문항 → 익명 결과 → 선택적 리드 저장 → 재시작 흐름

- [ ] **Step 1: 정상·미응답·저장 실패 UI 테스트 작성**

```tsx
render(<Diagnostic submitLeadFn={submitStub} />)
await user.click(screen.getByRole('button', { name: /센터 대표/ }))
await user.click(screen.getByRole('button', { name: /다음/ }))
expect(screen.getByRole('alert')).toHaveTextContent('답변을 선택해 주세요')
// answer all questions, verify score, enter lead, consent, and submit
expect(await screen.findByText(/정보가 저장되지 않았습니다/)).toBeVisible()
```

- [ ] **Step 2: 실패 확인**

Run: `pnpm test:run -- tests/diagnostic-ui.test.tsx`
Expected: FAIL because `Diagnostic` does not exist.

- [ ] **Step 3: 상태 머신형 UI 구현**

단계는 `audience | questions | result | lead-saved`로 제한한다. 답변은 React state에만 보관하며 결과 표시 전에는 개인정보 입력을 요구하지 않는다. 제출 중에는 중복 클릭을 막고 실패해도 `DiagnosticResult`를 유지한다.

- [ ] **Step 4: 테스트와 전체 회귀 통과 확인**

Run: `pnpm test:run`
Expected: all unit/component tests PASS.

- [ ] **Step 5: 커밋**

```bash
git add src/features/diagnostic src/app/App.tsx tests/diagnostic-ui.test.tsx
git commit -m "feat: add interactive growth diagnostic"
```

---

### Task 6: 레퍼런스 기반 시각 시스템, 모션, 반응형

**Files:**
- Create: `DESIGN_BRIEF.md`
- Create: `src/styles/layout.css`, `src/styles/components.css`, `src/styles/responsive.css`, `src/styles/motion.css`
- Modify: all public components to add semantic class names and Motion choreography
- Create: `playwright.config.ts`
- Create: `e2e/site.spec.ts`

**Interfaces:**
- Consumes: all components and diagnostic states
- Produces: desktop/mobile visual system and motion with reduced-motion fallback

- [ ] **Step 1: JH Design 필수 레퍼런스 기록과 브리프 검증**

`DESIGN_BRIEF.md`에 실제 확인한 구조·상호작용·시각 레퍼런스 최대 3개, 로컬 컴포넌트 매핑, 시그니처 구성, 모션 스토리보드, 모바일 변환을 기록한다.

Run: `node "C:\Users\박찬범\.codex\skills\jh-design\scripts\validate-design-brief.mjs" DESIGN_BRIEF.md`
Expected: PASS.

- [ ] **Step 2: 실패하는 E2E 계약 작성**

```ts
test('mobile has no horizontal overflow and primary action is visible', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/')
  await expect(page.getByRole('link', { name: /무료 성장 진단/ })).toBeVisible()
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390)
})
```

- [ ] **Step 3: 토큰·시그니처·모션 구현**

히어로는 비대칭 약속/루프 구성, 생태계는 고객 이동 경로, 사례는 인덱스형 서사를 사용한다. 진입 모션은 `label → headline → copy → CTA → loop` 순으로 조립하고 버튼·대상 선택·사례·진단·결과에 최소 세 가지 마이크로인터랙션을 적용한다.

- [ ] **Step 4: 모바일 변환과 모션 감소 구현**

860px 이하에서 히어로와 결과를 단일 열로 재배치하고, 문단 폭·버튼 높이·한국어 줄바꿈을 조정한다. `@media (prefers-reduced-motion: reduce)`에서는 animation과 smooth scroll을 제거한다.

- [ ] **Step 5: E2E와 빌드 실행**

Run: `pnpm build && pnpm e2e`
Expected: PASS for navigation, diagnostic first-use/error/normal paths, external Naver link, and 320/360/390/430 widths.

- [ ] **Step 6: 커밋**

```bash
git add DESIGN_BRIEF.md src playwright.config.ts e2e
git commit -m "feat: apply Park Bujang visual system"
```

---

### Task 7: 개인정보 문서, 운영 설정, 최종 검증

**Files:**
- Create: `PRIVACY.md`
- Create: `README.md`
- Modify: `src/components/SiteFooter.tsx`, `.env.example`, `DESIGN_BRIEF.md`
- Test: `tests/privacy-content.test.tsx`

**Interfaces:**
- Produces: 운영자가 Supabase migration/function을 배포하고 환경변수를 설정할 수 있는 정확한 절차

- [ ] **Step 1: 개인정보 고지 필수 항목 테스트 작성**

```tsx
render(<App />)
await user.click(screen.getByRole('button', { name: /개인정보 처리방침/ }))
expect(screen.getByText('박부장')).toBeVisible()
expect(screen.getByText('pcbpcb1990@gmail.com')).toBeVisible()
expect(screen.getByText(/수집일로부터 1년/)).toBeVisible()
```

- [ ] **Step 2: 처리방침과 운영 문서 구현**

`PRIVACY.md`와 사이트 패널에 처리자, 목적, 항목, 기간, 거부권, 삭제 요청, 선택 마케팅 동의를 동일하게 표기한다. `README.md`에는 `pnpm install`, `pnpm dev`, `pnpm test:run`, `pnpm build`, Supabase migration/Edge Function 배포, 환경변수 설정, 1년 자동 삭제 확인 절차를 기록한다.

- [ ] **Step 3: 전체 자동 검증**

Run: `pnpm test:run && pnpm build && pnpm e2e`
Expected: all PASS.

- [ ] **Step 4: 비밀·허위 데이터·플레이스홀더 스캔**

Run: `rg -n "T[B]D|T[O]DO|lorem|sb_secret_|service_role|문의 \+|매출 \+|재등록 \+" --glob '!pnpm-lock.yaml' --glob '!docs/superpowers/**' .`
Expected: no secrets, fake claims, or unfinished product copy.

- [ ] **Step 5: 데스크톱·모바일·모션 증거와 브리프 갱신**

1440px와 320/360/390/430px에서 첫 화면, 사례, 진단 결과, 오류 상태를 직접 확인한다. 5–10초의 진입 순차 상태 또는 동일한 프레임 증거를 캡처하고 `DESIGN_BRIEF.md` acceptance evidence에 실제 결과를 기록한다.

- [ ] **Step 6: 최종 커밋**

```bash
git add README.md PRIVACY.md src/components/SiteFooter.tsx .env.example DESIGN_BRIEF.md tests/privacy-content.test.tsx
git commit -m "docs: add privacy and operations guidance"
```
