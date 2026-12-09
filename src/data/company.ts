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
