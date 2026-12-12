/**
 * 넥스투 서비스 상세 데이터 (단일 소스)
 * -------------------------------------------------------------
 * - 홈 '핵심 사업 영역'(4종)과 동일한 taxonomy로 일관성 유지한다.
 * - 서비스 추가/수정 시 이 배열만 변경하면 목록(services.astro)과
 *   상세 페이지([slug].astro)에 일괄 반영된다. (변경 최소화 설계)
 * - 카피는 넥스투 실제 도메인(식품·사료 제조 중심 + 제조 전반)에 맞춘다.
 *   실적 수치·고객사 등 사실 정보는 임의로 만들지 않는다.
 * - 다국어: 화면에 보이는 글자 칸은 `Localized`({ ko, en }) — 컴포넌트가 `localize(services, locale)` 로 풀어 쓴다.
 *   영어 표기는 docs/설계/08_다국어.md §5 용어집을 따른다. slug·icon·tone·scene·영문 라벨(en·label·channel)은 언어 공통.
 */
import type { Localized } from '~/i18n';

/** 서비스 상세 한 건의 구조 */
export interface ServiceDetail {
  /** URL 슬러그 (/services/{slug}) */
  slug: string;
  /** 서비스명 { ko, en } */
  title: Localized;
  /** tabler 아이콘 이름 (astro-icon) */
  icon: string;
  /** 목록 카드용 한 줄 요약 */
  summary: Localized;
  /** 상세 Hero 서브카피 */
  intro: Localized;
  /** 문제 정의 (고객이 겪는 현장 문제) */
  problem: Localized;
  /** 넥스투 접근 단계 { ko, en } — 스마트 팩토리는 'N단계 …' / 'Phase N: …' 접두어(ServiceChallenge 가 떼고 계단 그림에 쓴다) */
  approach: { title: Localized; description: Localized }[];
  /** 주요 범위 (제공 항목) — 아이콘은 상세 '주요 범위' 카드용 */
  scope: ServiceItem[];
  /** 기대 효과 — 아이콘은 상세 '기대 효과' 타일용 */
  effects: ServiceItem[];
  /** 영문 이름 (상세 히어로 라벨 · 코어 홀로그램 표기) — 언어 공통(이미 영어 라벨) */
  en: string;
  /** 대표 색 [진한, 밝은] — 솔루션 카드 아이콘 타일 · 상세 히어로 코어 · 강조선에 같이 쓴다 */
  tone: [string, string];
  /** 상세 "현장의 과제" 오른쪽 모니터 그림 — 솔루션마다 다른 장면(2026-12-11 사용자 "모든 솔루션에 같음 → 다르게") */
  challenge: ServiceChallengeArt;
}

/**
 * "현장의 과제" 모니터 장면 종류 — components/nexto/service/challenge/ 의 장면 하나씩
 *   line    : 수작업 줄(들쭉날쭉·병목) vs 자동 줄(일정한 흐름)          — 산업 자동화
 *   data    : 흩어진 자료 카드 → MES 허브 → 한 화면 대시보드             — MES
 *   roadmap : 한꺼번에(BIG-BANG 추락) vs 단계별 계단(approach 이름 사용) — 스마트 팩토리
 *   signal  : 불규칙 신호 → 안정 신호 + 허용 범위                         — AI
 */
export type ChallengeScene = 'line' | 'data' | 'roadmap' | 'signal';

/** 모니터 위·아래 글자 + 장면 */
export interface ServiceChallengeArt {
  scene: ChallengeScene;
  /** 모니터 왼쪽 위 이름(영문 대문자) — 예 'LINE MONITOR' */
  label: string;
  /** 모니터 오른쪽 위 작은 글자 — 예 'LINE-01 · LIVE' */
  channel: string;
  /** 아래 BEFORE 설명(짧게) { ko, en } */
  before: Localized;
  /** 아래 AFTER 설명(짧게) { ko, en } */
  after: Localized;
  /** 화면 읽기 프로그램용 그림 설명(한 문장) { ko, en } */
  alt: Localized;
}

/** 아이콘이 붙은 항목 한 줄 (주요 범위 · 기대 효과 공통) */
export interface ServiceItem {
  /** 항목 이름 { ko, en } */
  title: Localized;
  /** tabler 아이콘 이름 */
  icon: string;
}

/** 서비스 상세 목록 (표시 순서 = 배열 순서) */
export const services: ServiceDetail[] = [
  {
    slug: 'industrial-automation',
    title: { ko: '산업 자동화', en: 'Industrial Automation' },
    icon: 'tabler:cpu',
    summary: { ko: 'PLC·HMI·SCADA 실시간 제어로 공장자동화(FA)를 구현하고, 무인 생산까지 생산성과 품질을 높입니다.', en: 'Factory automation (FA) with real-time PLC, HMI and SCADA control — raising productivity and quality, up to unmanned production.' },
    intro: { ko: '반복·위험 공정을 자동화 라인으로 전환해 생산성과 안전성을 동시에 끌어올립니다.', en: 'Convert repetitive and hazardous processes into automated lines to improve productivity and safety at the same time.' },
    problem:
      { ko: '수작업에 의존하는 공정은 생산 편차와 병목, 안전 리스크가 크고, 숙련 인력 확보도 갈수록 어려워집니다. 특히 분쇄·배합·계량·포장·출하처럼 반복성이 높은 공정일수록 자동화 효과가 큽니다.', en: 'Processes that rely on manual work suffer from output variation, bottlenecks and safety risks, and skilled operators are increasingly hard to find. The more repetitive the process—grinding, mixing, weighing, bagging, shipping—the greater the payoff from automation.' },
    approach: [
      { title: { ko: '공정 분석', en: 'Process Analysis' }, description: { ko: '현장 공정을 분석해 자동화 우선순위와 범위를 정합니다.', en: 'We analyze on-site processes to set automation priorities and scope.' } },
      { title: { ko: '자동화 설계', en: 'Automation Design' }, description: { ko: '설비·제어(PLC)·센서 구성을 설계합니다.', en: 'We design the equipment, control (PLC) and sensor configuration.' } },
      { title: { ko: '구축 · 시운전', en: 'Build · Commissioning' }, description: { ko: '라인을 구축하고 시운전으로 안정성을 검증합니다.', en: 'We build the line and verify its stability through commissioning.' } },
      { title: { ko: '안정화', en: 'Stabilization' }, description: { ko: '운영 초기 이슈를 잡아 안정 가동에 이르게 합니다.', en: 'We resolve early operating issues until the line runs reliably.' } },
    ],
    scope: [
      { title: { ko: '자동화 라인 설계 및 구성', en: 'Automated line design and configuration' }, icon: 'tabler:route' },
      { title: { ko: 'PLC·모션 제어 프로그래밍', en: 'PLC and motion control programming' }, icon: 'tabler:cpu' },
      { title: { ko: '센서·계량·계근 연동', en: 'Sensor, weighing and truck weighing integration' }, icon: 'tabler:scale' },
      { title: { ko: '벌크·포장·출하 자동화', en: 'Bulk loading, bagging and shipping automation' }, icon: 'tabler:truck-loading' },
      { title: { ko: '설비 인터페이스·라인 통합', en: 'Equipment interfaces and line integration' }, icon: 'tabler:plug-connected' },
    ],
    effects: [
      { title: { ko: '생산성 향상', en: 'Higher productivity' }, icon: 'tabler:trending-up' },
      { title: { ko: '품질 편차 감소', en: 'Less quality variation' }, icon: 'tabler:target-arrow' },
      { title: { ko: '현장 안전 강화', en: 'Safer operations' }, icon: 'tabler:shield-check' },
      { title: { ko: '인력 의존도 완화', en: 'Less reliance on manual labor' }, icon: 'tabler:users-minus' },
    ],
    en: 'Industrial Automation',
    tone: ['#0b4f5c', '#14919b'],
    challenge: {
      scene: 'line',
      label: 'LINE MONITOR',
      channel: 'LINE-01 · LIVE',
      before: { ko: '수작업 · 편차 · 병목', en: 'Manual · Variation · Bottlenecks' },
      after: { ko: '자동 라인 · 일정한 흐름', en: 'Automated line · Steady flow' },
      alt: { ko: '수작업 라인은 박스 간격이 들쭉날쭉하고 병목이 생기지만, 자동화 라인은 일정한 간격으로 끊김 없이 흐르는 모습을 표현한 그림', en: 'Illustration comparing a manual line, where boxes are unevenly spaced and bottlenecks form, with an automated line where boxes flow continuously at even intervals' },
    },
  },
  {
    slug: 'mes',
    title: { ko: 'MES (생산 실행 시스템)', en: 'MES (Manufacturing Execution System)' },
    icon: 'tabler:layout-dashboard',
    summary: { ko: '설비·센서 데이터를 실시간 수집·모니터링해 생산 흐름을 한눈에 보이게 만듭니다.', en: 'Collect and monitor equipment and sensor data in real time to make the production flow visible at a glance.' },
    intro: { ko: '흩어진 생산·출하 데이터를 하나로 연결해, 보이지 않던 현장을 실시간으로 가시화합니다.', en: 'Connect scattered production and shipping data in one place and see the shop floor in real time.' },
    problem:
      { ko: '생산 실적·설비·품질 데이터가 수기나 엑셀로 분산되면 실시간 파악이 어렵고, 문제는 발생한 뒤에야 대응하게 됩니다. 출하·재고 정보가 생산과 따로 놀면 관리 비용도 커집니다.', en: 'When production, equipment and quality data are scattered across handwritten logs and spreadsheets, real-time insight is hard and problems are handled only after they occur. When shipping and inventory data are disconnected from production, management costs rise too.' },
    approach: [
      { title: { ko: '현장 진단', en: 'On-site Assessment' }, description: { ko: '데이터 흐름과 관리 포인트를 진단합니다.', en: 'We assess data flows and key control points.' } },
      { title: { ko: '데이터 표준화', en: 'Data Standardization' }, description: { ko: '설비·공정 데이터를 표준화·수집합니다.', en: 'We standardize and collect equipment and process data.' } },
      { title: { ko: '시스템 구축', en: 'System Build' }, description: { ko: '생산 실행·추적 기능을 설계·구축합니다.', en: 'We design and build production execution and traceability functions.' } },
      { title: { ko: '가시화', en: 'Visualization' }, description: { ko: '실적·가동 현황을 대시보드로 제공합니다.', en: 'We deliver output and operating status on dashboards.' } },
    ],
    scope: [
      { title: { ko: '생산 실적 집계·가동률 모니터링', en: 'Production output tracking and utilization monitoring' }, icon: 'tabler:chart-histogram' },
      { title: { ko: '작업 지시·공정 진척 관리', en: 'Work orders and process progress management' }, icon: 'tabler:list-check' },
      { title: { ko: '품질·불량 이력 추적', en: 'Quality and defect history tracking' }, icon: 'tabler:zoom-scan' },
      { title: { ko: '출하·재고 데이터 관리', en: 'Shipping and inventory data management' }, icon: 'tabler:packages' },
      { title: { ko: 'ERP(SAP 등) 데이터 인터페이스', en: 'ERP (e.g., SAP) data interface' }, icon: 'tabler:arrows-exchange' },
    ],
    effects: [
      { title: { ko: '생산 가시성 확보', en: 'Production visibility' }, icon: 'tabler:eye' },
      { title: { ko: '불량 원인 추적 시간 단축', en: 'Faster defect root-cause tracing' }, icon: 'tabler:clock-bolt' },
      { title: { ko: '데이터 기반 의사결정', en: 'Data-driven decisions' }, icon: 'tabler:chart-dots-3' },
      { title: { ko: '관리 비용 절감', en: 'Lower management costs' }, icon: 'tabler:coin' },
    ],
    en: 'Manufacturing Execution',
    tone: ['#0d4f86', '#2b8fd6'],
    challenge: {
      scene: 'data',
      label: 'DATA HUB',
      channel: 'MES · SYNC',
      before: { ko: '수기 · 엑셀 · 따로 관리', en: 'Handwritten · Spreadsheets · Siloed' },
      after: { ko: '하나로 연결 · 실시간 한 화면', en: 'Connected · One real-time view' },
      alt: { ko: '수기 일지·엑셀·설비·품질·출하 자료가 흩어져 있다가 넥스투 MES로 모여 한 화면 대시보드가 되는 모습을 표현한 그림', en: 'Illustration of scattered handwritten logs, spreadsheets, and equipment, quality and shipping data converging in NEXTO MES into a single dashboard' },
    },
  },
  {
    slug: 'smart-factory',
    title: { ko: '스마트 팩토리 구축', en: 'Smart Factory Implementation' },
    icon: 'tabler:building-factory-2',
    summary: { ko: '설비·공정·데이터를 연결한 지능형 공장을 단계적으로 구축합니다.', en: 'Build an intelligent factory that connects equipment, processes and data—step by step.' },
    intro: { ko: '진단부터 자동화, 데이터, 지능화까지 — 스마트 팩토리를 단계적으로 함께 만듭니다.', en: 'From assessment to automation, data and intelligence—we build your smart factory with you, step by step.' },
    problem:
      { ko: '한 번에 모든 것을 바꾸려다 리스크가 커지는 경우가 많습니다. 투자 대비 효과가 큰 영역부터 단계적으로 접근해야 안정적으로 스마트 팩토리에 도달할 수 있습니다.', en: 'Trying to change everything at once often magnifies risk. Starting with the areas that offer the highest return and expanding in phases is the reliable path to a smart factory.' },
    approach: [
      { title: { ko: '1단계 진단', en: 'Phase 1: Assessment' }, description: { ko: '현재 자동화·데이터 수준을 진단하고 우선순위를 정합니다.', en: 'We assess current automation and data maturity and set priorities.' } },
      { title: { ko: '2단계 자동화', en: 'Phase 2: Automation' }, description: { ko: '효과가 큰 핵심 공정부터 자동화를 적용합니다.', en: 'We automate the core processes with the greatest impact first.' } },
      { title: { ko: '3단계 데이터', en: 'Phase 3: Data' }, description: { ko: '설비·공정 데이터를 수집·시각화합니다.', en: 'We collect and visualize equipment and process data.' } },
      { title: { ko: '4단계 지능화', en: 'Phase 4: Intelligence' }, description: { ko: 'AI·디지털 트윈으로 공정을 고도화합니다.', en: 'We advance processes with AI and digital twins.' } },
    ],
    scope: [
      { title: { ko: '설비 IoT 데이터 수집', en: 'Equipment IoT data collection' }, icon: 'tabler:access-point' },
      { title: { ko: '공정 통합 모니터링 대시보드', en: 'Integrated process monitoring dashboard' }, icon: 'tabler:device-desktop-analytics' },
      { title: { ko: '단계적 도입 로드맵 설계', en: 'Phased adoption roadmap' }, icon: 'tabler:map-route' },
      { title: { ko: '자동화·MES·AI 연계', en: 'Automation, MES and AI integration' }, icon: 'tabler:topology-star-3' },
    ],
    effects: [
      { title: { ko: '단계적 리스크 관리', en: 'Phased risk management' }, icon: 'tabler:stairs-up' },
      { title: { ko: '투자 대비 효과 극대화', en: 'Maximum return on investment' }, icon: 'tabler:chart-arrows-vertical' },
      { title: { ko: '일관된 시스템 아키텍처', en: 'Consistent system architecture' }, icon: 'tabler:hierarchy-3' },
      { title: { ko: '지속 확장 가능', en: 'Room to keep expanding' }, icon: 'tabler:arrows-maximize' },
    ],
    en: 'Smart Factory',
    tone: ['#0f3d6e', '#1c75bc'],
    challenge: {
      scene: 'roadmap',
      label: 'ROADMAP',
      channel: 'PHASE 1–4',
      before: { ko: '한꺼번에 · 리스크 큼', en: 'All at once · High risk' },
      after: { ko: '단계별 · 안정 도달', en: 'Step by step · Reliable results' },
      alt: { ko: '한꺼번에 바꾸려다 꺾이는 경로와, 진단·자동화·데이터·지능화 네 단계를 차례로 오르는 경로를 비교한 그림', en: 'Illustration comparing a path that breaks down when everything changes at once with a path that climbs four phases in order: assessment, automation, data and intelligence' },
    },
  },
  {
    slug: 'ai',
    title: { ko: 'AI 솔루션', en: 'AI Solutions' },
    icon: 'tabler:sparkles',
    summary: { ko: '빅데이터와 딥러닝으로 이상을 미리 감지하고 품질을 예측해 스스로 판단하는 공장으로.', en: 'Detect anomalies early and predict quality with big data and deep learning—toward a factory that makes its own decisions.' },
    intro: { ko: '자동화에 머신러닝·딥러닝 AI를 더해, 이상을 미리 감지하고 품질을 예측하며 최적 생산 조건을 찾는 지능형 공장을 만듭니다.', en: 'We add machine learning and deep learning to automation to build intelligent factories that detect anomalies early, predict quality and find optimal production conditions.' },
    problem:
      { ko: '설비 고장과 품질 이탈은 사후 대응 시 손실이 크고, 숙련자의 경험에만 기대기 어렵습니다. 축적된 데이터를 활용하면 문제를 사전에 예측할 수 있습니다.', en: 'Equipment failures and quality deviations are costly when handled after the fact, and you cannot rely on experienced operators alone. Accumulated data makes it possible to predict problems before they occur.' },
    approach: [
      { title: { ko: '데이터 수집', en: 'Data Collection' }, description: { ko: '설비·공정 빅데이터(시계열)를 수집·정제합니다.', en: 'We collect and cleanse equipment and process big data (time series).' } },
      { title: { ko: 'AI 모델링', en: 'AI Modeling' }, description: { ko: '머신러닝·딥러닝으로 이상 감지·예지보전·품질 예측 모델을 만듭니다.', en: 'We build machine learning and deep learning models for anomaly detection, predictive maintenance and quality prediction.' } },
      { title: { ko: '현장 적용', en: 'On-site Deployment' }, description: { ko: '모델을 현장에 적용하고 피드백으로 개선합니다.', en: 'We deploy models on site and refine them based on feedback.' } },
    ],
    scope: [
      { title: { ko: '설비 이상 감지', en: 'Equipment anomaly detection' }, icon: 'tabler:activity-heartbeat' },
      { title: { ko: '예지보전', en: 'Predictive maintenance' }, icon: 'tabler:tool' },
      { title: { ko: '품질 예측', en: 'Quality prediction' }, icon: 'tabler:brain' },
      { title: { ko: '공정 변수 최적화', en: 'Process parameter optimization' }, icon: 'tabler:adjustments-alt' },
    ],
    effects: [
      { title: { ko: '비계획 정지 감소', en: 'Less unplanned downtime' }, icon: 'tabler:player-pause' },
      { title: { ko: '불량률 개선', en: 'Lower defect rates' }, icon: 'tabler:chart-line' },
      { title: { ko: '숙련 노하우의 데이터화', en: 'Expert know-how captured as data' }, icon: 'tabler:database' },
      { title: { ko: '검사 정확도 향상', en: 'More accurate inspection' }, icon: 'tabler:focus-2' },
    ],
    en: 'AI Solutions',
    tone: ['#134e4a', '#2dd4bf'],
    challenge: {
      scene: 'signal',
      label: 'SIGNAL MONITOR',
      channel: 'CH-01 · LIVE',
      before: { ko: '불규칙 · 사후 대응', en: 'Irregular · Reactive' },
      after: { ko: '안정 · 예측 운영', en: 'Stable · Predictive' },
      alt: { ko: '불규칙한 설비 신호가 넥스투 AI 적용 후 허용 범위 안에서 안정되는 모습을 표현한 그림', en: 'Illustration of irregular equipment signals stabilizing within the tolerance band after NEXTO AI is applied' },
    },
  },
];

/** 슬러그로 서비스 한 건 조회 */
export const getServiceBySlug = (slug: string): ServiceDetail | undefined =>
  services.find((s) => s.slug === slug);
