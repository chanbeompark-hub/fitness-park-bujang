import type { Audience, DiagnosticQuestion } from './model'

const ownerQuestions: DiagnosticQuestion[] = [
  { id: 'owner-acquisition-1', audience: 'owner', category: 'acquisition', prompt: '우리 센터를 발견하는 핵심 유입 채널이 명확합니까?', help: '네이버 지역검색, 당근, 소개 등 채널별 역할을 기준으로 답해 주세요.' },
  { id: 'owner-acquisition-2', audience: 'owner', category: 'acquisition', prompt: '문의가 어느 채널에서 들어왔는지 기록하고 있습니까?', help: '감이 아니라 월별 문의 출처를 확인할 수 있는지 살펴보세요.' },
  { id: 'owner-content-1', audience: 'owner', category: 'content', prompt: '블로그·클립·당근 소식의 콘텐츠 역할이 구분되어 있습니까?', help: '모든 채널에 같은 글을 복사하는 단계라면 아직 체계화 전입니다.' },
  { id: 'owner-content-2', audience: 'owner', category: 'content', prompt: '시설과 수업의 강점을 반복 가능한 콘텐츠 기준으로 정리했습니까?', help: '담당자가 바뀌어도 같은 메시지를 만들 수 있는지 확인하세요.' },
  { id: 'owner-conversion-1', audience: 'owner', category: 'conversion', prompt: '문의부터 방문·체험·등록까지 상담 단계가 표준화되어 있습니까?', help: '직원마다 다른 방식이 아니라 하나의 흐름이 있는지 답해 주세요.' },
  { id: 'owner-conversion-2', audience: 'owner', category: 'conversion', prompt: '미결제 고객에게 후속 연락하는 시점과 문구가 정해져 있습니까?', help: '상담 직후부터 재접촉까지 기준이 있는지 확인하세요.' },
  { id: 'owner-crm-1', audience: 'owner', category: 'crm', prompt: '예약 확인·당일 알림·등록 온보딩 메시지가 자동 또는 표준화되어 있습니까?', help: '누락 없이 같은 경험을 제공하는지를 기준으로 답해 주세요.' },
  { id: 'owner-crm-2', audience: 'owner', category: 'crm', prompt: '상담·등록·휴면 고객의 상태를 한곳에서 구분할 수 있습니까?', help: '담당자의 기억이 아닌 공유 가능한 기록이 있는지 확인하세요.' },
  { id: 'owner-retention-1', audience: 'owner', category: 'retention', prompt: '재등록 제안 시점과 담당 행동이 정해져 있습니까?', help: '회원권 종료 직전에 급하게 연락하는 구조인지 살펴보세요.' },
  { id: 'owner-retention-2', audience: 'owner', category: 'retention', prompt: '이탈·휴면 사유와 소개·리뷰 발생을 정기적으로 확인합니까?', help: '유지와 추천이 측정 가능한 운영 지표인지 답해 주세요.' },
]

const trainerQuestions: DiagnosticQuestion[] = [
  { id: 'trainer-acquisition-1', audience: 'trainer', category: 'acquisition', prompt: '나를 찾는 고객이 누구인지 한 문장으로 설명할 수 있습니까?', help: '모든 사람보다 구체적인 운동 목적과 상황을 가진 고객을 떠올려 보세요.' },
  { id: 'trainer-acquisition-2', audience: 'trainer', category: 'acquisition', prompt: '인스타그램 외에도 검색·지역·소개 유입 경로가 있습니까?', help: '하나의 플랫폼 변화에도 문의가 유지되는지를 기준으로 답해 주세요.' },
  { id: 'trainer-content-1', audience: 'trainer', category: 'content', prompt: '전문성을 증명하는 콘텐츠 주제와 발행 기준이 정해져 있습니까?', help: '생각날 때 올리는 방식이 아니라 반복 가능한 기준을 확인하세요.' },
  { id: 'trainer-content-2', audience: 'trainer', category: 'content', prompt: '콘텐츠가 상담이나 체험 신청 행동으로 이어지게 설계되어 있습니까?', help: '좋아요 이후 고객이 무엇을 해야 하는지 명확한지 살펴보세요.' },
  { id: 'trainer-conversion-1', audience: 'trainer', category: 'conversion', prompt: '상담에서 목표·장벽·적합성을 확인하는 질문 순서가 있습니까?', help: '가격 설명보다 고객 상황을 먼저 진단하는지 답해 주세요.' },
  { id: 'trainer-conversion-2', audience: 'trainer', category: 'conversion', prompt: '가격 경쟁 대신 결과와 과정의 가치를 설명할 수 있습니까?', help: '수업 횟수가 아닌 고객이 얻는 변화로 제안하는지 확인하세요.' },
  { id: 'trainer-crm-1', audience: 'trainer', category: 'crm', prompt: '문의·상담·체험·등록 고객을 상태별로 기록합니까?', help: 'DM과 메신저에 흩어진 대화를 다시 찾을 수 있는지 살펴보세요.' },
  { id: 'trainer-crm-2', audience: 'trainer', category: 'crm', prompt: '예약 알림과 상담 후속 연락 문구를 준비해 두었습니까?', help: '매번 새로 쓰지 않고 같은 기준으로 관리하는지 답해 주세요.' },
  { id: 'trainer-retention-1', audience: 'trainer', category: 'retention', prompt: '회원의 진행 상황과 다음 목표를 정기적으로 공유합니까?', help: '운동 변화가 재등록 판단 전에 충분히 보이는지 확인하세요.' },
  { id: 'trainer-retention-2', audience: 'trainer', category: 'retention', prompt: '재등록·소개·후기를 요청하는 자연스러운 시점이 정해져 있습니까?', help: '좋은 관계가 우연한 소개에만 머물지 않는지 답해 주세요.' },
]

export function getQuestions(audience: Audience): DiagnosticQuestion[] {
  return audience === 'owner' ? ownerQuestions : trainerQuestions
}
