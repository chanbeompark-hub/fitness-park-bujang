# 박부장 FITNESS GROWTH OS

센터 대표·운영자와 개인 트레이너를 위한 포트폴리오, 교육 프로그램, 100점 성장 진단을 하나의 페이지에 구성한 React 웹사이트입니다.

## 로컬 실행

Node.js 22 이상과 pnpm을 기준으로 합니다.

```bash
pnpm install
pnpm dev
```

품질 검증 명령:

```bash
pnpm test:run
pnpm build
pnpm e2e
```

## 진단 DB 연결

개인정보를 입력하지 않아도 진단 결과를 확인할 수 있습니다. 사용자가 필수 수집 동의 후 저장을 선택한 경우에만 Supabase Edge Function을 통해 서버에 저장됩니다.

1. Supabase 프로젝트를 생성합니다.
2. Supabase CLI로 로그인하고 이 프로젝트를 연결합니다.
3. DB 마이그레이션과 Edge Function을 배포합니다.

```bash
supabase link --project-ref YOUR_PROJECT_REF
supabase db push
supabase functions deploy submit-diagnostic --no-verify-jwt
```

4. Edge Function의 허용 출처와 요청 지문 해시에 사용할 충분히 긴 무작위 salt를 설정합니다. 여러 도메인은 쉼표로 구분합니다.

```bash
supabase secrets set ALLOWED_ORIGINS=https://YOUR_DOMAIN.example RATE_LIMIT_SALT=YOUR_LONG_RANDOM_VALUE
```

Supabase가 Function 런타임에 제공하는 `SUPABASE_URL`과 `SUPABASE_SECRET_KEYS`를 사용하며, 레거시 프로젝트에서는 `SUPABASE_SERVICE_ROLE_KEY`로 자동 대체됩니다. 이 서버 전용 키를 `VITE_` 변수에 넣으면 안 됩니다.

5. `.env.example`을 `.env.local`로 복사한 뒤 배포된 함수 URL을 지정합니다.

```env
VITE_LEAD_ENDPOINT=https://YOUR_PROJECT_REF.supabase.co/functions/v1/submit-diagnostic
```

6. Supabase SQL Editor에서 `cron.job`의 `delete-expired-diagnostic-leads`와 `delete-expired-diagnostic-rate-limits` 작업이 등록됐는지 확인합니다. 매일 만료된 진단과 오래된 요청 제한 기록이 삭제됩니다.

DB가 연결되지 않은 상태에서는 개인정보가 저장되지 않으며, 화면에 저장 실패 안내가 표시되고 익명 진단 결과는 유지됩니다.

## 주요 파일

- `src/app/content.ts`: 포트폴리오·플랫폼·메시지 콘텐츠
- `src/features/diagnostic/`: 진단 문항, 점수 계산, 저장 경계
- `supabase/migrations/`: RLS 및 1년 보유기간 자동 삭제 정책
- `supabase/functions/submit-diagnostic/`: 서버 측 검증 및 저장 함수
- `PRIVACY.md`: 운영 전 검토할 개인정보 처리방침 원문

## 운영 전 체크

- 실제 운영 도메인을 `ALLOWED_ORIGINS`에 등록
- 진단 결과 저장이 Supabase에 정상 반영되는지 확인
- 같은 브라우저·네트워크에서 시간당 5회를 초과하면 HTTP 429가 반환되는지 확인
- 개인정보 열람·삭제 요청 처리 절차 마련
- 사이트 운영 주체의 실제 상호·주소·연락처가 추가로 필요한지 법률 전문가에게 검토
- 네이버폼 링크와 교육 모집 상태 확인
