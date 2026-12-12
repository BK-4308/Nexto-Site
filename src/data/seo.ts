/**
 * 검색 최적화(SEO) 설정 · 구조화 데이터(JSON-LD) 생성기 — 단일 소스
 * -------------------------------------------------------------
 * - 사이트 대표 주소(canonical)는 `config.yaml site.site` 와 같아야 한다(사이트맵·canonical·OG 가 그 값을 쓴다).
 * - 검색엔진 소유 확인 코드는 여기 상수만 채우면 모든 페이지 <head> 에 들어간다(SiteVerification.astro).
 *     Google Search Console → "HTML 태그" 방식의 content 값
 *     네이버 서치어드바이저 → "HTML 태그" 방식의 content 값
 * - JSON-LD: 모든 페이지 = Organization + WebSite, 하위 페이지 = BreadcrumbList,
 *   분야 상세 = Service(또는 SoftwareApplication). schema.org 어휘.
 */
import { COMPANY } from './company';
import { knowsAbout } from './keywords';
import { DEFAULT_LOCALE, localeConfig, localizePath, useUi, type Locale } from '~/i18n';

/** 사이트 대표 주소(끝 / 없음) — config.yaml site.site 와 맞출 것 */
export const SITE_URL = 'https://nexto.co.kr';

/**
 * 검색엔진 소유 확인 코드(발급 후 채운다 — 비어 있으면 태그를 넣지 않는다)
 * 🔴 확인 후에도 지우지 말 것 — 지우면 검색엔진 쪽 소유 확인이 풀린다.
 *   google = 2026-12-11 Search Console "URL 접두어 https://nexto.co.kr" 속성
 *   naver  = 2026-12-11 서치어드바이저 "https://nexto.co.kr" · HTML 태그 방식
 */
export const SITE_VERIFICATION = {
  google: 'h0DNc2LZJi1WvcEGZfIh2q_mxHsdSfr89IN-i8Jw8OM',
  naver: '47d8599b4231fb5fbcb307806a68b147e97f371a',
} as const;

/** 절대 주소로 */
export const absUrl = (path: string): string => (path.startsWith('http') ? path : `${SITE_URL}${path.startsWith('/') ? '' : '/'}${path}`);

/** JSON-LD 한 덩어리(자유 형식 객체) */
export type JsonLd = Record<string, unknown>;

/** 회사(Organization) — 모든 페이지 공통. 다른 JSON-LD 가 `@id` 로 참조한다. */
export function organizationLd(): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${SITE_URL}/#organization`,
    name: COMPANY.nameKo,
    alternateName: [COMPANY.nameEn, '넥스투', 'NEXTO'],
    url: SITE_URL,
    logo: absUrl('/favicon.svg'),
    slogan: COMPANY.slogan,
    email: COMPANY.email,
    telephone: COMPANY.tel,
    taxID: COMPANY.businessNumber,
    address: {
      '@type': 'PostalAddress',
      streetAddress: '야탑로 103, 708호',
      addressLocality: '성남시 분당구',
      addressRegion: '경기도',
      addressCountry: 'KR',
    },
    // 같은 회사가 운영하는 제품 사이트(검색엔진이 관계를 이해하도록)
    sameAs: ['https://rsp365.com'],
    // 회사가 실제로 하는 기술 분야(2026-12-12 · keywords.ts 의 capability 용어 — 한·영)
    knowsAbout: knowsAbout(),
  };
}

/**
 * 자주 묻는 질문(FAQPage) — 화면에 보이는 FAQ 와 같은 내용이어야 한다(구글 지침).
 * @param faqs 그 언어로 푼 [{q, a}]
 */
export function faqLd(faqs: { q: string; a: string }[]): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
}

/**
 * 용어집(DefinedTermSet) — /glossary 페이지용.
 * @param name  용어집 이름 · @param path 그 언어 주소 · @param terms 그 언어로 푼 용어
 */
export function glossaryLd(name: string, path: string, terms: { id: string; term: string; definition: string; aliases: string[] }[]): JsonLd {
  const url = absUrl(path);
  return {
    '@context': 'https://schema.org',
    '@type': 'DefinedTermSet',
    '@id': `${url}#terms`,
    name,
    url,
    hasDefinedTerm: terms.map((t) => ({
      '@type': 'DefinedTerm',
      '@id': `${url}#${t.id}`,
      name: t.term,
      alternateName: t.aliases,
      description: t.definition,
      inDefinedTermSet: `${url}#terms`,
    })),
  };
}

/** 웹사이트(WebSite) — 모든 페이지 공통 · 언어 = 그 페이지 언어(2026-12-11 영어판) */
export function websiteLd(locale: Locale = DEFAULT_LOCALE): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    url: absUrl(localizePath('/', locale)),
    name: useUi(locale).meta.siteName,
    inLanguage: localeConfig(locale).htmlLang,
    publisher: { '@id': `${SITE_URL}/#organization` },
  };
}

/**
 * 이동 경로(BreadcrumbList) — [{name, path}] 순서대로(홈은 자동으로 맨 앞).
 * path 는 언어 없는 경로('/business')로 주면 locale 접두어가 자동으로 붙는다.
 */
export function breadcrumbLd(trail: { name: string; path: string }[], locale: Locale = DEFAULT_LOCALE): JsonLd {
  const items = [{ name: useUi(locale).common.home, path: '/' }, ...trail].map((it) => ({ ...it, path: localizePath(it.path, locale) }));
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: absUrl(it.path),
    })),
  };
}

/**
 * 서비스·제품(Service / SoftwareApplication) — 분야 상세 페이지용.
 * @param kind  'Service' = 구축·운영 서비스 / 'SoftwareApplication' = 설치형 소프트웨어 제품
 * @param extra 운영체제 등 추가 속성
 */
export function offeringLd(
  kind: 'Service' | 'SoftwareApplication',
  name: string,
  description: string,
  path: string,
  extra: JsonLd = {}
): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': kind,
    name,
    description,
    url: absUrl(path),
    provider: { '@id': `${SITE_URL}/#organization` },
    ...(kind === 'SoftwareApplication' ? { publisher: { '@id': `${SITE_URL}/#organization` } } : {}),
    ...extra,
  };
}
