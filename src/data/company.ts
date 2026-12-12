/**
 * 넥스투 회사 정보 (단일 소스)
 * -------------------------------------------------------------
 * - 푸터·회사소개(오시는 길)·문의 페이지가 모두 이 값을 쓴다 → 주소·연락처가 바뀌면 이 파일만 고친다.
 * - 🔴 상호·대표·주소·사업자등록번호는 사업자등록증과 **글자까지** 같게 유지한다
 *   (코드서명 인증서 신원 확인·카드사 심사가 사이트 표기를 사업자등록 정보와 대조한다).
 * - rsp365.com(RemoteSupport) 하단 사업자 정보(`RemoteViewer/apps/web-viewer/src/legal/businessInfo.ts`)와 같은 값.
 */
import { businessAreas } from './business';
import { localize, type Locale, type Localized } from '~/i18n';

export const COMPANY = {
  /** 등기 상호(국문) */
  nameKo: '주식회사 넥스투',
  /** 등기 영문 상호 — 코드서명·Apple 등 대외 신청 표기와 동일 */
  nameEn: 'NEXTO Co., Ltd.',
  /** 브랜드 슬로건 */
  slogan: 'WE ARE ALWAYS NEXT TO YOU',
  /** 설립 연도(2026-07 사이트 작업 때 사용자 확인) */
  founded: '2018',
  /** 대표이사 */
  representative: '김순이',
  /** 사업자등록번호 */
  businessNumber: '115-88-00940',
  /** 통신판매업 신고번호 */
  mailOrderNumber: '제2026-성남분당A-1168호',
  /** 사업장 주소(사업자등록증 기준) */
  address: '경기도 성남시 분당구 야탑로 103, 708호',
  /**
   * 대표 전화 — 사이트 전체(푸터 · 회사소개 · 오시는 길 · 문의 · 검색엔진 정보)가 이 값 하나를 쓴다.
   * 2026-12-11 사용자: 이전 값 02-404-3350 은 다른 곳에서 쓰는 번호라 사용 불가 → 휴대폰으로.
   * rsp365.com 하단 사업자 정보(RemoteViewer/apps/web-viewer/src/legal/businessInfo.ts phone)와 같은 값.
   */
  tel: '010-7114-4308',
  /** 담당 휴대전화 — 2026-12-11 부터 대표 전화(tel)와 같은 번호라 따로 표시하지 않음 */
  mobile: '010-7114-4308',
  /**
   * 대표 이메일 — 푸터 · 회사소개 · 오시는 길 · 검색엔진 정보(seo.ts)가 이 값 하나를 쓴다.
   * 2026-12-12 사용자: admin@ → contact@ 로 변경.
   * rsp365.com 하단 사업자 정보(RemoteViewer/apps/web-viewer/src/legal/businessInfo.ts email)와 같은 값.
   * ※ 문의 양식(Web3Forms) 수신 주소는 별개 — Web3Forms 계정(키)에 묶여 있어 코드로 바뀌지 않는다(설계 06 참고).
   */
  email: 'contact@nexto.co.kr',
  /** 영업문의 이메일(2026-12-12 사용자) — 문의 페이지 연락처 카드에 표시 */
  salesEmail: 'sales@nexto.co.kr',
  /** 일반문의 이메일(2026-12-12 사용자) — 문의 페이지 연락처 카드에 표시 */
  infoEmail: 'info@nexto.co.kr',
} as const;

/**
 * 문의 페이지 "이메일" 카드에 나열할 메일 목록(위에서부터 순서대로).
 * 메일 종류를 늘리거나 순서를 바꿀 때는 이 배열만 고친다(주소 값은 위 COMPANY 에서).
 */
export const CONTACT_EMAILS: { label: Localized; email: string }[] = [
  { label: { ko: '대표', en: 'Main' }, email: COMPANY.email },
  { label: { ko: '영업문의', en: 'Sales' }, email: COMPANY.salesEmail },
  { label: { ko: '일반문의', en: 'General' }, email: COMPANY.infoEmail },
];

/**
 * "Tel. 010-…" 문구 — 회사소개 개요 · 문의 페이지가 쓴다.
 * 2026-12-11 팩스 삭제(사용자: 02-404-3351 은 다른 곳에서 쓰는 번호) → 팩스 스위치(SHOW_FAX · shownFax)도 함께 없앰.
 */
export const telText = (): string => `Tel. ${COMPANY.tel}`;

/** 전화번호를 tel: 링크용으로(하이픈 제거) */
export const telHref = (n: string): string => `tel:${n.replace(/[^0-9+]/g, '')}`;

/**
 * 언어별 회사 표기(2026-12-11 영어판) — 화면에 보이는 상호·대표·주소는 여기서 언어에 맞게 꺼낸다(`companyText(locale)`).
 * 한국어 값은 위 COMPANY(사업자등록 정보)를 그대로 쓴다 → 등록 정보가 바뀌면 COMPANY 만 고치면 된다.
 * 🟡 영문 대표 이름·주소 = Claude 초안(2026-12-11) → 사용자 검토 대상(docs/설계/08_다국어.md §5).
 */
const COMPANY_TEXT = {
  /** 상호(정식) */
  name: { ko: COMPANY.nameKo, en: COMPANY.nameEn },
  /** 약칭(문장 속) */
  shortName: { ko: '넥스투', en: 'NEXTO' },
  /** 대표이사 이름 */
  representative: { ko: COMPANY.representative, en: 'Kim Soon-Yi' },
  /** 주소(영문 = 도로명주소 영문 표기 순서) */
  address: { ko: COMPANY.address, en: '#708, 103 Yatap-ro, Bundang-gu, Seongnam-si, Gyeonggi-do, Republic of Korea' },
} satisfies Record<string, Localized>;

/** 그 언어의 회사 표기 */
export const companyText = (locale: Locale) => localize(COMPANY_TEXT, locale);

/**
 * 신뢰 지표(홈·회사소개 공용). 🔴 사실로 확인된 수치만 — 바꿀 때 이 배열만 고친다.
 * (2026-12-09 사용자 확인값: 업력 20년 · 프로젝트 300+ · 고객사 50.
 *  업력은 법인 설립(founded) 이전 현장 경력까지 포함한 수치 — 설립 연도와 따로 관리한다.
 *  "사업 분야" 는 business.ts 의 전체 분야 수(준비 중 포함)로 계산.)
 */
export const COMPANY_STATS: { title: Localized; amount: string }[] = [
  { title: { ko: '년 업력', en: 'Years of experience' }, amount: '20' },
  { title: { ko: '프로젝트 수행', en: 'Projects delivered' }, amount: '300+' },
  { title: { ko: '사업 분야', en: 'Business areas' }, amount: String(businessAreas.length) },
  { title: { ko: '고객사', en: 'Clients' }, amount: '50' },
];

/**
 * 우리의 가치(회사소개 CoreValues 카드) — 2026-12-11 사용자 "디자인 개선".
 * 문구는 이전 Steps2 그대로 · en = 카드의 영문 키워드 · icon = tabler 아이콘 · tone = 아이콘 타일 그라데이션 2색.
 * 가치 추가·수정은 이 배열만.
 */
export const COMPANY_VALUES: { title: Localized; en: string; description: Localized; icon: string; tone: [string, string] }[] = [
  {
    title: { ko: '고객 중심', en: 'Customer First' },
    en: 'Customer First',
    description: {
      ko: '현장의 문제에서 출발해, 고객에게 실질적인 효과를 주는 해법을 제안합니다.',
      en: 'We start from real problems on the floor and propose solutions that deliver tangible results.',
    },
    icon: 'tabler:heart-handshake',
    tone: ['#14919b', '#1c75bc'],
  },
  {
    title: { ko: '검증된 기술', en: 'Proven Technology' },
    en: 'Proven Technology',
    description: {
      ko: '실증 가능한 기술만을 적용해 안정적이고 신뢰할 수 있는 시스템을 만듭니다.',
      en: 'We apply only field-proven technology to build stable, dependable systems.',
    },
    icon: 'tabler:shield-check',
    tone: ['#1c75bc', '#4f46e5'],
  },
  {
    title: { ko: '끝까지 책임', en: 'End-to-End Care' },
    en: 'End-to-End Care',
    description: {
      ko: '구축 뒤에도 원격 지원과 유지보수로 안정적인 운영을 함께합니다.',
      en: 'After go-live, we stay with you through remote support and maintenance.',
    },
    icon: 'tabler:tool',
    tone: ['#0ea5e9', '#14919b'],
  },
];

/**
 * 지도 링크(오시는 길 LocationMap) — 주소(COMPANY.address)로 검색하므로 주소만 바뀌면 함께 바뀐다.
 * embed = 페이지에 넣는 구글 지도(키 불필요) · naver / kakao = 새 창으로 여는 지도 앱 검색.
 */
const ADDR_Q = encodeURIComponent(COMPANY.address);
export const MAP_LINKS = {
  embed: `https://maps.google.com/maps?q=${ADDR_Q}&hl=ko&z=16&output=embed`,
  naver: `https://map.naver.com/p/search/${ADDR_Q}`,
  kakao: `https://map.kakao.com/link/search/${ADDR_Q}`,
} as const;

/**
 * 언어별 지도 링크 — 검색어는 한국어 주소 그대로(지도 검색 정확도), 구글 지도 화면 언어(hl)만 바꾼다.
 * (영어판: 지도 글자 영어)
 */
export const mapLinks = (locale: Locale) => ({
  ...MAP_LINKS,
  embed: MAP_LINKS.embed.replace('hl=ko', `hl=${locale}`),
});
