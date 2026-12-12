/**
 * 검색 키워드 · 기술 용어집 · 자주 묻는 질문(FAQ) · 페이지별 검색 제목/설명 — 단일 소스
 * -------------------------------------------------------------
 * 2026-12-12 사용자: "각종 키워드(AI · 빅데이터 · 딥러닝 · 자동화 · 산업자동화 · FA · 공장자동화 · 스마트팩토리 · HMI ·
 *   원격 · 원격접속 · 모니터링 · 디지털 트윈 …) 한글/영어 검색에 잘 노출되게".
 *
 * 원칙(검색엔진 감점 방지 · 사실만):
 *   - 키워드는 "실제로 읽히는 문장" 안에 넣는다(용어 설명 · 관련 기술 칩 · FAQ · 검색 설명). 숨긴 글자 · 무의미한 반복 금지.
 *   - `capability: true` = 넥스투가 실제로 하는 기술(2026-12-12 사용자 확인 — PLC·제어반 · HMI·SCADA · 설비 원격 모니터링 ·
 *     센서·IoT·계량 · 실시간 제어 · 모니터링 · 시계열 데이터 · 최적 생산 알고리즘 · 무인 생산/제어 · AI·빅데이터·딥러닝(수행 경험 있음) ·
 *     디지털 트윈). → 회사 구조화 정보(knowsAbout)에 들어간다.
 *     `capability: false` = 용어 설명만(회사가 한다고 주장하지 않음 — OPC UA · 머신비전 · 엣지 컴퓨팅).
 *   - 붙여 쓴/띄어 쓴 표기(공장자동화 · 공장 자동화)와 영문 표기는 `aliases` 에 — 용어집에 "다른 이름" 으로 보인다.
 *
 * 쓰는 곳:
 *   TECH_TERMS        → /glossary(용어집) · 관련 기술 칩(TechTags) · Organization.knowsAbout(seo.ts)
 *   PAGE_TERMS        → 페이지별 "관련 기술" 칩
 *   PAGE_FAQS         → 페이지별 FAQ 구역 + FAQPage 구조화 정보
 *   PAGE_SEO          → 페이지별 <title> · 검색 설명(없으면 각 페이지 기본값)
 * 키(페이지 경로)는 언어 접두어 없는 경로('/services/mes'). 용어·질문 추가는 이 파일만 고치면 전 페이지에 반영된다.
 */
import { localize, type Locale, type Localized } from '~/i18n';

/** 용어 분류(용어집 구역 순서 = 배열 순서) */
export const TERM_CATEGORIES = [
  { id: 'automation', title: { ko: '산업자동화 · 공장자동화(FA)', en: 'Industrial & Factory Automation (FA)' }, icon: 'tabler:building-factory-2' },
  { id: 'data', title: { ko: '생산 데이터 · 스마트팩토리', en: 'Production Data & Smart Factory' }, icon: 'tabler:chart-dots-3' },
  { id: 'ai', title: { ko: 'AI · 빅데이터 · 디지털 트윈', en: 'AI, Big Data & Digital Twin' }, icon: 'tabler:brain' },
  { id: 'remote', title: { ko: '원격 접속 · 원격 모니터링', en: 'Remote Access & Remote Monitoring' }, icon: 'tabler:device-desktop-share' },
  { id: 'signage', title: { ko: '디지털 사이니지', en: 'Digital Signage' }, icon: 'tabler:device-tv' },
] as const;

export type TermCategory = (typeof TERM_CATEGORIES)[number]['id'];

export interface TechTerm {
  /** 용어집 앵커(/glossary#id) · 칩 링크에 쓰는 고유 id */
  id: string;
  category: TermCategory;
  /** 대표 표기 */
  term: Localized;
  /** 다른 표기 · 검색어(언어 섞어도 됨) — 용어집 "다른 이름" 줄 */
  aliases: string[];
  /** 한두 문장 설명 */
  definition: Localized;
  /** 넥스투가 실제로 하는 기술인지(위 원칙) */
  capability: boolean;
  /** 관련 서비스 페이지(언어 없는 경로) — 용어집에서 "관련 서비스" 링크 */
  link?: string;
}

export const TECH_TERMS: TechTerm[] = [
  // ── 산업자동화 · 공장자동화 ─────────────────────────────────────────
  {
    id: 'industrial-automation',
    category: 'automation',
    term: { ko: '산업자동화', en: 'Industrial Automation' },
    aliases: ['산업 자동화', '공정 자동화', 'Process Automation', 'IA'],
    definition: {
      ko: '공장 설비뿐 아니라 하수처리장·소각장 같은 플랜트의 공정까지 제어 시스템으로 자동 운전하는 것을 말합니다. 공장자동화(FA)보다 넓은 개념입니다.',
      en: 'Running processes automatically with control systems — not only factory equipment but also plants such as sewage treatment and incineration facilities. A broader term than factory automation (FA).',
    },
    capability: true,
    link: '/services',
  },
  {
    id: 'fa',
    category: 'automation',
    term: { ko: '공장자동화 (FA)', en: 'Factory Automation (FA)' },
    aliases: ['공장 자동화', '공장자동화', 'FA', 'Factory Automation', '라인 자동화'],
    definition: {
      ko: '공장 안의 설비·이송·포장·출하 같은 생산 라인을 PLC와 센서로 자동화해 생산성과 품질을 높이는 것입니다.',
      en: 'Automating production lines inside a factory — equipment, conveying, packing and shipping — with PLCs and sensors to raise productivity and quality.',
    },
    capability: true,
    link: '/services/industrial-automation',
  },
  {
    id: 'plc',
    category: 'automation',
    term: { ko: 'PLC (프로그래머블 로직 컨트롤러)', en: 'PLC (Programmable Logic Controller)' },
    aliases: ['PLC', 'PLC 제어', 'PLC 프로그래밍', '시퀀스 제어', 'Programmable Logic Controller'],
    definition: {
      ko: '센서 신호를 읽고 모터·밸브 같은 설비를 프로그램대로 제어하는 산업용 컨트롤러입니다. 자동화 설비 제어의 중심입니다.',
      en: 'An industrial controller that reads sensor signals and drives equipment such as motors and valves according to its program — the heart of automated equipment control.',
    },
    capability: true,
    link: '/services/industrial-automation',
  },
  {
    id: 'control-panel',
    category: 'automation',
    term: { ko: '제어반', en: 'Control Panel' },
    aliases: ['제어 판넬', '판넬', '자동제어반', 'Control Cabinet'],
    definition: {
      ko: 'PLC·전원·차단기·인버터·단자 등 설비 제어 장치를 모아 넣은 함입니다. 설계·제작 후 현장에서 시운전으로 동작을 검증합니다.',
      en: 'An enclosure housing control devices — PLC, power supplies, breakers, inverters and terminals. It is designed, built and then verified on site through commissioning.',
    },
    capability: true,
    link: '/services/industrial-automation',
  },
  {
    id: 'hmi',
    category: 'automation',
    term: { ko: 'HMI (운전 화면)', en: 'HMI (Human Machine Interface)' },
    aliases: ['HMI', '운전 화면', '터치 패널', '조작 화면', 'Human Machine Interface'],
    definition: {
      ko: '작업자가 설비 상태를 보고 운전·정지·설정값 변경을 하는 화면입니다. 현장 터치 패널이나 PC 화면으로 만듭니다.',
      en: 'The screen operators use to see equipment status and to start, stop or change setpoints — built as an on-site touch panel or PC screen.',
    },
    capability: true,
    link: '/services/industrial-automation',
  },
  {
    id: 'scada',
    category: 'automation',
    term: { ko: 'SCADA (감시 제어 시스템)', en: 'SCADA (Supervisory Control and Data Acquisition)' },
    aliases: ['SCADA', '스카다', '원방 감시 제어', '중앙 감시', '감시 제어 데이터 수집'],
    definition: {
      ko: '여러 설비·공정의 데이터를 모아 중앙에서 실시간으로 감시하고 제어하는 시스템입니다. 하수처리장·소각장처럼 넓은 플랜트에 많이 씁니다.',
      en: 'A system that gathers data from many machines and processes to monitor and control them centrally in real time — common in large plants such as sewage treatment and incineration facilities.',
    },
    capability: true,
    link: '/services/industrial-automation',
  },
  {
    id: 'realtime-control',
    category: 'automation',
    term: { ko: '실시간 제어', en: 'Real-time Control' },
    aliases: ['실시간 제어', '리얼타임 제어', '공정 제어', 'Process Control'],
    definition: {
      ko: '센서 값이 바뀌는 즉시 설비 동작을 조정해 공정을 목표 상태로 유지하는 제어입니다. 계량·배합처럼 정밀도가 중요한 공정에 필수입니다.',
      en: 'Control that adjusts equipment the moment sensor values change, keeping the process on target — essential for precision processes such as weighing and batching.',
    },
    capability: true,
    link: '/services/industrial-automation',
  },
  {
    id: 'motion',
    category: 'automation',
    term: { ko: '모션 제어', en: 'Motion Control' },
    aliases: ['모션제어', '서보 제어', '위치 제어', 'Servo Control'],
    definition: {
      ko: '서보 모터 등으로 설비의 위치·속도·동작 순서를 정밀하게 제어하는 기술입니다.',
      en: 'Precisely controlling the position, speed and sequence of machine movements with servo motors and similar drives.',
    },
    capability: true,
    link: '/services/industrial-automation',
  },
  {
    id: 'batching',
    category: 'automation',
    term: { ko: '계량 · 배합 제어', en: 'Weighing & Batching Control' },
    aliases: ['계량', '배합', '배칭', '도징', '계근', 'Batching', 'Dosing', 'Weighing'],
    definition: {
      ko: '원료를 정해진 비율로 정확히 계량해 섞는 공정의 자동 제어입니다. 사료 제조 공장의 핵심 공정입니다.',
      en: 'Automatic control of processes that weigh raw materials precisely and mix them in set ratios — a core process in feed mills.',
    },
    capability: true,
    link: '/services/industrial-automation',
  },
  {
    id: 'unmanned',
    category: 'automation',
    term: { ko: '무인 생산 · 무인 제어', en: 'Unmanned Production & Control' },
    aliases: ['무인화', '무인 운전', '무인 공장', '무인 자동화', 'Lights-out Manufacturing'],
    definition: {
      ko: '반복 공정을 사람 개입 없이 자동으로 운전하고, 작업자는 HMI·SCADA와 원격 모니터링으로 감시만 하도록 만드는 것입니다.',
      en: 'Running repetitive processes automatically without human intervention, with operators only supervising through HMI, SCADA and remote monitoring.',
    },
    capability: true,
    link: '/services/industrial-automation',
  },
  {
    id: 'sensor-iot',
    category: 'automation',
    term: { ko: '센서 · 산업용 IoT (IIoT)', en: 'Sensors & Industrial IoT (IIoT)' },
    aliases: ['IoT', 'IIoT', '산업용 IoT', '사물인터넷', '센서 데이터', 'Industrial IoT'],
    definition: {
      ko: '설비에 붙은 센서·계측기·계량기 데이터를 네트워크로 모아 제어와 분석에 쓰는 것입니다.',
      en: 'Collecting data from sensors, instruments and scales on equipment over the network for control and analysis.',
    },
    capability: true,
    link: '/services/smart-factory',
  },
  {
    id: 'opc-ua',
    category: 'automation',
    term: { ko: 'OPC UA', en: 'OPC UA' },
    aliases: ['OPC', 'OPC-UA', 'Open Platform Communications'],
    definition: {
      ko: '서로 다른 제조사의 PLC·설비·소프트웨어가 데이터를 주고받도록 만든 산업용 표준 통신 규격입니다.',
      en: 'An industrial standard communication protocol that lets PLCs, machines and software from different vendors exchange data.',
    },
    capability: false,
  },
  {
    id: 'machine-vision',
    category: 'automation',
    term: { ko: '머신비전 (비전 검사)', en: 'Machine Vision' },
    aliases: ['머신 비전', '비전 검사', '영상 검사', 'Vision Inspection'],
    definition: {
      ko: '카메라 영상으로 제품의 불량·치수·위치를 자동 판별하는 기술입니다. 최근에는 딥러닝 기반 검사가 늘고 있습니다.',
      en: 'Using camera images to automatically judge defects, dimensions or positions of products — increasingly based on deep learning.',
    },
    capability: false,
  },

  // ── 생산 데이터 · 스마트팩토리 ────────────────────────────────────────
  {
    id: 'mes',
    category: 'data',
    term: { ko: 'MES (생산 실행 시스템)', en: 'MES (Manufacturing Execution System)' },
    aliases: ['MES', '생산관리 시스템', '생산 실행 시스템', '생산 관리', 'Manufacturing Execution System'],
    definition: {
      ko: '현장의 생산 실적·설비 가동·품질·출하 데이터를 실시간으로 모아 관리하는 시스템입니다. ERP와 현장 설비 사이를 잇습니다.',
      en: 'A system that collects and manages shop-floor production output, equipment status, quality and shipping data in real time — the link between ERP and the shop floor.',
    },
    capability: true,
    link: '/services/mes',
  },
  {
    id: 'smart-factory',
    category: 'data',
    term: { ko: '스마트팩토리', en: 'Smart Factory' },
    aliases: ['스마트 팩토리', '스마트공장', '스마트 공장', '지능형 공장', 'Smart Factory', 'Industry 4.0', '인더스트리 4.0'],
    definition: {
      ko: '설비·공정·데이터를 연결하고 AI로 분석해 스스로 판단하고 개선하는 공장입니다. 자동화 → 데이터 → 지능화 순서로 단계적으로 만듭니다.',
      en: 'A factory that connects equipment, processes and data and uses AI to make decisions and improve itself — built step by step from automation to data to intelligence.',
    },
    capability: true,
    link: '/services/smart-factory',
  },
  {
    id: 'monitoring',
    category: 'data',
    term: { ko: '설비 · 공정 모니터링', en: 'Equipment & Process Monitoring' },
    aliases: ['모니터링', '실시간 모니터링', '공정 모니터링', '설비 모니터링', '가동 현황', 'Monitoring'],
    definition: {
      ko: '설비 가동 상태·공정 값·알람을 실시간으로 화면에 보여 주어 문제를 바로 알아차리게 하는 것입니다.',
      en: 'Showing equipment status, process values and alarms on screen in real time so problems are noticed immediately.',
    },
    capability: true,
    link: '/services/mes',
  },
  {
    id: 'timeseries',
    category: 'data',
    term: { ko: '시계열 데이터 (타임시리즈)', en: 'Time-series Data' },
    aliases: ['시계열', '시계열 DB', 'TSDB', '타임스케일', '타임시리즈', 'Time-series Database', 'TimescaleDB'],
    definition: {
      ko: '센서 값처럼 시간 순서대로 계속 쌓이는 데이터입니다. 시계열 데이터베이스(TimescaleDB 등)에 저장해 추세 분석·이상 감지·AI 학습에 씁니다.',
      en: 'Data that accumulates in time order, such as sensor readings. Stored in time-series databases (e.g. TimescaleDB) and used for trend analysis, anomaly detection and AI training.',
    },
    capability: true,
    link: '/services/mes',
  },
  {
    id: 'dashboard',
    category: 'data',
    term: { ko: '데이터 시각화 · 대시보드', en: 'Data Visualization & Dashboards' },
    aliases: ['대시보드', '시각화', '현황판', '상황판', 'Dashboard'],
    definition: {
      ko: '생산 실적·가동률·품질 지표를 그래프와 현황판으로 한눈에 보여 주는 화면입니다.',
      en: 'Screens that show production output, utilization and quality indicators at a glance with charts and status boards.',
    },
    capability: true,
    link: '/services/mes',
  },
  {
    id: 'erp-integration',
    category: 'data',
    term: { ko: 'ERP 연동', en: 'ERP Integration' },
    aliases: ['ERP', 'SAP 연동', '기간계 연동', 'ERP Integration'],
    definition: {
      ko: '회사 경영 시스템(ERP, 예: SAP)과 현장 MES·계근·출하 데이터를 자동으로 주고받게 하는 것입니다.',
      en: 'Automatically exchanging data between the company’s business system (ERP, e.g. SAP) and on-site MES, weighbridge and shipping data.',
    },
    capability: true,
    link: '/services/mes',
  },
  {
    id: 'optimization',
    category: 'data',
    term: { ko: '생산 최적화 · 최적 생산 알고리즘', en: 'Production Optimization Algorithms' },
    aliases: ['최적화', '최적 생산', '생산성 향상', '공정 최적화', '최적 생산 알고리즘', 'Optimization'],
    definition: {
      ko: '설비·원료·일정 조건을 계산해 가장 효율적인 생산 순서와 설정값을 찾는 알고리즘입니다. 생산성 향상과 에너지·원료 절감으로 이어집니다.',
      en: 'Algorithms that compute equipment, material and schedule constraints to find the most efficient production order and setpoints — raising productivity and saving energy and materials.',
    },
    capability: true,
    link: '/services/ai',
  },

  // ── AI · 빅데이터 · 디지털 트윈 ──────────────────────────────────────
  {
    id: 'ai',
    category: 'ai',
    term: { ko: '인공지능 (AI)', en: 'Artificial Intelligence (AI)' },
    aliases: ['AI', '인공지능', '산업 AI', '제조 AI', 'Industrial AI'],
    definition: {
      ko: '데이터에서 패턴을 학습해 판단·예측하는 기술입니다. 제조 현장에서는 이상 감지·예지보전·품질 예측·공정 최적화에 씁니다.',
      en: 'Technology that learns patterns from data to make judgments and predictions. In manufacturing it is used for anomaly detection, predictive maintenance, quality prediction and process optimization.',
    },
    capability: true,
    link: '/services/ai',
  },
  {
    id: 'machine-learning',
    category: 'ai',
    term: { ko: '머신러닝', en: 'Machine Learning' },
    aliases: ['머신 러닝', '기계학습', 'ML', 'Machine Learning'],
    definition: {
      ko: '데이터로 모델을 학습시켜 규칙을 직접 짜지 않고도 예측·분류하게 하는 AI 기술입니다.',
      en: 'An AI technique that trains models on data so they can predict and classify without hand-written rules.',
    },
    capability: true,
    link: '/services/ai',
  },
  {
    id: 'deep-learning',
    category: 'ai',
    term: { ko: '딥러닝', en: 'Deep Learning' },
    aliases: ['딥 러닝', '심층학습', '신경망', 'Deep Learning', 'Neural Network'],
    definition: {
      ko: '여러 층의 인공 신경망으로 복잡한 패턴을 학습하는 머신러닝의 한 분야입니다. 센서 신호·영상처럼 복잡한 데이터에 강합니다.',
      en: 'A branch of machine learning that learns complex patterns with multi-layer neural networks — strong on complex data such as sensor signals and images.',
    },
    capability: true,
    link: '/services/ai',
  },
  {
    id: 'big-data',
    category: 'ai',
    term: { ko: '빅데이터', en: 'Big Data' },
    aliases: ['빅 데이터', '대용량 데이터', '데이터 분석', 'Big Data', 'Data Analytics'],
    definition: {
      ko: '설비·공정에서 쏟아지는 대량의 데이터를 모아 저장하고 분석해 의사결정과 AI에 쓰는 것입니다.',
      en: 'Collecting, storing and analyzing the large volumes of data produced by equipment and processes for decision-making and AI.',
    },
    capability: true,
    link: '/services/ai',
  },
  {
    id: 'anomaly',
    category: 'ai',
    term: { ko: '이상 감지', en: 'Anomaly Detection' },
    aliases: ['이상 탐지', '이상징후', '고장 감지', 'Anomaly Detection'],
    definition: {
      ko: '평소와 다른 설비 신호·공정 값을 AI가 먼저 찾아내 고장·불량을 미리 알리는 기능입니다.',
      en: 'AI that spots unusual equipment signals or process values early, warning of failures or defects in advance.',
    },
    capability: true,
    link: '/services/ai',
  },
  {
    id: 'predictive-maintenance',
    category: 'ai',
    term: { ko: '예지보전', en: 'Predictive Maintenance (PdM)' },
    aliases: ['예지 보전', '예측 정비', '예방 정비', 'PdM', 'Predictive Maintenance'],
    definition: {
      ko: '설비 데이터로 고장 시점을 예측해 멈추기 전에 정비하는 방식입니다. 비계획 정지를 줄입니다.',
      en: 'Predicting when equipment will fail from its data and servicing it before it stops — reducing unplanned downtime.',
    },
    capability: true,
    link: '/services/ai',
  },
  {
    id: 'digital-twin',
    category: 'ai',
    term: { ko: '디지털 트윈', en: 'Digital Twin' },
    aliases: ['디지털트윈', '가상 공장', '가상 모델', 'Digital Twin', '시뮬레이션'],
    definition: {
      ko: '실제 설비·공정을 가상 공간에 똑같이 만들고 실시간 데이터로 동기화한 모델입니다. 현장 상태 확인, 운전 조건 시뮬레이션, 최적화 검토에 씁니다.',
      en: 'A virtual replica of real equipment and processes kept in sync with live data — used to view plant status, simulate operating conditions and evaluate optimizations.',
    },
    capability: true,
    link: '/services/smart-factory',
  },
  {
    id: 'edge',
    category: 'ai',
    term: { ko: '엣지 컴퓨팅', en: 'Edge Computing' },
    aliases: ['엣지', '에지 컴퓨팅', 'Edge AI', 'Edge Computing'],
    definition: {
      ko: '데이터를 클라우드로 보내지 않고 현장 가까이의 장비에서 바로 처리하는 방식입니다. 응답이 빠르고 네트워크 부담이 적습니다.',
      en: 'Processing data on devices close to the site instead of sending it to the cloud — faster responses and less network load.',
    },
    capability: false,
  },

  // ── 원격 접속 · 원격 모니터링 ───────────────────────────────────────
  {
    id: 'remote-access',
    category: 'remote',
    term: { ko: '원격 접속', en: 'Remote Access' },
    aliases: ['원격접속', '원격 접속 프로그램', '원격 데스크톱', '원격 PC', 'Remote Desktop', 'Remote Access'],
    definition: {
      ko: '멀리 있는 PC·서버·기기 화면에 네트워크로 접속해 직접 앞에 있는 것처럼 쓰는 것입니다. 넥스투 RemoteSupport가 이 기능을 제공합니다.',
      en: 'Connecting over the network to a distant PC, server or device and using it as if you were in front of it — provided by NEXTO RemoteSupport.',
    },
    capability: true,
    link: '/business/remote-support',
  },
  {
    id: 'remote-control',
    category: 'remote',
    term: { ko: '원격 제어', en: 'Remote Control' },
    aliases: ['원격제어', 'PC 원격 제어', 'Remote Control'],
    definition: {
      ko: '원격 접속한 기기의 마우스·키보드를 직접 조작해 설정·조치하는 것입니다.',
      en: 'Operating a remotely connected device’s mouse and keyboard directly to configure or fix it.',
    },
    capability: true,
    link: '/business/remote-support',
  },
  {
    id: 'remote-support',
    category: 'remote',
    term: { ko: '원격 지원', en: 'Remote Support' },
    aliases: ['원격지원', '원격 유지보수', '원격 A/S', 'Remote Support', 'Remote Maintenance'],
    definition: {
      ko: '현장을 방문하지 않고 원격 접속으로 문제를 점검하고 해결하는 지원 방식입니다.',
      en: 'Checking and solving problems through remote access, without visiting the site.',
    },
    capability: true,
    link: '/business/remote-support',
  },
  {
    id: 'remote-monitoring',
    category: 'remote',
    term: { ko: '원격 모니터링', en: 'Remote Monitoring' },
    aliases: ['원격 감시', '원격 관제', '설비 원격 모니터링', 'Remote Monitoring'],
    definition: {
      ko: '현장 PC·HMI·설비 상태를 사무실이나 본사에서 원격으로 감시하는 것입니다.',
      en: 'Watching on-site PCs, HMIs and equipment status remotely from the office or headquarters.',
    },
    capability: true,
    link: '/business/remote-support',
  },
  {
    id: 'unattended',
    category: 'remote',
    term: { ko: '무인 원격 접속 (상주 접속)', en: 'Unattended Remote Access' },
    aliases: ['무인 접속', '상주 접속', '무인 원격', 'Unattended Access'],
    definition: {
      ko: '현장에 사람이 없어도 미리 허용된 기기에 언제든 원격 접속할 수 있는 방식입니다. 무인 설비 PC·서버 관리에 씁니다.',
      en: 'Connecting at any time to pre-authorized devices even when no one is on site — used to manage unmanned equipment PCs and servers.',
    },
    capability: true,
    link: '/business/remote-support',
  },
  {
    id: 'closed-network',
    category: 'remote',
    term: { ko: '폐쇄망 원격 접속', en: 'Closed-network Remote Access' },
    aliases: ['폐쇄망', '망분리', '내부망 원격', 'Air-gapped', 'Closed Network'],
    definition: {
      ko: '인터넷과 분리된 공장·기관 내부망 안에서도 원격 접속을 쓸 수 있게 구성하는 것입니다.',
      en: 'Setting up remote access that works inside factory or institutional networks isolated from the internet.',
    },
    capability: true,
    link: '/business/remote-support',
  },

  // ── 디지털 사이니지 ───────────────────────────────────────────────
  {
    id: 'digital-signage',
    category: 'signage',
    term: { ko: '디지털 사이니지 (DID)', en: 'Digital Signage (DID)' },
    aliases: ['DID', '사이니지', '디지털 광고판', '전자 게시판', 'Digital Information Display'],
    definition: {
      ko: '매장·로비·공공장소의 디스플레이에 영상·이미지·실시간 정보를 보여 주는 시스템입니다.',
      en: 'Systems that show video, images and live information on displays in stores, lobbies and public spaces.',
    },
    capability: true,
    link: '/business/digital-signage',
  },
  {
    id: 'signage-cms',
    category: 'signage',
    term: { ko: '사이니지 CMS', en: 'Signage CMS' },
    aliases: ['CMS', '콘텐츠 관리', '원격 배포', '콘텐츠 스케줄', 'Content Management System'],
    definition: {
      ko: '여러 곳의 사이니지 화면에 보낼 콘텐츠를 웹에서 만들고 배포·예약하며 단말 상태를 관제하는 관리 시스템입니다.',
      en: 'A web-based system for creating content, distributing and scheduling it to signage screens across many sites, and monitoring devices.',
    },
    capability: true,
    link: '/business/digital-signage',
  },
];

/** id → 용어 */
export const termById = (id: string): TechTerm | undefined => TECH_TERMS.find((t) => t.id === id);

/**
 * 페이지별 "관련 기술" 칩(순서 = 표시 순서). 키 = 언어 없는 경로.
 * 칩은 용어집(/glossary#id)으로 연결된다(내부 링크 — 검색엔진이 페이지 관계를 이해).
 */
export const PAGE_TERMS: Record<string, string[]> = {
  '/services': ['industrial-automation', 'fa', 'plc', 'hmi', 'scada', 'realtime-control', 'mes', 'smart-factory', 'ai', 'digital-twin'],
  '/services/industrial-automation': ['fa', 'industrial-automation', 'plc', 'control-panel', 'hmi', 'scada', 'realtime-control', 'motion', 'batching', 'unmanned', 'sensor-iot'],
  '/services/mes': ['mes', 'monitoring', 'timeseries', 'dashboard', 'erp-integration', 'optimization', 'big-data', 'sensor-iot'],
  '/services/smart-factory': ['smart-factory', 'fa', 'sensor-iot', 'monitoring', 'big-data', 'digital-twin', 'ai', 'unmanned'],
  '/services/ai': ['ai', 'machine-learning', 'deep-learning', 'big-data', 'anomaly', 'predictive-maintenance', 'optimization', 'digital-twin', 'timeseries'],
  '/business/remote-support': ['remote-access', 'remote-control', 'remote-support', 'remote-monitoring', 'unattended', 'closed-network'],
  '/business/digital-signage': ['digital-signage', 'signage-cms', 'remote-monitoring'],
};

export interface Faq {
  q: Localized;
  a: Localized;
}

/** 페이지별 자주 묻는 질문 — 화면 FAQ 구역 + FAQPage 구조화 정보. 🔴 답은 사실만(과장 · 수치 약속 금지). */
export const PAGE_FAQS: Record<string, Faq[]> = {
  '/services': [
    {
      q: { ko: '산업자동화와 공장자동화(FA)는 어떻게 다른가요?', en: 'What is the difference between industrial automation and factory automation (FA)?' },
      a: {
        ko: '공장자동화(FA)는 공장 안의 설비·생산 라인 자동화를 말하고, 산업자동화는 여기에 하수처리장·소각장 같은 플랜트의 공정 자동화까지 포함하는 넓은 말입니다. 넥스투는 사료공장·하수처리장·소각장·일반 공장의 산업자동화를 설계·구축합니다.',
        en: 'Factory automation (FA) refers to automating equipment and production lines inside a factory, while industrial automation is broader and also covers process automation in plants such as sewage treatment and incineration facilities. NEXTO designs and builds industrial automation for feed mills, sewage treatment plants, incineration plants and general factories.',
      },
    },
    {
      q: { ko: '이미 쓰고 있는 설비가 있어도 자동화할 수 있나요?', en: 'Can you automate a site that already has equipment in place?' },
      a: {
        ko: '네. 먼저 현장 공정을 분석해 기존 설비와 PLC를 살릴 부분과 바꿀 부분을 나누고, 효과가 큰 공정부터 단계적으로 자동화합니다.',
        en: 'Yes. We first analyze the on-site process, decide which existing equipment and PLCs to keep and which to replace, and then automate step by step, starting with the processes that pay off most.',
      },
    },
    {
      q: { ko: '구축 뒤 유지보수는 어떻게 하나요?', en: 'How do you handle maintenance after go-live?' },
      a: {
        ko: '자체 원격 접속 제품(RemoteSupport)으로 현장 PC·HMI 상태를 원격 모니터링하고 빠르게 조치합니다. 필요하면 현장을 방문합니다.',
        en: 'We use our own remote access product (RemoteSupport) to remotely monitor on-site PCs and HMIs and respond quickly, and we visit the site when needed.',
      },
    },
  ],
  '/services/industrial-automation': [
    {
      q: { ko: 'PLC, HMI, SCADA는 각각 무엇인가요?', en: 'What are PLC, HMI and SCADA?' },
      a: {
        ko: 'PLC는 설비를 프로그램대로 실시간 제어하는 컨트롤러, HMI는 작업자가 설비를 보고 조작하는 운전 화면, SCADA는 여러 설비·공정 데이터를 모아 중앙에서 감시·제어하는 시스템입니다. 넥스투는 이 세 가지를 함께 설계·구축합니다.',
        en: 'A PLC is the controller that runs equipment in real time according to its program, an HMI is the screen operators use to see and operate equipment, and SCADA gathers data from many machines and processes for central monitoring and control. NEXTO designs and builds all three together.',
      },
    },
    {
      q: { ko: '무인 생산(무인 운전)도 가능한가요?', en: 'Is unmanned (lights-out) operation possible?' },
      a: {
        ko: '계량·배합·이송·출하처럼 반복되는 공정은 PLC 실시간 제어와 HMI·SCADA 감시, 원격 모니터링을 묶어 사람 개입을 최소화한 무인 운전으로 구성할 수 있습니다. 적용 범위는 현장 진단 뒤 정합니다.',
        en: 'Repetitive processes such as weighing, batching, conveying and shipping can be set up for unmanned operation by combining real-time PLC control, HMI/SCADA supervision and remote monitoring. The exact scope is decided after an on-site assessment.',
      },
    },
    {
      q: { ko: '어떤 업종에 적용해 왔나요?', en: 'Which industries have you worked in?' },
      a: {
        ko: '사료 제조 공장을 중심으로 하수처리장, 소각장, 일반 제조 공장의 공정 제어와 공장자동화를 구축해 왔습니다. 구축 사례는 이 페이지 아래와 소식에서 볼 수 있습니다.',
        en: 'Mainly feed mills, along with sewage treatment plants, incineration plants and general manufacturing plants. You can see our projects further down this page and in News.',
      },
    },
  ],
  '/services/mes': [
    {
      q: { ko: 'MES와 ERP는 어떻게 다른가요?', en: 'How is MES different from ERP?' },
      a: {
        ko: 'ERP는 회계·구매·재고 같은 회사 전체 자원을 관리하고, MES는 현장의 생산 실적·설비 가동·품질을 실시간으로 관리합니다. 넥스투는 MES와 계근·출하 데이터를 ERP(SAP 등)와 연동해 이중 입력을 없앱니다.',
        en: 'ERP manages company-wide resources such as accounting, purchasing and inventory, while MES manages production output, equipment status and quality on the shop floor in real time. NEXTO connects MES, weighbridge and shipping data to ERP (e.g. SAP) to eliminate double entry.',
      },
    },
    {
      q: { ko: '설비 데이터는 어떻게 모으고 보여 주나요?', en: 'How is equipment data collected and displayed?' },
      a: {
        ko: 'PLC·센서·계량기 데이터를 실시간으로 수집해 시계열 데이터로 저장하고, 생산 현황 대시보드와 모니터링 화면으로 보여 줍니다. 쌓인 데이터는 빅데이터 분석과 AI에도 씁니다.',
        en: 'Data from PLCs, sensors and scales is collected in real time, stored as time-series data, and shown on production dashboards and monitoring screens. The accumulated data also feeds big-data analysis and AI.',
      },
    },
    {
      q: { ko: '작은 공장도 MES를 도입할 수 있나요?', en: 'Can a small plant adopt MES?' },
      a: {
        ko: '네. 실적 수집·모니터링처럼 꼭 필요한 기능부터 작게 시작하고, 운영하면서 품질·출하·ERP 연동으로 넓혀 갈 수 있습니다.',
        en: 'Yes. You can start small with essentials such as output collection and monitoring, then expand to quality, shipping and ERP integration as you go.',
      },
    },
  ],
  '/services/smart-factory': [
    {
      q: { ko: '스마트팩토리는 어디서부터 시작해야 하나요?', en: 'Where should a smart factory project start?' },
      a: {
        ko: '현재 자동화·데이터 수준을 진단하는 것부터 시작합니다. 그 뒤 효과가 큰 공정의 자동화 → 설비·공정 데이터 수집과 모니터링 → AI·디지털 트윈을 통한 지능화 순서로 단계적으로 진행합니다.',
        en: 'Start by assessing your current automation and data maturity. Then proceed in phases: automate the highest-impact processes, collect and monitor equipment and process data, and add intelligence with AI and digital twins.',
      },
    },
    {
      q: { ko: '디지털 트윈은 스마트팩토리에서 무엇을 하나요?', en: 'What does a digital twin do in a smart factory?' },
      a: {
        ko: '실제 설비와 공정을 가상 모델로 똑같이 만들고 실시간 데이터로 맞춰 두어, 현장 상태를 한눈에 보고 운전 조건을 바꾸기 전에 미리 시뮬레이션하고 최적 생산 조건을 검토할 수 있게 합니다.',
        en: 'It mirrors real equipment and processes in a virtual model kept in sync with live data, so you can see plant status at a glance, simulate changes to operating conditions before applying them, and evaluate optimal production settings.',
      },
    },
    {
      q: { ko: '이미 있는 자동화 설비·MES와 연결할 수 있나요?', en: 'Can it connect to our existing automation and MES?' },
      a: {
        ko: '네. 기존 PLC·HMI·SCADA와 MES의 데이터를 수집해 하나의 데이터 흐름으로 연결하는 것부터 진행합니다.',
        en: 'Yes. We begin by collecting data from your existing PLCs, HMI, SCADA and MES and connecting it into a single data flow.',
      },
    },
  ],
  '/services/ai': [
    {
      q: { ko: '제조 현장에서 AI는 어디에 쓰이나요?', en: 'Where is AI used in manufacturing?' },
      a: {
        ko: '설비 이상 감지, 고장을 미리 예측하는 예지보전, 품질 예측, 생산 조건을 찾는 최적화 알고리즘에 씁니다. 넥스투는 현장 데이터 수집부터 머신러닝·딥러닝 모델 구축과 현장 적용까지 수행합니다.',
        en: 'For equipment anomaly detection, predictive maintenance that forecasts failures, quality prediction, and optimization algorithms that find the best production conditions. NEXTO handles everything from on-site data collection to building machine learning and deep learning models and deploying them on site.',
      },
    },
    {
      q: { ko: '머신러닝과 딥러닝은 어떻게 다른가요?', en: 'What is the difference between machine learning and deep learning?' },
      a: {
        ko: '머신러닝은 데이터로 모델을 학습시키는 AI 기술 전체를 말하고, 딥러닝은 그중 여러 층의 신경망을 쓰는 방법입니다. 센서 신호나 영상처럼 복잡한 데이터에는 딥러닝이, 데이터가 적거나 해석이 중요할 때는 전통적인 머신러닝이 유리합니다.',
        en: 'Machine learning is the broad family of AI techniques that learn from data; deep learning is the subset that uses multi-layer neural networks. Deep learning suits complex data such as sensor signals and images, while classic machine learning is better when data is limited or interpretability matters.',
      },
    },
    {
      q: { ko: 'AI를 도입하려면 데이터가 얼마나 있어야 하나요?', en: 'How much data do we need to adopt AI?' },
      a: {
        ko: '먼저 지금 모이고 있는 설비·공정 데이터를 진단합니다. 부족하면 센서·PLC 데이터 수집과 시계열 데이터 저장(빅데이터 기반)부터 만들고, 데이터가 쌓이는 대로 모델을 학습시킵니다.',
        en: 'We first assess the equipment and process data you already collect. If it is not enough, we start by building sensor/PLC data collection and time-series storage (a big-data foundation), then train models as data accumulates.',
      },
    },
  ],
  '/business/remote-support': [
    {
      q: { ko: '원격 접속 프로그램 RemoteSupport는 어떤 기기에 접속할 수 있나요?', en: 'Which devices can RemoteSupport connect to?' },
      a: {
        ko: 'PC·서버·안드로이드 기기에 원격 접속해 화면을 보고 원격 제어할 수 있습니다. 공장 현장 PC나 HMI용 PC의 원격 모니터링·유지보수에도 씁니다.',
        en: 'It connects to PCs, servers and Android devices so you can view their screens and control them remotely. It is also used for remote monitoring and maintenance of on-site factory PCs and HMI PCs.',
      },
    },
    {
      q: { ko: '현장에 사람이 없어도 접속할 수 있나요?', en: 'Can we connect when no one is on site?' },
      a: {
        ko: '네. 미리 허용한 기기에는 무인(상주) 원격 접속이 가능해, 사람이 없는 설비 PC·서버도 언제든 점검할 수 있습니다.',
        en: 'Yes. Pre-authorized devices support unattended remote access, so you can check unmanned equipment PCs and servers at any time.',
      },
    },
    {
      q: { ko: '인터넷이 막힌 폐쇄망에서도 쓸 수 있나요?', en: 'Does it work on closed (air-gapped) networks?' },
      a: {
        ko: '네. 공장·기관의 폐쇄망 환경에서도 원격 접속할 수 있도록 구성할 수 있습니다. 환경에 맞는 구성은 문의해 주세요.',
        en: 'Yes. It can be set up for remote access inside closed factory or institutional networks. Please contact us about the right setup for your environment.',
      },
    },
  ],
  '/business/digital-signage': [
    {
      q: { ko: '여러 매장의 사이니지 화면을 한 번에 바꿀 수 있나요?', en: 'Can we update signage screens at many locations at once?' },
      a: {
        ko: '네. 중앙 웹 CMS에서 콘텐츠를 만들어 여러 곳의 디스플레이에 원격으로 배포하고, 시간대별로 예약할 수 있습니다.',
        en: 'Yes. Create content in the central web CMS, distribute it remotely to displays at every site, and schedule it by time slot.',
      },
    },
    {
      q: { ko: '네트워크가 끊기면 화면은 어떻게 되나요?', en: 'What happens to the screens if the network drops?' },
      a: {
        ko: '단말에 받아 둔 콘텐츠로 계속 재생되어 화면이 끊기지 않고, 연결이 돌아오면 새 콘텐츠를 다시 받습니다.',
        en: 'Screens keep playing the content already stored on the device, so playback is not interrupted, and new content is fetched once the connection returns.',
      },
    },
    {
      q: { ko: '단말이 제대로 켜져 있는지 확인할 수 있나요?', en: 'Can we check whether each device is running properly?' },
      a: {
        ko: '네. 모든 단말의 동작 상태를 중앙에서 실시간으로 모니터링하고, 문제가 있으면 원격 유지보수로 조치합니다.',
        en: 'Yes. Every device’s status is monitored centrally in real time, and issues are handled through remote maintenance.',
      },
    },
  ],
};

/**
 * 페이지별 검색 제목 · 설명(<title> · meta description · OG). 없는 페이지는 각 페이지 기본값을 쓴다.
 * 길이 기준: 한국어 설명 70~110자 · 영어 설명 ≤ 160자 · 영어 제목 ≤ 50자(뒤에 " — NEXTO" 붙음).
 */
export const PAGE_SEO: Record<string, { title?: Localized; description: Localized }> = {
  '/': {
    description: {
      ko: '주식회사 넥스투 — 산업자동화·공장자동화(FA), PLC·HMI·SCADA 실시간 제어, MES·스마트팩토리, AI·빅데이터·디지털 트윈, 원격 접속 RemoteSupport, 디지털 사이니지(DID)를 만드는 소프트웨어·시스템 기업입니다.',
      en: 'NEXTO builds factory automation (PLC, HMI, SCADA), MES, smart factories, AI, big data and digital twins, plus RemoteSupport remote access and digital signage.',
    },
  },
  '/business': {
    description: {
      ko: '넥스투 사업 분야 — 산업자동화·공장자동화(PLC·HMI·SCADA·MES·AI), 디지털 사이니지(DID), 원격 접속·원격 지원 RemoteSupport.',
      en: 'NEXTO business areas — industrial & factory automation (PLC, HMI, SCADA, MES, AI), digital signage (DID) and RemoteSupport remote access.',
    },
  },
  '/services': {
    title: { ko: '산업자동화 · 공장자동화(FA)', en: 'Industrial & Factory Automation' },
    description: {
      ko: '사료공장·하수처리장·소각장·제조 공장의 산업자동화와 공장자동화(FA) — PLC·제어반·HMI·SCADA 실시간 제어, MES, 스마트팩토리, AI·디지털 트윈까지 설계·구축합니다.',
      en: 'Industrial and factory automation for feed mills, treatment plants and factories — real-time PLC, HMI and SCADA control, MES, smart factory, AI and digital twin.',
    },
  },
  '/services/industrial-automation': {
    title: { ko: '공장자동화(FA) — PLC · HMI · SCADA 제어', en: 'Factory Automation — PLC, HMI, SCADA' },
    description: {
      ko: 'PLC·제어반·HMI·SCADA 기반 실시간 제어로 계량·배합·이송·출하 공정을 자동화하고 무인 생산까지 구현하는 넥스투 공장자동화(FA) 솔루션입니다.',
      en: 'Factory automation with PLC, control panels, HMI and SCADA — real-time control of weighing, batching, conveying and shipping, up to unmanned production.',
    },
  },
  '/services/mes': {
    title: { ko: 'MES 생산관리 시스템 · 실시간 모니터링', en: 'MES — Real-time Production Monitoring' },
    description: {
      ko: '설비·센서 데이터를 실시간 수집해 시계열 데이터로 저장하고, 생산 실적·가동 모니터링 대시보드와 ERP(SAP) 연동까지 제공하는 넥스투 MES(생산 실행 시스템)입니다.',
      en: 'NEXTO MES collects equipment and sensor data in real time as time-series data, with production monitoring dashboards and ERP (SAP) integration.',
    },
  },
  '/services/smart-factory': {
    title: { ko: '스마트팩토리 구축 · 디지털 트윈', en: 'Smart Factory & Digital Twin' },
    description: {
      ko: '진단 → 공장자동화 → IoT 데이터 수집·모니터링 → AI·디지털 트윈 지능화까지, 스마트팩토리(스마트공장)를 단계적으로 구축합니다.',
      en: 'Build a smart factory step by step — assessment, factory automation, IoT data collection and monitoring, then intelligence with AI and digital twins.',
    },
  },
  '/services/ai': {
    title: { ko: '제조 AI — 빅데이터 · 딥러닝 · 예지보전', en: 'Industrial AI — Big Data, Deep Learning' },
    description: {
      ko: '설비·공정 빅데이터와 머신러닝·딥러닝으로 이상 감지, 예지보전, 품질 예측, 최적 생산 알고리즘을 현장에 적용하는 넥스투 제조 AI 솔루션입니다.',
      en: 'Industrial AI with equipment big data, machine learning and deep learning — anomaly detection, predictive maintenance, quality prediction and optimization.',
    },
  },
  '/business/remote-support': {
    title: { ko: '원격 접속 프로그램 RemoteSupport', en: 'RemoteSupport — Remote Access Software' },
    description: {
      ko: 'PC·서버·안드로이드 기기에 안전하게 원격 접속·원격 제어하는 넥스투 RemoteSupport. 무인 상주 접속, 폐쇄망, 설비 PC 원격 모니터링·원격 지원까지 지원합니다.',
      en: 'NEXTO RemoteSupport — secure remote access and control for PCs, servers and Android, with unattended access, closed networks and remote monitoring.',
    },
  },
  '/business/digital-signage': {
    title: { ko: '디지털 사이니지(DID) · 웹 CMS', en: 'Digital Signage (DID) & Web CMS' },
    description: {
      ko: '중앙 웹 CMS에서 매장·로비·공공장소 디스플레이에 콘텐츠를 원격 배포·예약하고, 단말 상태를 실시간 모니터링하는 넥스투 디지털 사이니지(DID)입니다.',
      en: 'NEXTO digital signage (DID) — distribute and schedule content to displays from a central web CMS and monitor every device in real time.',
    },
  },
  '/contact': {
    description: {
      ko: '산업자동화·공장자동화, MES·스마트팩토리, AI, 원격 접속 RemoteSupport, 디지털 사이니지 도입 문의 — 넥스투에 온라인으로 문의하거나 전화·이메일로 연락해 주세요.',
      en: 'Contact NEXTO about industrial and factory automation, MES, smart factory, AI, RemoteSupport remote access or digital signage — online form, phone or email.',
    },
  },
  '/blog': {
    description: {
      ko: '넥스투 소식 — 공장자동화·스마트팩토리·AI·디지털 트윈 기술 동향, 제조·자동화 업계 소식, 넥스투 공지를 전합니다.',
      en: 'NEXTO news — technology trends in factory automation, smart factory, AI and digital twins, industry news and company announcements.',
    },
  },
  '/projects': {
    title: { ko: '구축 사례 — 공장자동화 · 산업자동화 프로젝트', en: 'Projects — Factory Automation Case Studies' },
    description: {
      ko: '사료공장 생산·출하 자동화, 계량·배합·벌크 출하, SCADA 모니터링, ERP(SAP) 연동, 공공 폐수처리시설 자동화까지 — 넥스투 공장자동화·산업자동화 구축 사례입니다.',
      en: 'NEXTO factory and industrial automation projects — feed mill production and shipping, batching, SCADA monitoring, ERP (SAP) integration and public wastewater facilities.',
    },
  },
  '/glossary': {
    title: { ko: '기술 용어집 — 공장자동화 · AI · 원격 접속', en: 'Glossary — Automation, AI, Remote Access' },
    description: {
      ko: '공장자동화(FA)·산업자동화, PLC·HMI·SCADA, MES·스마트팩토리, AI·딥러닝·빅데이터·디지털 트윈, 원격 접속까지 — 넥스투가 쉽게 풀어 쓴 기술 용어집입니다.',
      en: 'Plain-language glossary of factory and industrial automation, PLC, HMI, SCADA, MES, smart factory, AI, deep learning, big data, digital twin and remote access.',
    },
  },
};

/**
 * 그 페이지의 검색 제목·설명(그 언어로) — 없으면 undefined(페이지 기본값 사용).
 * @param key 언어 없는 경로('/services/mes')
 */
export const pageSeo = (key: string, locale: Locale) => (PAGE_SEO[key] ? localize(PAGE_SEO[key], locale) : undefined);

/** 그 페이지의 관련 기술 용어(그 언어로 · 표시 순서) */
export const pageTerms = (key: string, locale: Locale) =>
  (PAGE_TERMS[key] ?? []).map((id) => termById(id)).filter((t): t is TechTerm => !!t).map((t) => ({ ...localize(t, locale), id: t.id }));

/** 그 페이지의 FAQ(그 언어로) */
export const pageFaqs = (key: string, locale: Locale) => localize(PAGE_FAQS[key] ?? [], locale);

/** 회사가 실제로 하는 기술 이름(구조화 정보 knowsAbout) — 대표 표기 + 영문 표기 */
export const knowsAbout = (): string[] =>
  [...new Set(TECH_TERMS.filter((t) => t.capability).flatMap((t) => [t.term.ko, t.term.en]))];
