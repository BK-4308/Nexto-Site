/**
 * 넥스투 회사 정보 (단일 소스)
 * -------------------------------------------------------------
 * - 푸터·회사소개(오시는 길)·문의 페이지가 모두 이 값을 쓴다 → 주소·연락처가 바뀌면 이 파일만 고친다.
 * - 🔴 상호·대표·주소·사업자등록번호는 사업자등록증과 **글자까지** 같게 유지한다
 *   (코드서명 인증서 신원 확인·카드사 심사가 사이트 표기를 사업자등록 정보와 대조한다).
 * - rsp365.com(RemoteSupport) 하단 사업자 정보(`RemoteViewer/apps/web-viewer/src/legal/businessInfo.ts`)와 같은 값.
 */
import { businessAreas } from './business';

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
  /** 대표 전화 */
  tel: '02-404-3350',
  /** 팩스 */
  fax: '02-404-3351',
  /** 담당 휴대전화(문의 페이지 표기) */
  mobile: '010-7114-4308',
  /** 대표 이메일(문의 폼 수신 주소와 같음) */
  email: 'admin@nexto.co.kr',
} as const;

/**
 * 팩스 표시 스위치 — 2026-12-10 사용자 "팩스 번호는 사이트에서 숨겨 주세요"(번호는 개통, 사무실 회선 연결 전).
 * false = 푸터·회사소개·문의 페이지·검색엔진 정보(schema.org)에서 모두 빠진다. 회선 연결되면 true 로만 바꾸면 된다.
 * (팩스는 전자상거래법 사업자 표시 필수 항목이 아니라 숨겨도 된다. 전화번호는 필수라 숨기지 않는다.)
 */
export const SHOW_FAX = false;

/** 사이트에 표시할 팩스 번호(숨김이면 undefined) — 팩스를 쓰는 곳은 COMPANY.fax 대신 이것을 쓴다 */
export const shownFax: string | undefined = SHOW_FAX ? COMPANY.fax : undefined;

/**
 * "Tel. 02-… · Fax. 02-…" 문구 — 팩스 숨김이면 "Tel. 02-…" 만.
 * @param sep 전화와 팩스 사이 구분자(기본 ' · ')
 */
export const telFaxText = (sep = ' · '): string =>
  [`Tel. ${COMPANY.tel}`, shownFax && `Fax. ${shownFax}`].filter(Boolean).join(sep);

/** 전화번호를 tel: 링크용으로(하이픈 제거) */
export const telHref = (n: string): string => `tel:${n.replace(/[^0-9+]/g, '')}`;

/**
 * 신뢰 지표(홈·회사소개 공용). 🔴 사실로 확인된 수치만 — 바꿀 때 이 배열만 고친다.
 * (2026-12-09 사용자 확인값: 업력 20년 · 프로젝트 300+ · 고객사 50.
 *  업력은 법인 설립(founded) 이전 현장 경력까지 포함한 수치 — 설립 연도와 따로 관리한다.
 *  "사업 분야" 는 business.ts 의 전체 분야 수(준비 중 포함)로 계산.)
 */
export const COMPANY_STATS: { title: string; amount: string }[] = [
  { title: '년 업력', amount: '20' },
  { title: '프로젝트 수행', amount: '300+' },
  { title: '사업 분야', amount: String(businessAreas.length) },
  { title: '고객사', amount: '50' },
];
