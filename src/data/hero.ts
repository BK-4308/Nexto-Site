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
import factoryInterior from '~/assets/images/factory-interior.jpg';
import plantStructure from '~/assets/images/plant-structure.jpg';
import machinery from '~/assets/images/machinery.jpg';
import feedPlant from '~/assets/images/feed-plant.jpg';

export interface HeroSlide {
  /** 진행 막대에 보이는 짧은 이름 */
  tab: string;
  /** 제목 위 작은 라벨 */
  eyebrow: string;
  /** 큰 제목(줄바꿈 = \n · 마지막 줄 강조색) */
  title: string;
  /** 설명 */
  description: string;
  /** 주 버튼 */
  cta: { text: string; href: string; external?: boolean };
  /** 배경 종류 */
  visual: 'photo' | 'signage' | 'remote' | 'hub' | 'mes';
  /** visual = 'photo' 일 때 사진 */
  image?: ImageMetadata;
  /** 사진 설명(대체 텍스트) */
  alt?: string;
}

/** 한 장이 머무는 시간(ms) */
export const HERO_INTERVAL_MS = 6500;

export const heroSlides: HeroSlide[] = [
  {
    tab: '넥스투',
    eyebrow: 'WE ARE ALWAYS NEXT TO YOU', // 회사 슬로건과 같으면 NEX·T 강조 표기로 나온다(Slogan.astro)
    title: '현장의 기술,\n넥스투가 연결합니다',
    description: '공장의 공정 제어부터 디지털 사이니지, 원격 지원까지. 현장에서 검증한 소프트웨어로 고객의 일을 더 쉽게 만듭니다.',
    cta: { text: '사업 분야 보기', href: '/business' },
    visual: 'hub',
  },
  {
    tab: '산업 자동화',
    eyebrow: 'INDUSTRIAL AUTOMATION',
    title: '멈추면 안 되는 공정을\n안정적으로 움직입니다',
    description: '사료공장·하수처리장·소각장·일반 공장의 공정 제어와 생산 관리(MES)를 설계·구축하고 운영까지 함께합니다.',
    cta: { text: '산업 자동화 자세히', href: '/services' },
    visual: 'mes',
  },
  {
    tab: '디지털 사이니지',
    eyebrow: 'DIGITAL INFORMATION DISPLAY',
    title: '모든 화면을\n한 곳에서 관리합니다',
    description: '여러 곳의 디스플레이에 콘텐츠를 원격으로 배포·예약하고, 단말 상태를 중앙에서 실시간으로 확인합니다.',
    cta: { text: '디지털 사이니지 자세히', href: '/business/digital-signage' },
    visual: 'signage',
  },
  {
    tab: 'RemoteSupport',
    eyebrow: 'REMOTE ACCESS & SUPPORT',
    title: '어디서든, 안전하게\n원격으로 지원합니다',
    description: 'PC·서버·안드로이드 기기에 바로 접속해 문제를 해결합니다. 무인 상주와 인터넷 없는 사내망까지 지원합니다.',
    cta: { text: 'RemoteSupport 자세히', href: '/business/remote-support' },
    visual: 'remote',
  },
];

/* ───────────────────────────────────────────────────────────
 * 히어로 "디지털 사이니지" 장의 화면 속 예시 콘텐츠(SignageScreen.astro)
 * 실제 고객 화면이 아니라 "이런 화면을 운영한다"는 예시 — 숫자·문구는 표본이다.
 * ─────────────────────────────────────────────────────────── */

/** 메인 화면 영상 영역에 차례로 나오는 장면(사진 + 자막) */
export const signageMedia: { image: ImageMetadata; title: string; sub: string }[] = [
  { image: factoryInterior, title: '스마트 생산 라인 견학 안내', sub: '매주 목요일 14:00 · 1층 안내데스크' },
  { image: plantStructure, title: '무재해 365일 달성', sub: '안전이 최고의 품질입니다' },
  { image: machinery, title: '신규 설비 가동 시작', sub: '2라인 자동화 증설 완료' },
];

/** 오른쪽 환율 위젯 기준값(화면에서 몇 초마다 조금씩 오르내린다) */
export const signageRates: { code: string; base: number }[] = [
  { code: 'USD', base: 1382.5 },
  { code: 'JPY', base: 921.3 },
  { code: 'EUR', base: 1498.2 },
  { code: 'CNY', base: 190.4 },
];

/** 아래 흐르는 공지 */
export const signageTicker = [
  '12월 정기 점검: 12/20(토) 02:00~04:00 일부 화면 송출 중단',
  '방문 고객 주차 2시간 무료 · 안내데스크에서 등록',
  '사내 안전교육 이수율 98% — 감사합니다',
];

/* ───────────────────────────────────────────────────────────
 * 히어로 "산업 자동화" 장: 플랜트 그림(제안서 표지) 바탕 + 제어 화면들(MES 모니터 · 공정 HMI · AR 꼬리표) — MesScreen.astro
 * 출처: 농협사료 MES 제안서(2026-03-02) "통합 운영 현황" 장의 화면 구성·예시 값.
 * 실제 고객 데이터가 아니라 표본 — 화면에서 생산량·재고·설비 값이 조금씩 움직인다.
 * ─────────────────────────────────────────────────────────── */

/** 생산 현황 표(목표·생산량 단위 kg). 차례로 진행 → 다 끝나면 처음부터 다시 */
export const mesProducts: { name: string; target: number; produced: number }[] = [
  { name: '제품 001', target: 15000, produced: 14945 },
  { name: '제품 002', target: 4000, produced: 4006 },
  { name: '제품 003', target: 8000, produced: 3427 },
  { name: '제품 004', target: 4000, produced: 0 },
  { name: '제품 005', target: 6000, produced: 0 },
];

/** 설비 가동 현황 — state 'run' = 가동(초록) · 'check' = 점검(주황) · value = 표시 값 기준(조금씩 흔들림) */
export const mesEquipment: { name: string; state: 'run' | 'check'; value: number; unit: string }[] = [
  { name: '분쇄기', state: 'run', value: 142, unit: 'A' },
  { name: '배합기', state: 'run', value: 38, unit: '℃' },
  { name: '펠렛기 1', state: 'run', value: 86, unit: '℃' },
  { name: '펠렛기 2', state: 'check', value: 0, unit: '℃' },
  { name: '냉각기', state: 'run', value: 27, unit: '℃' },
  { name: '포장기', state: 'run', value: 24, unit: '포/분' },
];

/** 벌크 재고(사일로 채움 %) */
export const mesSilos: { name: string; level: number }[] = [
  { name: 'B-1', level: 78 },
  { name: 'B-2', level: 54 },
  { name: 'B-3', level: 22 },
  { name: 'B-4', level: 91 },
  { name: 'B-5', level: 63 },
];

/** 출하 알림(차례로 떠오름) */
export const mesShipments: { car: string; client: string; item: string }[] = [
  { car: '12가 3456', client: '가나다 농장', item: '벌크 12톤' },
  { car: '34나 7812', client: '라마 축산', item: '지대 400포' },
  { car: '56다 1029', client: '바사 영농조합', item: '톤백 8개' },
];

/** 바탕 플랜트 그림 — 제안서 표지 그림의 플랜트 부분만 잘라 씀(왼쪽 흰 페이드·오른쪽 아래 표시 제외, 520×474) */
export const mesBackdrop: ImageMetadata = feedPlant;

/** 플랜트 위 AR 꼬리표 — left/top = 플랜트 그림 영역(무대 오른쪽 60%) 안 위치(%) · 제어 화면에 가리지 않는 자리 · value 는 조금씩 흔들림 */
export const mesTags: { label: string; value: number; unit: string; left: number; top: number }[] = [
  { label: '사일로 B-1', value: 78, unit: '%', left: 30, top: 20 },
  { label: '사일로 B-4', value: 91, unit: '%', left: 70, top: 50 },
  { label: '이송 라인', value: 42, unit: 't/h', left: 76, top: 72 },
];

/** 공정 HMI 화면(배합 라인) — 단위 설비 차례(왼쪽→오른쪽) · 흐름량 표시 */
export const mesHmi = {
  title: '공정 HMI · 배합 라인 1',
  units: ['원료 빈', '분쇄기', '배합기', '펠렛기'],
  flow: '2,400 kg/h',
  recipe: '배합 B-12',
};
