/**
 * 홈 히어로 슬라이드 (단일 소스 — 문구·순서·배경을 여기서만 바꾼다)
 * -------------------------------------------------------------
 * - 컴포넌트: src/components/nexto/HeroSlider.astro (자동 전환 · 진행 막대 · 마우스 올리면 멈춤 · 동작 줄이기 존중)
 * - 배경 종류(visual):
 *     'photo'   → image 사진(천천히 확대되는 켄 번스 효과)
 *     'signage' → 디스플레이 여러 대의 콘텐츠가 바뀌는 애니메이션(사진이 없는 DID 용)
 *     'remote'  → 기기들이 원격으로 연결되는 애니메이션(RemoteSupport 용)
 *     'hub'     → 가운데 NEXTO 와 사업 분야(business.ts)를 잇는 연결 그림(nexto/HubVisual.astro)
 *     'mes'     → 사료공장 MES "통합 운영 현황" 모니터 + 입고→생산→출고→설비 흐름(nexto/MesScreen.astro)
 *   2026-12-09 사용자: 실사 사진 대신 모든 장을 그림(움직이는 화면)으로 — 'photo' 는 남겨 두되 지금은 안 쓴다.
 */
import type { ImageMetadata } from 'astro';
import feedPlant from '~/assets/images/feed-plant.jpg';
import type { Localized } from '~/i18n';

export interface HeroSlide {
  /** 진행 막대에 보이는 짧은 이름 */
  tab: Localized;
  /** 제목 위 작은 라벨 */
  eyebrow: string;
  /** 큰 제목(줄바꿈 = \n · 마지막 줄 강조색) */
  title: Localized;
  /** 설명 */
  description: Localized;
  /** 주 버튼 */
  cta: { text: Localized; href: string; external?: boolean };
  /** 배경 종류 */
  visual: 'photo' | 'signage' | 'remote' | 'hub' | 'mes';
  /** visual = 'photo' 일 때 사진 */
  image?: ImageMetadata;
  /** 사진 설명(대체 텍스트) */
  alt?: Localized;
}

/** 한 장이 머무는 시간(ms) */
export const HERO_INTERVAL_MS = 6500;

export const heroSlides: HeroSlide[] = [
  {
    tab: { ko: '넥스투', en: 'NEXTO' },
    eyebrow: 'WE ARE ALWAYS NEXT TO YOU', // 회사 슬로건과 같으면 NEX·T 강조 표기로 나온다(Slogan.astro)
    title: { ko: '현장의 기술,\n넥스투가 연결합니다', en: 'Technology on the ground,\nconnected by NEXTO' },
    description: {
      ko: '공장의 공정 제어부터 디지털 사이니지, 원격 지원까지. 현장에서 검증한 소프트웨어로 고객의 일을 더 쉽게 만듭니다.',
      en: 'From factory process control to digital signage and remote support — field-proven software that makes our customers’ work easier.',
    },
    cta: { text: { ko: '사업 분야 보기', en: 'Explore Our Business' }, href: '/business' },
    visual: 'hub',
  },
  {
    tab: { ko: '산업 자동화', en: 'Industrial Automation' },
    eyebrow: 'INDUSTRIAL AUTOMATION',
    title: { ko: '멈추면 안 되는 공정을\n안정적으로 움직입니다', en: 'Keeping processes that can’t stop\nrunning reliably' },
    description: {
      ko: '사료공장·하수처리장·소각장·일반 공장의 공정 제어와 생산 관리(MES)를 설계·구축하고 운영까지 함께합니다.',
      en: 'We design, build and operate process control and manufacturing execution systems (MES) for feed mills, sewage treatment plants, incineration plants and general factories.',
    },
    cta: { text: { ko: '산업 자동화 자세히', en: 'More on Industrial Automation' }, href: '/services' },
    visual: 'mes',
  },
  {
    tab: { ko: '디지털 사이니지', en: 'Digital Signage' },
    eyebrow: 'DIGITAL INFORMATION DISPLAY',
    title: { ko: '모든 화면을\n한 곳에서 관리합니다', en: 'Every screen,\nmanaged from one place' },
    description: {
      ko: '여러 곳의 디스플레이에 콘텐츠를 원격으로 배포·예약하고, 단말 상태를 중앙에서 실시간으로 확인합니다.',
      en: 'Distribute and schedule content remotely to displays across multiple sites, and monitor device status centrally in real time.',
    },
    cta: { text: { ko: '디지털 사이니지 자세히', en: 'More on Digital Signage' }, href: '/business/digital-signage' },
    visual: 'signage',
  },
  {
    tab: { ko: 'RemoteSupport', en: 'RemoteSupport' },
    eyebrow: 'REMOTE ACCESS & SUPPORT',
    title: { ko: '어디서든, 안전하게\n원격으로 지원합니다', en: 'Anywhere, securely —\nremote support that works' },
    description: {
      ko: 'PC·서버·안드로이드 기기에 바로 접속해 문제를 해결합니다. 무인 상주와 인터넷 없는 사내망까지 지원합니다.',
      en: 'Connect instantly to PCs, servers and Android devices to resolve issues — including unattended access and internal networks without internet.',
    },
    cta: { text: { ko: 'RemoteSupport 자세히', en: 'More on RemoteSupport' }, href: '/business/remote-support' },
    visual: 'remote',
  },
];

/* ───────────────────────────────────────────────────────────
 * 히어로 "디지털 사이니지" 장의 화면 속 예시 콘텐츠(SignageScreen.astro)
 * 실제 고객 화면이 아니라 "이런 화면을 운영한다"는 예시 — 숫자·문구는 표본이다.
 * ─────────────────────────────────────────────────────────── */

/*
 * 2026-12-09 사용자: "공장 화면만 있다 → 엘리베이터 DID·광고판 등 더 다양하게, 콘텐츠 더 많게"
 * → 화면 5대(LED 광고판 · 로비 메인 · 엘리베이터 · 카페 메뉴판 · 번호표 키오스크), 콘텐츠는 사진 없이 화면 안에서 그린다.
 */

/** LED 광고판(가로로 긴 화면) — 차례로 바뀌는 광고. bg = 바탕 그라데이션 두 색 */
export const signageBillboard: { kicker: string; title: Localized; sub: Localized; bg: [string, string]; icon: string }[] = [
  {
    kicker: 'WINTER SALE',
    title: { ko: '최대 50% 할인', en: 'Up to 50% Off' },
    sub: { ko: '12.01 – 12.31 · 전 매장', en: 'Dec 1 – Dec 31 · All stores' },
    bg: ['#e11d48', '#f97316'],
    icon: 'tabler:discount',
  },
  {
    kicker: 'NEW ARRIVAL',
    title: { ko: '스마트 커피머신 X2', en: 'Smart Coffee Machine X2' },
    sub: { ko: '1층 쇼룸에서 직접 체험하세요', en: 'Try it in our 1F showroom' },
    bg: ['#0f766e', '#22d3ee'],
    icon: 'tabler:coffee',
  },
  {
    kicker: 'CHRISTMAS MARKET',
    title: { ko: '12.24 크리스마스 마켓', en: 'Dec 24 Christmas Market' },
    sub: { ko: '광장 특설무대 · 17:00 점등식', en: 'Plaza stage · Tree lighting at 17:00' },
    bg: ['#166534', '#dc2626'],
    icon: 'tabler:christmas-tree',
  },
];

/** 로비 메인 화면 장면 — kind 에 따라 모양이 다르다(SignageScreen.astro) */
export type SignageScene =
  | { kind: 'promo'; kicker: string; title: Localized; sub: Localized; bg: [string, string]; icon: string }
  | { kind: 'news'; title: Localized; items: { time: string; text: Localized }[] }
  | { kind: 'event'; date: string; day: string; title: Localized; place: Localized; icon: string };
export const signageScenes: SignageScene[] = [
  {
    kind: 'promo',
    kicker: 'BRAND',
    title: { ko: '더 가볍게,\n더 빠르게', en: 'Lighter,\nfaster' },
    sub: { ko: '넥스트 스마트 오피스 솔루션', en: 'Next Smart Office Solution' },
    bg: ['#1c75bc', '#7c3aed'],
    icon: 'tabler:rocket',
  },
  {
    kind: 'news',
    title: { ko: '오늘의 뉴스', en: 'Today’s News' },
    items: [
      {
        time: '14:20',
        text: { ko: '수도권 첫 한파주의보… 내일 아침 영하 9도', en: 'First cold wave advisory for the capital area… −9°C tomorrow morning' },
      },
      {
        time: '13:05',
        text: { ko: '연말 귀성 교통 대책 발표, 임시 열차 증편', en: 'Year-end holiday travel plan announced, extra trains added' },
      },
      {
        time: '11:40',
        text: { ko: '스마트 공장 보급 사업 2차 공모 시작', en: 'Second round of smart factory program applications opens' },
      },
    ],
  },
  {
    kind: 'event',
    date: '12.20',
    day: 'FRI',
    title: { ko: '임직원 송년회', en: 'Year-End Staff Party' },
    place: { ko: '18:30 · 3층 대강당', en: '18:30 · 3F Main Hall' },
    icon: 'tabler:confetti',
  },
  {
    kind: 'promo',
    kicker: 'HEALTH',
    title: { ko: '사내 독감 예방접종', en: 'On-site Flu Vaccination' },
    sub: { ko: '12.11 – 12.13 · 3F 메디컬센터', en: 'Dec 11 – Dec 13 · 3F Medical Center' },
    bg: ['#0891b2', '#10b981'],
    icon: 'tabler:vaccine',
  },
];

/** 엘리베이터 DID — 건물 이름 · 최고층 · 아래 광고 칸(차례로) */
export const signageElevator: {
  building: Localized;
  topFloor: number;
  ads: { title: Localized; sub: Localized; icon: string; color: string }[];
} = {
  building: { ko: '넥스트 타워', en: 'Next Tower' },
  topFloor: 15,
  ads: [
    {
      title: { ko: 'B1 푸드코트', en: 'B1 Food Court' },
      sub: { ko: '오늘의 메뉴 김치찌개 7,000원', en: 'Today’s special: Kimchi stew ₩7,000' },
      icon: 'tabler:tools-kitchen-2',
      color: '#f59e0b',
    },
    {
      title: { ko: '3F 메디컬센터', en: '3F Medical Center' },
      sub: { ko: '건강검진 예약 접수 중', en: 'Now booking health checkups' },
      icon: 'tabler:stethoscope',
      color: '#10b981',
    },
    {
      title: { ko: '주차 안내', en: 'Parking' },
      sub: { ko: '방문 차량 2시간 무료', en: '2 hours free for visitors' },
      icon: 'tabler:parking',
      color: '#3b82f6',
    },
  ],
};

/** 카페 메뉴판 — best = 추천 표시 */
export const signageMenu: { name: Localized; price: string; best?: boolean }[] = [
  { name: { ko: '아메리카노', en: 'Americano' }, price: '4,000' },
  { name: { ko: '카페라떼', en: 'Caffè Latte' }, price: '4,500', best: true },
  { name: { ko: '바닐라라떼', en: 'Vanilla Latte' }, price: '5,000' },
  { name: { ko: '유자차', en: 'Yuja Tea' }, price: '4,500' },
  { name: { ko: '딸기 스무디', en: 'Strawberry Smoothie' }, price: '5,500', best: true },
];

/** 오른쪽 환율 위젯 기준값(화면에서 몇 초마다 조금씩 오르내린다) */
export const signageRates: { code: string; base: number }[] = [
  { code: 'USD', base: 1382.5 },
  { code: 'JPY', base: 921.3 },
  { code: 'EUR', base: 1498.2 },
  { code: 'CNY', base: 190.4 },
];

/** 아래 흐르는 공지 */
export const signageTicker: Localized<string[]> = {
  ko: [
    '12월 정기 점검: 12/20(토) 02:00~04:00 일부 화면 송출 중단',
    '방문 고객 주차 2시간 무료 · 안내데스크에서 등록',
    '사내 안전교육 이수율 98% — 감사합니다',
  ],
  en: [
    'December maintenance: Sat 12/20, 02:00–04:00 — some screens will be offline',
    'Visitor parking free for 2 hours · Register at the front desk',
    '98% safety training completion — thank you',
  ],
};

/* ───────────────────────────────────────────────────────────
 * 히어로 "산업 자동화" 장: 플랜트 그림(제안서 표지) 바탕 + 제어 화면들(MES 모니터 · 공정 HMI · AR 꼬리표) — MesScreen.astro
 * 출처: 농협사료 MES 제안서(2026-03-02) "통합 운영 현황" 장의 화면 구성·예시 값.
 * 실제 고객 데이터가 아니라 표본 — 화면에서 생산량·재고·설비 값이 조금씩 움직인다.
 * ─────────────────────────────────────────────────────────── */

/** 생산 현황 표(목표·생산량 단위 kg). 차례로 진행 → 다 끝나면 처음부터 다시 */
export const mesProducts: { name: Localized; target: number; produced: number }[] = [
  { name: { ko: '제품 001', en: 'Product 001' }, target: 15000, produced: 14945 },
  { name: { ko: '제품 002', en: 'Product 002' }, target: 4000, produced: 4006 },
  { name: { ko: '제품 003', en: 'Product 003' }, target: 8000, produced: 3427 },
  { name: { ko: '제품 004', en: 'Product 004' }, target: 4000, produced: 0 },
  { name: { ko: '제품 005', en: 'Product 005' }, target: 6000, produced: 0 },
];

/**
 * 설비 가동 현황 — state 'run' = 가동(초록) · 'check' = 점검(주황) · value = 표시 값 기준(조금씩 흔들림)
 * unit: 기호(A · ℃)는 언어 공통이라 문자열 그대로, 말로 된 단위('포/분')만 언어 칸 — localize 가 둘 다 문자열로 푼다.
 */
export const mesEquipment: { name: Localized; state: 'run' | 'check'; value: number; unit: string | Localized }[] = [
  { name: { ko: '분쇄기', en: 'Grinder' }, state: 'run', value: 142, unit: 'A' },
  { name: { ko: '배합기', en: 'Mixer' }, state: 'run', value: 38, unit: '℃' },
  { name: { ko: '펠렛기 1', en: 'Pellet Mill 1' }, state: 'run', value: 86, unit: '℃' },
  { name: { ko: '펠렛기 2', en: 'Pellet Mill 2' }, state: 'check', value: 0, unit: '℃' },
  { name: { ko: '냉각기', en: 'Cooler' }, state: 'run', value: 27, unit: '℃' },
  { name: { ko: '포장기', en: 'Bagging Machine' }, state: 'run', value: 24, unit: { ko: '포/분', en: 'bags/min' } },
];

/** 벌크 재고(사일로 채움 %) */
export const mesSilos: { name: string; level: number }[] = [
  { name: 'B-1', level: 78 },
  { name: 'B-2', level: 54 },
  { name: 'B-3', level: 22 },
  { name: 'B-4', level: 91 },
  { name: 'B-5', level: 63 },
];

/** 출하 알림(차례로 떠오름) — 차량 번호·거래처는 표본(영어는 로마자 표기) */
export const mesShipments: { car: Localized; client: Localized; item: Localized }[] = [
  {
    car: { ko: '12가 3456', en: '12GA 3456' },
    client: { ko: '가나다 농장', en: 'Ganada Farm' },
    item: { ko: '벌크 12톤', en: 'Bulk 12 t' },
  },
  {
    car: { ko: '34나 7812', en: '34NA 7812' },
    client: { ko: '라마 축산', en: 'Rama Livestock' },
    item: { ko: '지대 400포', en: '400 paper bags' },
  },
  {
    car: { ko: '56다 1029', en: '56DA 1029' },
    client: { ko: '바사 영농조합', en: 'Basa Farming Cooperative' },
    item: { ko: '톤백 8개', en: '8 ton bags' },
  },
];

/** 바탕 플랜트 그림 — 제안서 표지 그림의 플랜트 부분만 잘라 씀(왼쪽 흰 페이드·오른쪽 아래 표시 제외, 520×474) */
export const mesBackdrop: ImageMetadata = feedPlant;

/** 플랜트 위 AR 꼬리표 — left/top = 플랜트 그림 영역(무대 오른쪽 60%) 안 위치(%) · 제어 화면에 가리지 않는 자리 · value 는 조금씩 흔들림 */
export const mesTags: { label: Localized; value: number; unit: string; left: number; top: number }[] = [
  { label: { ko: '사일로 B-1', en: 'Silo B-1' }, value: 78, unit: '%', left: 30, top: 20 },
  { label: { ko: '사일로 B-4', en: 'Silo B-4' }, value: 91, unit: '%', left: 70, top: 50 },
  { label: { ko: '이송 라인', en: 'Conveyor Line' }, value: 42, unit: 't/h', left: 76, top: 72 },
];

/** 공정 HMI 화면(배합 라인) — 단위 설비 차례(왼쪽→오른쪽) · 흐름량 표시 */
export const mesHmi: { title: Localized; units: Localized<string[]>; flow: string; recipe: Localized } = {
  title: { ko: '공정 HMI · 배합 라인 1', en: 'Process HMI · Mixing Line 1' },
  units: {
    ko: ['원료 빈', '분쇄기', '배합기', '펠렛기'],
    en: ['Raw Material Bin', 'Grinder', 'Mixer', 'Pellet Mill'],
  },
  flow: '2,400 kg/h',
  recipe: { ko: '배합 B-12', en: 'Formula B-12' },
};
