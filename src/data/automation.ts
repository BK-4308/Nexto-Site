/**
 * 산업 자동화 분야 공용 데이터 — 구축 사례 · 적용 분야 · 도입 단계
 * -------------------------------------------------------------
 * 홈(구축 사례)과 산업 자동화 허브(/services)가 함께 쓴다 → 사례 추가 = 이 배열만 고친다.
 * 🔴 고객사·실적은 사실로 확인된 것만(2026-07 사용자 확인 4건 → 2026-12-11 사용자 실적 목록으로 7건).
 * 다국어: 화면에 보이는 글자 칸은 `Localized`({ ko, en }) — 컴포넌트가 `localize(…, locale)` 로 풀어 쓴다.
 *   영어 표기는 docs/설계/08_다국어.md §5 용어집을 따른다. icon·tone·scene·period·영문 라벨(en)은 언어 공통.
 */
import type { Localized } from '~/i18n';

/** 카드 한 칸(AstroWind Features 위젯 items 형식과 같다) */
export interface InfoItem {
  /** 제목 { ko, en } */
  title: Localized;
  /** 설명 { ko, en } */
  description?: Localized;
  icon?: string;
}

/** 구축 사례 카드 — title 은 "고객사 — 범위" 형식(CaseCards·history.ts 가 ' — ' 로 둘로 나눠 표시 → 영어도 같은 구분자) */
export interface CaseItem extends InfoItem {
  /** 업종 라벨 { ko, en } */
  sector: Localized;
  /** 현장(공장) — 카드 고객사 아래 위치 줄(2026-12-11 추가) { ko, en } */
  sites: Localized;
  /** 구축 연도 표기(예 '2017~2018', '2021 · 2023') — 숫자뿐이라 언어 공통 */
  period: string;
  /** 공정 칩 묶음 [묶음 이름, 칩들] — 생산/출하 외 '운영' 등도 데이터로(2026-12-11 공공시설 사례 추가로 일반화) */
  groups: Localized<[string, string[]][]>;
  /** 강조 칩(시스템 연동 등) { ko, en } */
  highlight?: Localized;
  /** 2열 격자에서 가로 두 칸 차지(사례 수가 홀수일 때 마지막 카드 등) */
  wide?: boolean;
}

/**
 * 구축 사례 — 연도순(2026-12-11 사용자 "구축 사례 내용 더 추가": 우리와 · 제일사료 · 광명 추가, 기존 4건에 현장·연도·ERP 연동 보강).
 * 출처 = 사용자 제공 실적 목록(2026-12-11 · 소식 "구축 사례" 글 8건과 같은 내용).
 */
export const automationCases: CaseItem[] = [
  {
    title: { ko: '대한사료 — 생산/출하 자동화', en: 'Daehan Feed — Production/Shipping Automation' },
    description: { ko: '사료 생산(분쇄·배합·펠렛·후레이크) 및 출하(벌크·포장) 전 공정 자동화 구축·운영. 도징라인 자동화와 ERP 연동.', en: 'Built and operates end-to-end automation of feed production (grinding, mixing, pelleting, flaking) and shipping (bulk loading, bagging). Dosing line automation and ERP integration.' },
    icon: 'tabler:building-factory-2',
    sector: { ko: '사료 제조', en: 'Feed Manufacturing' },
    sites: { ko: '인천 · 전주 · 창원 공장', en: 'Incheon · Jeonju · Changwon Plants' },
    period: '2017~2018',
    groups: {
      ko: [['생산', ['도징', '분쇄', '배합', '펠렛', '후레이크']], ['출하', ['벌크', '포장']]],
      en: [['Production', ['Dosing', 'Grinding', 'Mixing', 'Pelleting', 'Flaking']], ['Shipping', ['Bulk loading', 'Bagging']]],
    },
    highlight: { ko: 'ERP 연동', en: 'ERP integration' },
  },
  {
    title: { ko: '우리와(대한제분) — 생산/포장 자동화', en: 'Wooriwa (Daehan Flour Mills) — Production/Bagging Automation' },
    description: { ko: '도징라인과 포장라인 자동화, 계근 시스템 구축 및 ERP 연동.', en: 'Dosing and bagging line automation, a truck weighing (weighbridge) system, and ERP integration.' },
    icon: 'tabler:package',
    sector: { ko: '사료 제조', en: 'Feed Manufacturing' },
    sites: { ko: '음성 공장', en: 'Eumseong Plant' },
    period: '2020',
    groups: {
      ko: [['생산', ['도징']], ['출하', ['포장', '계근']]],
      en: [['Production', ['Dosing']], ['Shipping', ['Bagging', 'Truck weighing']]],
    },
    highlight: { ko: 'ERP 연동', en: 'ERP integration' },
  },
  {
    title: { ko: '고려산업 — 생산/출하 자동화', en: 'Korea Industry — Production/Shipping Automation' },
    description: { ko: '사료 생산(분쇄·배합·펠렛·후레이크) 및 출하(벌크·포장·계근) 자동화 구축·운영. 제1·제2공장 모두 도징라인·벌크 출하·계근·ERP 연동.', en: 'Built and operates automation of feed production (grinding, mixing, pelleting, flaking) and shipping (bulk loading, bagging, truck weighing). Dosing line, bulk loading, truck weighing and ERP integration at both Plant 1 and Plant 2.' },
    icon: 'tabler:building-factory-2',
    sector: { ko: '사료 제조', en: 'Feed Manufacturing' },
    sites: { ko: '창녕 공장 · 창녕 제2공장', en: 'Changnyeong Plant · Changnyeong Plant 2' },
    period: '2021 · 2023',
    groups: {
      ko: [['생산', ['도징', '분쇄', '배합', '펠렛', '후레이크']], ['출하', ['벌크', '포장', '계근']]],
      en: [['Production', ['Dosing', 'Grinding', 'Mixing', 'Pelleting', 'Flaking']], ['Shipping', ['Bulk loading', 'Bagging', 'Truck weighing']]],
    },
    highlight: { ko: 'ERP 연동', en: 'ERP integration' },
  },
  {
    title: { ko: '부국사료 — 생산/출하 자동화', en: 'Bukook Feed — Production/Shipping Automation' },
    description: { ko: '사료 생산(분쇄·배합·펠렛·후레이크) 및 출하(벌크·포장·계근) 자동화 구축·운영. 도징라인·수투입 자동화와 ERP 연동.', en: 'Built and operates automation of feed production (grinding, mixing, pelleting, flaking) and shipping (bulk loading, bagging, truck weighing). Dosing line and manual intake automation with ERP integration.' },
    icon: 'tabler:building-factory-2',
    sector: { ko: '사료 제조', en: 'Feed Manufacturing' },
    sites: { ko: '아산 공장', en: 'Asan Plant' },
    period: '2024',
    groups: {
      ko: [['생산', ['수투입', '도징', '분쇄', '배합', '펠렛', '후레이크']], ['출하', ['벌크', '포장', '계근']]],
      en: [['Production', ['Manual intake', 'Dosing', 'Grinding', 'Mixing', 'Pelleting', 'Flaking']], ['Shipping', ['Bulk loading', 'Bagging', 'Truck weighing']]],
    },
    highlight: { ko: 'ERP 연동', en: 'ERP integration' },
  },
  {
    title: { ko: '하림 — 생산/출하 자동화', en: 'Harim — Production/Shipping Automation' },
    description: { ko: '사료 생산·출하 자동화 구축·운영. SAP(ERP)와 원료·생산·출하·재고 데이터 인터페이스 구축.', en: 'Built and operates feed production and shipping automation. Data interfaces with SAP (ERP) for raw materials, production, shipping and inventory.' },
    icon: 'tabler:plug-connected',
    sector: { ko: '사료 제조', en: 'Feed Manufacturing' },
    sites: { ko: '김제 · 정읍 공장', en: 'Gimje · Jeongeup Plants' },
    period: '2025',
    groups: {
      ko: [['생산', ['원료', '도징', '분쇄', '배합', '펠렛', '후레이크']], ['출하', ['벌크', '포장', '계근']]],
      en: [['Production', ['Raw materials', 'Dosing', 'Grinding', 'Mixing', 'Pelleting', 'Flaking']], ['Shipping', ['Bulk loading', 'Bagging', 'Truck weighing']]],
    },
    highlight: { ko: 'SAP(ERP) 연동', en: 'SAP (ERP) integration' },
  },
  {
    title: { ko: '제일사료 — 생산/출하 자동화', en: 'Cheil Feed — Production/Shipping Automation' },
    description: { ko: '도징라인·포장라인 자동화와 벌크 출하 자동화, 계근 시스템 구축 및 SAP(ERP) 연동.', en: 'Dosing and bagging line automation, bulk loading automation, a truck weighing (weighbridge) system, and SAP (ERP) integration.' },
    icon: 'tabler:plug-connected',
    sector: { ko: '사료 제조', en: 'Feed Manufacturing' },
    sites: { ko: '대전 · 함안 공장', en: 'Daejeon · Haman Plants' },
    period: '2026',
    groups: {
      ko: [['생산', ['도징']], ['출하', ['벌크', '포장', '계근']]],
      en: [['Production', ['Dosing']], ['Shipping', ['Bulk loading', 'Bagging', 'Truck weighing']]],
    },
    highlight: { ko: 'SAP(ERP) 연동', en: 'SAP (ERP) integration' },
  },
  {
    title: { ko: '광명 공공폐수처리시설 — 운영 자동화', en: 'Gwangmyeong Public Wastewater Treatment Facility — Operations Automation' },
    description: { ko: '공공폐수처리시설의 운영데이터 자동화와 설비관리 시스템 구축.', en: 'Operational data automation and an equipment management system for a public wastewater treatment facility.' },
    icon: 'tabler:droplet',
    sector: { ko: '공공 · 환경', en: 'Public · Environment' },
    sites: { ko: '경기도 광명시', en: 'Gwangmyeong, Gyeonggi-do' },
    period: '2026',
    groups: {
      ko: [['운영', ['운영데이터 자동화', '설비관리 시스템']]],
      en: [['Operations', ['Operational data automation', 'Equipment management system']]],
    },
    wide: true,
  },
];

/**
 * 적용 분야(2026-12-09 사용자: 사료공장·하수처리장·소각장·일반 공장) — 카드 한 건(/services "적용 분야" — IndustryCards · 2026-12-10 "좀 더 비주얼하게")
 * scene = 카드 위 작은 장면 종류(IndustryScene.astro) · tone = [진한, 밝은] 장면 바탕색
 */
export interface IndustryItem extends Required<Pick<InfoItem, 'title' | 'description' | 'icon'>> {
  /** 영문 라벨(작은 대문자) — 언어 공통 */
  en: string;
  /** 장면 종류 — IndustryScene 의 SCENES 키 */
  scene: 'feed' | 'water' | 'incinerator' | 'factory' | 'agri' | 'general';
  /** 장면 바탕 그라데이션 [진한, 밝은] */
  tone: [string, string];
  /** 공정 키워드 칩 { ko: [...], en: [...] } */
  tags: Localized<string[]>;
  /** 핵심 강점 표시(배지) */
  featured?: boolean;
}

export const automationIndustries: IndustryItem[] = [
  {
    title: { ko: '사료 · 식품 제조', en: 'Feed & Food Manufacturing' },
    en: 'Feed & Food',
    description: { ko: '원료 입고·분쇄·배합·가공부터 벌크·포장·출하까지 생산 전 공정 자동화.', en: 'End-to-end production automation—from raw material intake, grinding, mixing and processing to bulk loading, bagging and shipping.' },
    icon: 'tabler:building-factory-2',
    scene: 'feed',
    tone: ['#0b3f4a', '#14919b'],
    tags: {
      ko: ['입고', '분쇄', '배합', '벌크·포장', '출하'],
      en: ['Intake', 'Grinding', 'Mixing', 'Bulk loading · Bagging', 'Shipping'],
    },
    featured: true,
  },
  {
    title: { ko: '하수처리장', en: 'Sewage Treatment Plants' },
    en: 'Wastewater',
    description: { ko: '펌프·송풍기·약품 투입 등 처리 공정의 자동 제어와 운전 감시.', en: 'Automatic control and operations monitoring of treatment processes, including pumps, blowers and chemical dosing.' },
    icon: 'tabler:droplet',
    scene: 'water',
    tone: ['#0b3a5c', '#0ea5e9'],
    tags: {
      ko: ['펌프', '송풍기', '약품 투입', '운전 감시'],
      en: ['Pumps', 'Blowers', 'Chemical dosing', 'Operations monitoring'],
    },
  },
  {
    title: { ko: '소각장', en: 'Incineration Plants' },
    en: 'Incineration',
    description: { ko: '소각·연소 설비와 부대 설비의 제어, 운전 데이터 수집·감시.', en: 'Control of incineration/combustion and auxiliary equipment, plus operating data collection and monitoring.' },
    icon: 'tabler:flame',
    scene: 'incinerator',
    tone: ['#1f2552', '#4f46e5'],
    tags: {
      ko: ['연소 제어', '부대 설비', '데이터 수집'],
      en: ['Combustion control', 'Auxiliary equipment', 'Data collection'],
    },
  },
  {
    title: { ko: '일반 공장', en: 'General Manufacturing' },
    en: 'General Manufacturing',
    description: { ko: '수작업·가시성 부족 문제를 설비 자동화와 생산 관리로 해결.', en: 'Solve manual work and poor visibility with equipment automation and production management.' },
    icon: 'tabler:building-factory',
    scene: 'factory',
    tone: ['#0f2f57', '#1c75bc'],
    tags: {
      ko: ['설비 자동화', '생산 관리', '현장 가시화'],
      en: ['Equipment automation', 'Production management', 'Shop-floor visibility'],
    },
  },
  {
    title: { ko: '축산 · 농산업', en: 'Livestock & Agriculture' },
    en: 'Livestock & Agri',
    description: { ko: '원료 처리·계량·포장 등 벌크 처리 공정의 자동화.', en: 'Automation of bulk handling processes such as raw material handling, weighing and bagging.' },
    icon: 'tabler:plant-2',
    scene: 'agri',
    tone: ['#123f33', '#10b981'],
    tags: {
      ko: ['원료 처리', '계량', '포장'],
      en: ['Raw material handling', 'Weighing', 'Bagging'],
    },
  },
  {
    title: { ko: '그 외 산업', en: 'Other Industries' },
    en: 'Other Industries',
    description: { ko: '현장 진단을 통해 업종에 맞는 자동화 해법을 제안합니다.', en: 'We assess your site and propose automation solutions tailored to your industry.' },
    icon: 'tabler:building-warehouse',
    scene: 'general',
    tone: ['#172554', '#3b82f6'],
    tags: {
      ko: ['현장 진단', '맞춤 설계'],
      en: ['On-site assessment', 'Custom design'],
    },
  },
];

/** 도입 단계 */
export const automationSteps: InfoItem[] = [
  { title: { ko: '진단', en: 'Assessment' }, description: { ko: '현재 자동화·데이터 수준을 진단하고 우선순위를 정합니다.', en: 'We assess current automation and data maturity and set priorities.' }, icon: 'tabler:search' },
  { title: { ko: '자동화', en: 'Automation' }, description: { ko: '투자 대비 효과가 큰 핵심 공정부터 자동화를 적용합니다.', en: 'We automate the core processes with the highest return on investment first.' }, icon: 'tabler:settings-automation' },
  { title: { ko: '데이터·지능화', en: 'Data · Intelligence' }, description: { ko: '설비·공정 데이터를 수집·가시화하고 AI로 고도화합니다.', en: 'We collect and visualize equipment and process data and advance it with AI.' }, icon: 'tabler:chart-dots' },
  { title: { ko: '완성', en: 'Completion' }, description: { ko: '단계마다 효과를 확인하며 지능형 현장을 완성합니다.', en: 'We verify results at each phase as we complete an intelligent operation.' }, icon: 'tabler:flag' },
];

/** "왜 넥스투인가" 강점 4가지(/services — WhyNexto · 2026-12-10 사진 → 원격 유지보수 장면) */
export const automationStrengths: InfoItem[] = [
  { title: { ko: '현장 맞춤 설계', en: 'Site-specific Design' }, description: { ko: '설비·공정 특성에 맞춘 최적의 자동화를 설계합니다.', en: 'We design the right automation for your equipment and processes.' }, icon: 'tabler:wand' },
  { title: { ko: '검증된 기술', en: 'Proven Technology' }, description: { ko: '실증 가능한 기술만 적용해 안정적으로 운영됩니다.', en: 'We apply only field-proven technology, so systems run reliably.' }, icon: 'tabler:shield-check' },
  { title: { ko: '원격 유지보수', en: 'Remote Maintenance' }, description: { ko: '넥스투 RemoteSupport 로 방문 없이 빠르게 점검·조치합니다.', en: 'With NEXTO RemoteSupport, we inspect and resolve issues quickly without a site visit.' }, icon: 'tabler:device-desktop-share' },
  { title: { ko: '단계적 도입', en: 'Phased Adoption' }, description: { ko: '효과가 큰 영역부터 단계적으로 확장합니다.', en: 'We start where the impact is greatest and expand in phases.' }, icon: 'tabler:stairs-up' },
];
