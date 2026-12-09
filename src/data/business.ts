/**
 * 넥스투 사업 분야 (단일 소스)
 * -------------------------------------------------------------
 * - 홈 "사업 분야" 카드 · 사업 분야 허브(/business) · 분야 상세(/business/{slug}) · 푸터 링크가 모두 이 배열을 쓴다.
 * - 분야 추가/순서 변경 = 이 배열만 고친다(데이터 주도 — 변경 최소화).
 * - 상세 페이지 방식은 `detail` 로 고른다:
 *     'page'     → /business/{slug} 공통 상세 템플릿(아래 `page` 내용으로 렌더)
 *     'services' → 기존 산업 자동화 허브(/services — 하위 솔루션 4종 + 구축 사례)
 *     'none'     → 상세 없음(준비 중 카드)
 * - 사실 정보(고객사·실적 수치)는 임의로 만들지 않는다. 확인된 내용만 쓴다.
 * - 카드 사진(`image`)이 없는 분야는 아이콘 그림으로 대신한다 → 실제 사진이 생기면 image 만 넣으면 된다.
 */
import type { ImageMetadata } from 'astro';

/** 상세 페이지의 기능 한 칸 */
export interface BusinessFeature {
  title: string;
  description: string;
  /** tabler 아이콘 이름 */
  icon: string;
}

/** 공통 상세 템플릿(/business/{slug})이 쓰는 내용 */
export interface BusinessPage {
  /** 히어로 큰 제목(줄바꿈은 \n) */
  headline: string;
  /** 히어로 설명 */
  intro: string;
  /** 히어로 아래 강조 칩(지원 플랫폼 등) */
  chips: string[];
  /** 주요 기능 */
  features: BusinessFeature[];
  /** 활용 분야 */
  useCases: { title: string; description: string }[];
  /** 외부 제품 사이트(있으면 히어로·CTA 에 버튼) */
  external?: { text: string; href: string };
  /** 검색엔진용 구조화 데이터 종류 — 구축·운영 = Service, 설치형 제품 = SoftwareApplication(+운영체제 등 추가 속성) */
  schema: { type: 'Service' | 'SoftwareApplication'; extra?: Record<string, unknown> };
}

/** 사업 분야 한 건 */
export interface BusinessArea {
  /** URL 슬러그 */
  slug: string;
  /** 분야 이름 */
  title: string;
  /** 영문 라벨(카드 상단 작은 글씨) */
  label: string;
  /** tabler 아이콘 */
  icon: string;
  /**
   * 카드 그림의 작은 보조 아이콘 3개(큰 아이콘 둘레를 도는 위성) — 분야 성격을 보여 주는 기능 아이콘.
   * 2026-12-09 사용자 "아이콘이 큰 네모에 비해 너무 빈약" → 유리 원판 + 고리 + 위성으로 그림을 채운다.
   */
  artIcons: [string, string, string];
  /** 카드 사진(없으면 아이콘 그림) */
  image?: ImageMetadata;
  /** 카드 그림 색(사진 없을 때 그라디언트 두 색) */
  tone: [string, string];
  /** 카드용 한두 줄 요약 */
  summary: string;
  /** 카드 하단 키워드 */
  keywords: string[];
  /** 진행 상태 — 'soon' 이면 카드가 "준비 중" 표시 + 링크 없음("자세히 보기"는 모양만 같게 보임) */
  status: 'live' | 'soon';
  /** 상세 방식(위 파일 주석 참조) */
  detail: 'page' | 'services' | 'none';
  /** detail = 'page' 일 때 내용 */
  page?: BusinessPage;
}

/** 상세 링크 계산 — 카드·푸터·내비가 같은 규칙을 쓰게 한 곳에 둔다. 상세가 없으면 null. */
export function businessHref(area: BusinessArea): string | null {
  if (area.detail === 'services') return '/services';
  if (area.detail === 'page') return `/business/${area.slug}`;
  return null;
}

/** 사업 분야 목록(표시 순서 = 배열 순서) */
export const businessAreas: BusinessArea[] = [
  {
    slug: 'industrial-automation',
    title: '산업 자동화',
    label: 'Industrial Automation',
    icon: 'tabler:building-factory-2',
    artIcons: ['tabler:gauge', 'tabler:chart-histogram', 'tabler:robot'],
    // 사진 대신 아이콘 그림(다른 분야와 통일 — 2026-12-09 사용자) · 청록 = 산업·공정 느낌
    tone: ['#0b4f5c', '#14919b'],
    summary:
      '사료공장·하수처리장·소각장·일반 공장의 공정 제어와 생산 관리(MES)를 설계·구축하고 운영까지 함께합니다.',
    keywords: ['공정 제어', 'MES', '스마트 팩토리', 'AI'],
    status: 'live',
    detail: 'services',
  },
  {
    slug: 'digital-signage',
    title: '디지털 사이니지 (DID)',
    label: 'Digital Information Display',
    icon: 'tabler:device-tv',
    artIcons: ['tabler:calendar-time', 'tabler:photo', 'tabler:broadcast'],
    tone: ['#0d4f86', '#2b8fd6'],
    summary: '중앙 웹 CMS 에서 여러 곳의 디스플레이에 콘텐츠를 배포·예약하고, 단말 상태를 한 화면에서 관제합니다.',
    keywords: ['웹 CMS', '원격 배포', '스케줄', '단말 관제'],
    status: 'live',
    detail: 'page',
    page: {
      headline: '모든 화면을\n한 곳에서 관리합니다',
      intro:
        '레이아웃·영상·이미지·실시간 위젯으로 화면을 구성하고, 매장·로비·공공장소의 디스플레이에 원격으로 배포·예약합니다. 단말의 동작 상태는 중앙에서 실시간으로 확인합니다.',
      chips: ['Windows', 'Android', 'Linux', '웹 CMS'],
      features: [
        {
          title: '화면 편집기',
          description: '구역(존) 단위 레이아웃에 영상·이미지·텍스트·위젯을 배치합니다. 편집기 미리보기와 실제 단말 출력이 같습니다.',
          icon: 'tabler:layout-board',
        },
        {
          title: '원격 배포 · 스케줄',
          description: '단말·그룹별로 콘텐츠를 배포하고 시간대·요일·기간에 따라 자동으로 바꿔 송출합니다.',
          icon: 'tabler:calendar-time',
        },
        {
          title: '실시간 위젯',
          description: '날씨·시계·공지·외부 데이터 같은 동적 정보를 화면에 실시간으로 표시합니다.',
          icon: 'tabler:cloud-data-connection',
        },
        {
          title: '단말 통합 관제',
          description: '전원·네트워크·재생 상태를 중앙에서 확인하고, 이상이 생기면 바로 알 수 있습니다.',
          icon: 'tabler:heart-rate-monitor',
        },
        {
          title: '오프라인에도 끊김 없이',
          description: '콘텐츠를 단말에 저장해 두고 재생하므로 네트워크가 끊겨도 화면이 멈추지 않습니다.',
          icon: 'tabler:wifi-off',
        },
        {
          title: '원격 유지보수',
          description: '넥스투 원격 지원(RemoteSupport)과 연동해 현장 방문 없이 단말을 점검·조치합니다.',
          icon: 'tabler:tools',
        },
      ],
      useCases: [
        { title: '금융 · 공공기관', description: '객장·로비의 안내, 금리·환율 정보, 공지 송출' },
        { title: '매장 · 프랜차이즈', description: '여러 지점의 메뉴·프로모션을 본사에서 일괄 관리' },
        { title: '기업 · 공장', description: '사내 공지, 생산 현황·안전 정보 표시' },
      ],
      schema: { type: 'Service', extra: { serviceType: '디지털 사이니지 시스템 구축·운영' } },
    },
  },
  {
    slug: 'remote-support',
    title: '원격 지원 RemoteSupport',
    label: 'Remote Access & Support',
    icon: 'tabler:device-desktop-share',
    artIcons: ['tabler:shield-lock', 'tabler:file-arrow-right', 'tabler:terminal-2'],
    tone: ['#0d2a4a', '#1c75bc'],
    summary: 'PC·서버·안드로이드 기기에 안전하게 원격 접속해 지원·관리합니다. 무인 상주와 폐쇄망 환경까지 지원합니다.',
    keywords: ['원격 제어', '무인 접속', '파일 전송', '폐쇄망'],
    status: 'live',
    detail: 'page',
    page: {
      headline: '어디서든, 안전하게\n원격으로 지원합니다',
      intro:
        '고객 PC·현장 서버·안드로이드 단말에 바로 접속해 문제를 해결합니다. 설치 한 번으로 무인 상주하고, 인터넷이 없는 사내망에서도 쓸 수 있습니다.',
      chips: ['Windows', 'macOS', 'Linux', 'Android'],
      features: [
        {
          title: '빠르고 선명한 원격 제어',
          description: '다중 모니터, 화질·프레임 조절, 단축키 전달로 자리에 앉은 것처럼 조작합니다.',
          icon: 'tabler:device-desktop',
        },
        {
          title: '무인 상주 접속',
          description: '서비스로 상주해 사람이 없어도 접속합니다. 로그인 화면·재부팅 뒤에도 이어집니다.',
          icon: 'tabler:clock-24',
        },
        {
          title: '파일 전송 · 채팅 · 녹화',
          description: '파일 주고받기, 클립보드 공유, 채팅, 화면 그리기, 세션 녹화를 지원합니다.',
          icon: 'tabler:files',
        },
        {
          title: '리눅스 원격 터미널',
          description: '서버에 탭·분할 터미널과 파일 탐색기로 접속해 관리합니다.',
          icon: 'tabler:terminal-2',
        },
        {
          title: '폐쇄망 · 직접 접속',
          description: '사내 서버 설치형, 같은 망 직접 접속으로 인터넷 없는 현장에서도 씁니다.',
          icon: 'tabler:building-fortress',
        },
        {
          title: '보안 · 관리',
          description: '종단 간 암호화, 사용자 등급, 기기 차단, 접속 이력과 감사 로그를 제공합니다.',
          icon: 'tabler:shield-lock',
        },
      ],
      useCases: [
        { title: '고객 지원 · 헬프데스크', description: '접속 코드 하나로 고객 PC 에 바로 연결해 문제 해결' },
        { title: '현장 설비 · 서버 관리', description: '공장 HMI·서버·DID 단말을 방문 없이 점검' },
        { title: '재택 · 외근', description: '사무실 PC 에 안전하게 접속해 업무' },
      ],
      external: { text: 'RemoteSupport 바로가기', href: 'https://rsp365.com' },
      schema: {
        type: 'SoftwareApplication',
        extra: {
          applicationCategory: 'BusinessApplication',
          operatingSystem: 'Windows, macOS, Linux, Android',
          sameAs: 'https://rsp365.com',
        },
      },
    },
  },
  {
    // 2026-12-09 사용자: 구체 분야(반려동물)는 밝히지 않고 "모니터링 서비스"로 두루뭉술하게 표기
    slug: 'monitoring',
    title: '모니터링 서비스',
    label: 'Monitoring Service',
    icon: 'tabler:activity-heartbeat',
    artIcons: ['tabler:bell-ringing', 'tabler:chart-dots', 'tabler:device-mobile'],
    tone: ['#8a6a3d', '#c9a36b'],
    summary: '상태를 실시간으로 살피고 이상이 생기면 바로 알려 주는 모바일 모니터링 서비스를 준비하고 있습니다.',
    keywords: ['모니터링', '모바일 앱', '알림', '이력 관리'],
    status: 'soon',
    detail: 'none',
  },
];

/** 상세 템플릿(/business/{slug})으로 만들 분야만 */
export const businessPages = businessAreas.filter((a) => a.detail === 'page' && a.page);
