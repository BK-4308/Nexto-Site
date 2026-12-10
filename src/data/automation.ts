/**
 * 산업 자동화 분야 공용 데이터 — 구축 사례 · 적용 분야 · 도입 단계
 * -------------------------------------------------------------
 * 홈(구축 사례)과 산업 자동화 허브(/services)가 함께 쓴다 → 사례 추가 = 이 배열만 고친다.
 * 🔴 고객사·실적은 사실로 확인된 것만(2026-07 사용자 확인 4건).
 */

/** 카드 한 칸(AstroWind Features 위젯 items 형식과 같다) */
export interface InfoItem {
  title: string;
  description?: string;
  icon?: string;
}

/** 구축 사례 카드 — title 은 "고객사 — 범위" 형식(CaseCards 가 둘로 나눠 표시) */
export interface CaseItem extends InfoItem {
  /** 업종 라벨 */
  sector: string;
  /** 생산 공정 칩 */
  produce: string[];
  /** 출하 공정 칩 */
  ship: string[];
  /** 강조 칩(시스템 연동 등) */
  highlight?: string;
}

/** 구축 사례 */
export const automationCases: CaseItem[] = [
  {
    title: '대한사료 — 생산/출하 자동화',
    description: '사료 생산(분쇄·배합·펠렛·후레이크) 및 출하(벌크·포장) 전 공정 자동화 구축·운영.',
    icon: 'tabler:building-factory-2',
    sector: '사료 제조',
    produce: ['분쇄', '배합', '펠렛', '후레이크'],
    ship: ['벌크', '포장'],
  },
  {
    title: '고려산업 — 생산/출하 자동화',
    description: '사료 생산(분쇄·배합·펠렛·후레이크) 및 출하(벌크·포장·계근) 자동화 구축·운영.',
    icon: 'tabler:building-factory-2',
    sector: '사료 제조',
    produce: ['분쇄', '배합', '펠렛', '후레이크'],
    ship: ['벌크', '포장', '계근'],
  },
  {
    title: '부국사료 — 생산/출하 자동화',
    description: '사료 생산(분쇄·배합·펠렛·후레이크) 및 출하(벌크·포장·계근) 자동화 구축·운영.',
    icon: 'tabler:building-factory-2',
    sector: '사료 제조',
    produce: ['분쇄', '배합', '펠렛', '후레이크'],
    ship: ['벌크', '포장', '계근'],
  },
  {
    title: '하림 — 생산/출하 자동화',
    description: '사료 생산·출하 자동화 구축·운영. SAP(ERP)와 원료·생산·출하·재고 데이터 인터페이스 구축.',
    icon: 'tabler:plug-connected',
    sector: '사료 제조',
    produce: ['원료', '분쇄', '배합', '펠렛', '후레이크'],
    ship: ['벌크', '포장', '계근'],
    highlight: 'SAP(ERP) 연동',
  },
];

/**
 * 적용 분야(2026-12-09 사용자: 사료공장·하수처리장·소각장·일반 공장) — 카드 한 건(/services "적용 분야" — IndustryCards · 2026-12-10 "좀 더 비주얼하게")
 * scene = 카드 위 작은 장면 종류(IndustryScene.astro) · tone = [진한, 밝은] 장면 바탕색
 */
export interface IndustryItem extends Required<Pick<InfoItem, 'title' | 'description' | 'icon'>> {
  /** 영문 라벨(작은 대문자) */
  en: string;
  /** 장면 종류 — IndustryScene 의 SCENES 키 */
  scene: 'feed' | 'water' | 'incinerator' | 'factory' | 'agri' | 'general';
  /** 장면 바탕 그라데이션 [진한, 밝은] */
  tone: [string, string];
  /** 공정 키워드 칩 */
  tags: string[];
  /** 핵심 강점 표시(배지) */
  featured?: boolean;
}

export const automationIndustries: IndustryItem[] = [
  {
    title: '사료 · 식품 제조',
    en: 'Feed & Food',
    description: '원료 입고·분쇄·배합·가공부터 벌크·포장·출하까지 생산 전 공정 자동화.',
    icon: 'tabler:building-factory-2',
    scene: 'feed',
    tone: ['#0b3f4a', '#14919b'],
    tags: ['입고', '분쇄', '배합', '벌크·포장', '출하'],
    featured: true,
  },
  {
    title: '하수처리장',
    en: 'Wastewater',
    description: '펌프·송풍기·약품 투입 등 처리 공정의 자동 제어와 운전 감시.',
    icon: 'tabler:droplet',
    scene: 'water',
    tone: ['#0b3a5c', '#0ea5e9'],
    tags: ['펌프', '송풍기', '약품 투입', '운전 감시'],
  },
  {
    title: '소각장',
    en: 'Incineration',
    description: '소각·연소 설비와 부대 설비의 제어, 운전 데이터 수집·감시.',
    icon: 'tabler:flame',
    scene: 'incinerator',
    tone: ['#1f2552', '#4f46e5'],
    tags: ['연소 제어', '부대 설비', '데이터 수집'],
  },
  {
    title: '일반 공장',
    en: 'General Manufacturing',
    description: '수작업·가시성 부족 문제를 설비 자동화와 생산 관리로 해결.',
    icon: 'tabler:building-factory',
    scene: 'factory',
    tone: ['#0f2f57', '#1c75bc'],
    tags: ['설비 자동화', '생산 관리', '현장 가시화'],
  },
  {
    title: '축산 · 농산업',
    en: 'Livestock & Agri',
    description: '원료 처리·계량·포장 등 벌크 처리 공정의 자동화.',
    icon: 'tabler:plant-2',
    scene: 'agri',
    tone: ['#123f33', '#10b981'],
    tags: ['원료 처리', '계량', '포장'],
  },
  {
    title: '그 외 산업',
    en: 'Other Industries',
    description: '현장 진단을 통해 업종에 맞는 자동화 해법을 제안합니다.',
    icon: 'tabler:building-warehouse',
    scene: 'general',
    tone: ['#172554', '#3b82f6'],
    tags: ['현장 진단', '맞춤 설계'],
  },
];

/** 도입 단계 */
export const automationSteps: InfoItem[] = [
  { title: '진단', description: '현재 자동화·데이터 수준을 진단하고 우선순위를 정합니다.', icon: 'tabler:search' },
  { title: '자동화', description: '투자 대비 효과가 큰 핵심 공정부터 자동화를 적용합니다.', icon: 'tabler:settings-automation' },
  { title: '데이터·지능화', description: '설비·공정 데이터를 수집·가시화하고 AI로 고도화합니다.', icon: 'tabler:chart-dots' },
  { title: '완성', description: '단계마다 효과를 확인하며 지능형 현장을 완성합니다.', icon: 'tabler:flag' },
];

/** "왜 넥스투인가" 강점 4가지(/services — WhyNexto · 2026-12-10 사진 → 원격 유지보수 장면) */
export const automationStrengths: InfoItem[] = [
  { title: '현장 맞춤 설계', description: '설비·공정 특성에 맞춘 최적의 자동화를 설계합니다.', icon: 'tabler:wand' },
  { title: '검증된 기술', description: '실증 가능한 기술만 적용해 안정적으로 운영됩니다.', icon: 'tabler:shield-check' },
  { title: '원격 유지보수', description: '넥스투 RemoteSupport 로 방문 없이 빠르게 점검·조치합니다.', icon: 'tabler:device-desktop-share' },
  { title: '단계적 도입', description: '효과가 큰 영역부터 단계적으로 확장합니다.', icon: 'tabler:stairs-up' },
];
