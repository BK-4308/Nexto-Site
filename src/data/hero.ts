/**
 * 홈 히어로 슬라이드 (단일 소스 — 문구·순서·배경을 여기서만 바꾼다)
 * -------------------------------------------------------------
 * - 컴포넌트: src/components/nexto/HeroSlider.astro (자동 전환 · 진행 막대 · 마우스 올리면 멈춤 · 동작 줄이기 존중)
 * - 배경 종류(visual):
 *     'photo'   → image 사진(천천히 확대되는 켄 번스 효과)
 *     'signage' → 디스플레이 여러 대의 콘텐츠가 바뀌는 애니메이션(사진이 없는 DID 용)
 *     'remote'  → 기기들이 원격으로 연결되는 애니메이션(RemoteSupport 용)
 *   실제 현장 사진이 생기면 visual 을 'photo' 로 바꾸고 image 만 넣으면 된다.
 */
import type { ImageMetadata } from 'astro';
import automationLine from '~/assets/images/automation-line.jpg';
import industrialPipes from '~/assets/images/industrial-pipes.jpg';
import factoryInterior from '~/assets/images/factory-interior.jpg';
import plantStructure from '~/assets/images/plant-structure.jpg';
import machinery from '~/assets/images/machinery.jpg';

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
  visual: 'photo' | 'signage' | 'remote';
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
    visual: 'photo',
    image: automationLine,
    alt: '자동화 생산 라인의 로봇 설비',
  },
  {
    tab: '산업 자동화',
    eyebrow: 'INDUSTRIAL AUTOMATION',
    title: '멈추면 안 되는 공정을\n안정적으로 움직입니다',
    description: '사료공장·하수처리장·소각장·일반 공장의 공정 제어와 생산 관리(MES)를 설계·구축하고 운영까지 함께합니다.',
    cta: { text: '산업 자동화 자세히', href: '/services' },
    visual: 'photo',
    image: industrialPipes,
    alt: '플랜트 배관 설비',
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
