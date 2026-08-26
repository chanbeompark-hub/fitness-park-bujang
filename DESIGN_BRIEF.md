# Design Brief

## Product job

센터 대표와 개인 트레이너가 박부장의 시스템 구축 경험을 확인하고, 자신의 고객 유입·상담·CRM 병목을 진단한 뒤 동의 기반 상담 또는 교육 신청으로 이동한다.

## Direction

딥 네이비 무대 위에서 강한 로열 블루가 정보 구조를 만들고 네온 라임이 다음 행동만 표시하는, 비대칭 운영 시스템 인덱스형 브랜드 사이트.

## Brand reading

- Immutable identity: 박부장, FITNESS GROWTH OS, OWNER OS, TRAINER OS, 현장 기반 운영·마케팅 포지션
- Repeatable shapes/materials: 직선형 인덱스, 1px 시스템 라인, 단계 번호, 이동 화살표, 비대칭 열, 8px 이하 모서리
- Existing inconsistencies to remove: 같은 크기의 카드 반복, 근거 없는 성과 숫자, 스톡 사진, 장식용 그라데이션, 과도한 둥근 버튼
- Media provenance: 2026-08-21 사용자 제공 사진에서 박부장 인물만 분리한 투명 PNG 3장을 사용. 프로필 전신은 첫 화면의 핵심 인물로, 리딩·SOHO 강의 인물은 관련 섹션의 저채도 워터마크로 제한하며 중복·저화질 사진은 배제
- Typography: SUIT Variable 400–900. 한글·영문·숫자 폭이 안정적이며 운영 시스템과 점수 정보를 같은 어조로 표현

## Reference evidence

### Reference A — Acquisition.com home

- Source: https://www.acquisition.com/
- Checked: 2026-08-20
- Screen: desktop home hero, `FREE ADVANCED TRAINING` course index, FAQ, founder proof, legal disclaimer
- Audience: 성장을 원하는 사업자
- Observed composition: 첫 약속과 CTA 뒤에 무료 교육을 이름·행동·비용 상태로 즉시 인덱싱하고, 이후 FAQ와 설립자 증거를 배치
- Observed typography and controls: Poppins 800, desktop training heading 36px centered; 주요 CTA 55px 높이, 보라색 배경과 흰 글자, 100px pill
- Adapt: 긴 설명 전에 대상의 성장 질문, 증명 가능한 무료 자원/교육을 이름과 행동으로 빠르게 인덱싱, 과장 결과에 대한 책임 문구
- Do not copy: 인물 이미지, 보라색, pill 버튼, 소유 수치, 강좌 이름, 문구, 중앙 정렬 중심의 전체 레이아웃
- Mobile evidence: 자동 뷰포트 오버라이드가 기존 탭에 반영되지 않아 실측 불가. 본 프로젝트는 별도 Playwright 320–430px 검증으로 모바일 구조를 결정

### Reference B — GOV.UK question pages

- Source: https://design-system.service.gov.uk/patterns/question-pages/
- Checked: 2026-08-20
- Screen: embedded `Where do you live?` question state and validation guidance
- Audience: 정보를 정확히 입력해야 하는 일반 사용자
- Observed anatomy: 뒤로 가기, 한 페이지 한 질문, 명확한 선택지, 계속 버튼, 필요 시 진행 표시
- Observed state rule: 다음 행동 시점에 검증하고, 오류가 나도 기존 입력을 유지하며, 선택 정보는 선택임을 명시
- Adapt: 진단 한 번에 한 질문, 이전/다음, 1/10 진행률, 다음 클릭 후 인라인 오류, 결과 유지 상태
- Do not copy: GOV.UK 검정·노랑 시각 체계, 정부 헤더, 문구, 컴포넌트 외형
- Mobile behavior: 패턴 자체가 한 질문·단일 주열이므로 작은 화면에서도 행동 순서를 바꾸지 않고 선택지를 세로 배치

### Reference C — Motion scroll-triggered example

- Source: https://motion.dev/examples/react-scroll-triggered
- Checked: 2026-08-20
- Screen: live example and source for `initial` → `whileInView` card sequence
- Observed motion anatomy: viewport 진입을 트리거로 변형·위치가 스프링 전환되고 각 항목이 동일 문법을 반복
- Adapt: `whileInView`와 variants를 사용한 16–24px 상승·선명화, `once: true`, 목록 stagger, 상태 선택 layout feedback
- Do not copy: 큰 회전, bounce 0.4, 음식 카드, 컬러 스플래시, 과장된 300px 이동
- Mobile behavior: 동일 진입 문법을 유지하되 이동 거리를 절반으로 줄이고 진단 단계 전환을 우선

## Reference synthesis

- Structure comes from: Acquisition.com의 약속 → 무료 교육 인덱스 → 증거 → 행동 순서
- Interaction comes from: GOV.UK의 한 질문·한 행동·뒤로 가기·제출 시 검증 원칙
- Visual tone comes from: 박부장 승인 팔레트와 SUIT, Acquisition.com의 굵은 사업자 대상 위계는 밀도 원칙만 차용
- Hook/copy energy comes from: 사업자의 병목을 질문하고 현장 시스템으로 답하는 짧은 긴장 → 약속 → 구축 증거 구조
- Motion/media behavior comes from: Motion의 viewport-triggered variants와 한 가지 반복 문법
- The final screen will not copy: 어떤 레퍼런스의 로고, 인물, 문구, 수치, 이미지, 전체 레이아웃, 과장 모션

## Reference implementation map

| Reference evidence | Extracted principle | Local component | Motion/state | Mobile translation | Acceptance evidence |
|---|---|---|---|---|---|
| Acquisition home hero and free training index | 약속 뒤에 실제 무료 자원과 선택을 인덱싱 | `Hero.tsx`, `Programs.tsx`, `CaseStudies.tsx` | hero copy → CTA → growth loop stagger | 큰 인덱스 레일을 제거하고 약속·CTA·루프 순서로 재배치 | 1440 hero와 390 first viewport 캡처에서 CTA와 루프 확인 |
| GOV.UK question page example | 한 번에 한 질문, 뒤로, 진행률, 제출 시 오류 | `Diagnostic.tsx`, `PrivacyPanel.tsx` | 선택 상태, 다음 단계, 오류·저장 상태 전환 | 선택지 3개를 세로 52px 이상 터치 영역으로 유지 | normal/error/result E2E와 390 진단 캡처 |
| Motion scroll-triggered live example | 동일 variants를 viewport 진입에 반복 | `Reveal.tsx`, `GrowthLoop.tsx`, `PlatformEcosystem.tsx` | 0.55s ease, 0.07s stagger, once; reduced motion 즉시 표시 | 이동 24px → 12px, stagger 간격 축소 | 순차 3프레임 캡처와 reduced-motion E2E |
| 사용자 제공 사진에서 분리한 인물 3장 | 사각 사진틀 없이 인물 자체를 여백과 결합해 실제 현장성을 전달 | `Hero.tsx`, `Programs.tsx`, `About.tsx` | 프로필 조립, 보조 인물 viewport 상승·선명화 | 첫 화면에 전신 인물을 유지하고 보조 인물은 레이아웃을 밀지 않는 저투명도 워터마크로 변환 | 투명 PNG 로드 E2E, 320–430px overflow, desktop/mobile visual QA |
| 실제 운영·교육 범위 | 로고 콜라주 대신 마케팅 툴 교육과 채널별 역할을 아이콘·이름·기능으로 인덱싱 | `Hero.tsx`의 `hero-platform-map` | 교육 모듈 라임 강조, 인물과 함께 assemble identity, 행 hover 강조 | 390–430px 3×2, 320–360px 1열로 전환해 인물과 비중첩 | 6모듈 접근성 테스트, 모든 모바일 폭 좌표 비중첩 E2E, v4 캡처 |

## Signature composition and component

- Signature composition: 첫 화면 왼쪽의 3행 약속, 오른쪽 박부장 대형 전신 누끼, 그 사이의 마케팅 툴 교육·블로그·플레이스·당근·Threads·Instagram 6모듈 맵, 인물 하단 가로형 FITNESS GROWTH LOOP가 하나의 운영 설계 도면처럼 보이는 비대칭 구성
- Signature component: 플랫폼 로고 카드가 아니라 `ATTRACT → CONVERT → RETAIN` 고객 이동 레일 위에 다섯 마케팅 시스템이 서로 다른 폭과 위치로 연결되는 Platform Ecosystem

## Motion storyboard

| Beat | Trigger | Elements | From → to | Duration/ease | Purpose | Reduced motion |
|---|---|---|---|---|---|---|
| Assemble identity | first paint | eyebrow, h1 lines, lead, CTA, 전문성 라벨, 인물, 가로형 hero loop | opacity 0/y 24 → opacity 1/y 0, loop scaleX 0 → 1 | 0.48–0.9s cubic-bezier(.2,.8,.2,1), 0.08s stagger | 첫 3초에 사람→전문 분야→시스템 순서로 신뢰를 형성 | 최종 위치에 즉시 표시 |
| Reveal proof | section enters 20% | case index rows and ecosystem nodes | opacity .2/y 20 → opacity 1/y 0 | 0.55s, 0.07s stagger | 플랫폼 나열이 고객 이동 구조로 조립됨을 설명 | 즉시 표시, 연결선 유지 |
| Answer selection | click/tap | selected answer, check, next state | border/background/layout emphasis | 0.18s ease-out | 현재 답변을 명확히 확인 | 색·아이콘 상태만 즉시 변경 |
| Score reveal | result state | score, bars, priority panel | number state + bar width 0 → score | 0.6s ease-out | 총점보다 병목 영역을 먼저 이해 | 최종 숫자·막대 즉시 표시 |
| Hover/focus | pointer/keyboard | buttons, links, case rows | y 0 → -2px, arrow +3px, visible focus ring | 0.16s ease-out | 클릭 가능성과 방향 피드백 | 이동 없이 색·outline만 변경 |
| Assemble field proof | section enters 18% | 리딩·SOHO 강의 인물 워터마크 | opacity 0/x 또는 y 28 → 지정 저투명도/x 또는 y 0 | 0.7s ease | 강의 설명의 여백에 현장 인물을 결합 | 최종 위치와 투명도로 즉시 표시 |

## Tokens

- Font: `SUIT Variable`, 400 body / 600 labels / 750 headings / 900 display
- Text colors: navy `#06143D`, ink `#101A3D`, muted `#68739A`, white `#FFFFFF`, soft blue `#C9D7FF`
- Surface colors: navy `#06143D`, royal `#0647FF`, white `#FFFFFF`, mist `#EFF4FF`
- Accent and semantic colors: action lime `#B9FF35`, error `#FF5A67`, success `#32D583`
- Spacing steps: 4 / 8 / 12 / 16 / 24 / 32 / 48 / 72 / 112
- Radius: 0 for structural rails, 4px controls, 8px diagnostic panels
- Border and shadow: 1px rgba lines; shadow only on floating header and focus layers
- Motion: 160ms micro, 480–720ms orchestrated, one reveal grammar

## Copy ladder

1. Tension: 광고와 콘텐츠는 계속 만들지만 문의·등록·재등록이 연결되지 않는다.
2. Promise: 고객이 들어오고, 등록하고, 오래 남는 구조를 감이 아니라 시스템으로 만든다.
3. Proof: 네이버·당근·Threads·CRM·체험단·지역 플랫폼의 실제 시스템 구축 범위
4. Choice: OWNER OS 또는 TRAINER OS, 그리고 유형별 무료 성장 진단
5. Action: 무료 진단 시작; 보조 행동은 구축 사례 확인; 최종 행동은 네이버 교육 참가 신청

## Screen priorities

1. 첫 화면에서 박부장의 약속과 무료 진단을 이해
2. 플랫폼 생태계와 사례에서 실제 구축 범위를 확인
3. 진단을 완료하고 익명 결과를 본 뒤 선택적으로 DB 저장·상담 연결

## Behavior that must remain unchanged

- 대표·트레이너 각 10문항과 0/5/10 점수
- 5개 영역·100점·네 단계 판정과 취약 영역 추천 3개
- 결과를 개인정보 없이 확인 가능
- 필수 동의 없이 저장 불가, 선택 마케팅 동의 기본 미선택
- 저장 실패 시 결과 유지
- 네이버 폼 `https://naver.me/5ajgXgSg`

## Anti-template decisions

- Generic pattern being rejected: 동일 크기 흰 카드 그리드, 둥근 배지, 중앙 정렬 히어로, 근거 없는 지표 대시보드
- Project-specific replacement: 성장 루프 도면, 플랫폼 이동 레일, CASE 인덱스, 진단 점수와 병목 영역을 하나의 운영 시스템 문법으로 통일
- Color has spatial roles: 네이비는 전략 무대, 블루는 시스템 블록, 흰색은 읽는 영역, 라임은 다음 행동만 담당

## Responsive and motion contract

- Viewports: 320 / 360 / 390 / 430 / desktop
- Desktop media behavior: 히어로 약속과 프레임 없는 대형 프로필이 7:5 비대칭 열을 이루며, 두 열 사이 여백은 6개 마케팅 운영·교육 모듈 세로 인덱스로 채우고 성장 루프는 인물 하단에 결합
- Mobile media behavior: 카피와 CTA 직후 전문성 라벨, 6모듈 플랫폼 맵, 프로필이 좌우로 나뉘어 나타나고 압축 성장 레일이 다음 화면 경계에서 이어진다. 390–430px은 3×2 맵, 320–360px은 1열 맵으로 전환
- Scroll reveal grammar: 12–24px 아래에서 선명화, once, 0.07s stagger
- Reduced-motion final state: 모든 콘텐츠 최종 위치 즉시 표시, smooth scroll 제거, 결과 막대 즉시 완성
- Text-clipping viewports: 320 / 360 / 390 / 430에서 h1 3행 유지, CTA 줄바꿈 금지, 긴 한국어 라벨 keep-all

## Verification captures

- `artifacts/desktop-hero.png`: 1440×900 첫 화면, 기본 CTA와 성장 루프
- `artifacts/desktop-full-page.png`: 1440px 전체 페이지 대표 흐름
- `artifacts/mobile-390-hero.png`: 390×844 첫 화면 모바일 변환
- `artifacts/mobile-390-full-page.png`: 390px 전체 페이지 모바일 흐름
- `artifacts/mobile-390-diagnostic-question.png`: 질문 선택 상태
- `artifacts/mobile-390-diagnostic-result.png`: 완료 결과와 리드 저장 영역
- `artifacts/motion-01-first-paint.png`, `motion-02-300ms.png`, `desktop-hero.png`: assemble identity 순차 상태
- `artifacts/desktop-cutout-hero.png`: 1440×900 첫 화면의 박부장 전신 누끼와 성장 루프 결합
- `artifacts/desktop-cutout-programs.png`, `desktop-cutout-about.png`: 리딩·SOHO 강의 인물 워터마크의 섹션 여백 배치
- `artifacts/mobile-390-cutout-hero.png`: 390×844 첫 화면에서 카피·CTA·프로필 얼굴·성장 루프가 함께 보이는 변환
- `artifacts/desktop-brand-hero-v2.png`: 인물을 220px 이상 폭으로 확대한 데스크톱 최종 브랜딩 화면과 170px 이하 가로 성장 레일
- `artifacts/mobile-390-brand-hero-v2.png`, `mobile-390-brand-hero-full-v2.png`: CTA와 인물 간 겹침 없이 전문성 라벨→인물→성장 레일로 이어지는 390px 변환
- `artifacts/desktop-brand-programs-v2.png`, `desktop-brand-about-v2.png`, `mobile-390-brand-programs-full-v2.png`, `mobile-390-brand-about-full-v2.png`: 본문을 침범하지 않는 강의 인물 워터마크의 화면별 크기·투명도
- `artifacts/motion-brand-01-start.png`, `motion-brand-02-assemble.png`, `motion-brand-03-settled.png`: 카피→전문성 라벨·인물→성장 레일이 순서대로 조립되는 첫 화면 모션
- `artifacts/desktop-platform-hero-v4.png`: 인물 왼쪽 공백에 마케팅 툴 교육을 우선 강조한 6개 운영 모듈의 이름·기능·아이콘을 배치한 데스크톱 최종 화면
- `artifacts/mobile-390-platform-hero-v4.png`, `mobile-360-platform-hero-v4.png`: 3×2·1열 모듈 맵과 인물이 겹치지 않는 모바일 변환

## Final visual QA

- Composition and hierarchy: 9/9 — 히어로 약속, 오른쪽 OS 인덱스, 교차 배치 트랙이 브랜드 고유의 구조를 형성
- Brand fidelity and differentiation: 9/9 — 네이비/로열 블루/화이트/라임의 공간 역할과 SUIT 굵기 체계가 전 구간에서 일관됨
- Responsive transformation: 9/9 — 320/360/390/430px 가로 넘침 검사, Playwright `scrollbar-gutter: stable` 근사 검사, Windows 인앱 브라우저 320px 실측을 모두 확인
- Interaction and motion: 9/9 — 첫 화면 카피·인물·시스템 레일 조립, 현장 사진 viewport reveal과 hover 확대, 선택·점수 막대 피드백 및 reduced-motion 대체를 순차 캡처로 확인
- Readability and accessibility: 9/9 — 본문 1.7 이상 행간, 44px 모바일 행동 영역, 명시적 focus ring, 모달 Tab 순환·초점 이동·복귀, 익명 결과 우선, 접근 가능한 dialog와 오류 메시지 제공
- Copy and evidence integrity: 9/9 — 근거 없는 성과 수치 없이 문제→구축→인사이트로 사례를 표기
- Total: 54/54

### Final review additions

- 모바일 상단의 관습적으로 오해될 수 있는 메뉴 아이콘을 실제 동작과 일치하는 `무료 진단 ↗` 텍스트 행동으로 교체
- 320px Windows 고정 스크롤바 환경에서 `body` 최소 폭 충돌을 제거하고 실측 `scrollWidth === clientWidth` 확인
- 개인정보 처리방침 내부에서 Tab/Shift+Tab 초점을 순환하고, 열기 시 닫기 버튼으로 이동하며 닫기·Escape 후 원래 버튼으로 복귀하고 배경 스크롤을 잠그도록 보강
