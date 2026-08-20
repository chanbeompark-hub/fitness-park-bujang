import type { Category } from '../features/diagnostic/model'

export const navItems = [
  { label: '대상', href: '#tracks' },
  { label: '성장 시스템', href: '#framework' },
  { label: '구축 사례', href: '#cases' },
  { label: '교육', href: '#programs' },
]

export const growthLoop = [
  { key: 'ATTRACT', title: '고객 유입', description: '검색·콘텐츠·지역 플랫폼에서 발견되는 구조' },
  { key: 'CONVERT', title: '상담·등록', description: '문의가 체험과 등록으로 이어지는 표준 흐름' },
  { key: 'DELIVER', title: '서비스 경험', description: '등록 직후부터 신뢰를 쌓는 온보딩과 수업 경험' },
  { key: 'RETAIN', title: '재등록·CRM', description: '기록과 후속관리로 오래 남는 회원 관계' },
  { key: 'REFER', title: '소개·리뷰', description: '만족 경험이 다시 새로운 고객 유입으로 연결' },
]

export const platformGroups = [
  {
    id: 'discover',
    number: '01',
    title: '검색·발견 시스템',
    stage: 'ATTRACT',
    platforms: ['네이버 지역검색', '네이버 블로그', '네이버 클립', '지역 플랫폼 구축'],
    description: '지역 고객이 센터와 트레이너를 발견하는 검색 접점을 하나의 키워드 구조로 연결합니다.',
  },
  {
    id: 'local-relationship',
    number: '02',
    title: '지역 고객 관계 시스템',
    stage: 'ATTRACT → CONVERT',
    platforms: ['당근 소식', '당근 스토리', '당근 단골', '채팅 상담'],
    description: '동네 관심 고객이 단골이 되고 상담으로 이동하는 관계 흐름을 설계합니다.',
  },
  {
    id: 'social',
    number: '03',
    title: '소셜 고객 유입 시스템',
    stage: 'ATTRACT',
    platforms: ['Threads 고객 유입', '관점 콘텐츠', '교육 연결'],
    description: '짧은 관점 콘텐츠가 단순 반응을 넘어 프로필·교육·상담으로 이어지게 만듭니다.',
  },
  {
    id: 'amplify',
    number: '04',
    title: '콘텐츠 확산 시스템',
    stage: 'ATTRACT → DELIVER',
    platforms: ['블로그 체험단', '작성 가이드', '핵심 키워드', '브랜드 메시지'],
    description: '방문 경험과 검색 메시지가 작성자마다 달라지지 않도록 콘텐츠 기준을 만듭니다.',
  },
  {
    id: 'relationship',
    number: '05',
    title: '상담·유지 시스템',
    stage: 'CONVERT → RETAIN',
    platforms: ['고객 CRM', '예약 리마인드', '미결제 후속관리', '재등록 관리'],
    description: '문의 이후의 고객 상태를 기록하고, 필요한 순간에 빠짐없이 연락하는 운영 체계를 구축합니다.',
  },
]

export const caseStudies = [
  {
    index: 'CASE 01',
    title: '네이버 지역검색 구조',
    problem: '지역 고객에게 발견되는 키워드와 광고 키워드가 흩어져 있었습니다.',
    build: ['경쟁 키워드 수집', '대표 키워드 선정', '지역·광고 키워드 확장'],
    insight: '검색량보다 고객이 실제로 센터를 찾는 지역 맥락이 먼저입니다.',
  },
  {
    index: 'CASE 02',
    title: '당근 고객 유입 시스템',
    problem: '소식 발행이 단골과 상담으로 이어지는 다음 행동이 없었습니다.',
    build: ['소식·스토리 운영', '단골 관계', '채팅 상담·체험 연결'],
    insight: '지역 플랫폼은 광고판보다 관계를 축적하는 채널로 운영해야 합니다.',
  },
  {
    index: 'CASE 03',
    title: '고객 CRM 흐름',
    problem: '문의와 예약, 미결제 고객의 후속관리가 담당자의 기억에 의존했습니다.',
    build: ['예약 안내', '당일 리마인드', '미결제 후속관리', '등록 온보딩'],
    insight: 'CRM은 도구보다 누가 언제 무엇을 하는지 정하는 기준이 핵심입니다.',
  },
  {
    index: 'CASE 04',
    title: '블로그 체험단 가이드',
    problem: '방문자의 글마다 핵심 키워드와 시설의 강점이 다르게 전달됐습니다.',
    build: ['작성 가이드', '시설 USP', '금지 표현', '방문 경험 순서'],
    insight: '통제된 문구보다 실제 경험을 잘 기록하게 하는 구조가 더 오래 남습니다.',
  },
  {
    index: 'CASE 05',
    title: '지역 플랫폼 구축',
    problem: '플랫폼별 정보와 고객 접점이 일관되게 관리되지 않았습니다.',
    build: ['네이버', '카카오', 'TMAP', 'Google', 'Apple', '당근'],
    insight: '고객이 어느 지도와 검색을 사용해도 같은 정보를 만나야 합니다.',
  },
]

export const categoryDescriptions: Record<Category, string> = {
  acquisition: '찾아오는 고객의 출처와 다음 행동을 정리합니다.',
  content: '전문성을 반복해서 보여주는 콘텐츠 기준을 만듭니다.',
  conversion: '문의가 체험과 등록으로 이동하는 상담 흐름을 만듭니다.',
  crm: '고객 상태와 후속 행동을 누락 없이 기록합니다.',
  retention: '재등록·휴면·소개를 관리 가능한 운영 지표로 바꿉니다.',
}
