import { getBlogPermalink } from './utils/permalinks';
import { businessAreas, businessHref } from './data/business';
import { COMPANY, companyText, telHref } from './data/company';
import { localize, localizePath, useUi, type Locale } from './i18n';

// ─────────────────────────────────────────────────────────────
// 넥스투 글로벌 내비게이션 / 푸터 — 언어별로 만든다(2026-12-11 영어판).
// - 메뉴 이름 = 화면 문구 사전(src/i18n/ui) · 주소 = localizePath(언어 접두어 자동)
// - 사업 분야 메뉴·푸터 링크는 src/data/business.ts 에서 자동 생성(분야 추가 = 그 파일만).
// - 연락처·사업자 정보는 src/data/company.ts 한 곳에서.
// ─────────────────────────────────────────────────────────────

/** 상세가 있는 사업 분야 → 메뉴 링크(준비 중 분야는 메뉴에서 뺀다) */
const businessLinks = (locale: Locale) =>
  businessAreas
    .map((a) => ({ text: localize(a.title, locale), href: businessHref(a) }))
    .filter((l): l is { text: string; href: string } => !!l.href)
    .map((l) => ({ text: l.text, href: localizePath(l.href, locale) }));

/** 헤더 메뉴(언어별) */
export const getHeaderData = (locale: Locale) => {
  const t = useUi(locale);
  const link = (p: string) => localizePath(p, locale);
  return {
    links: [
      { text: t.nav.about, href: link('/about') },
      {
        // 드롭다운: 사업 분야 전체(목록) + 분야별
        text: t.nav.business,
        links: [{ text: t.nav.businessAll, href: link('/business') }, ...businessLinks(locale)],
      },
      // 구축 사례(2026-12-12 사용자 — 소식과 분리 · 상단 메뉴 신설)
      { text: t.nav.projects, href: link('/projects') },
      { text: t.nav.news, href: link(getBlogPermalink()) },
      { text: t.nav.contact, href: link('/contact') },
    ],
    actions: [{ text: t.common.contact, href: link('/contact'), variant: 'primary' as const }],
  };
};

/** 푸터(언어별) */
export const getFooterData = (locale: Locale) => {
  const t = useUi(locale);
  const c = companyText(locale);
  const link = (p: string) => localizePath(p, locale);
  return {
    links: [
      {
        title: t.nav.footerCompany,
        links: [
          { text: t.nav.about, href: link('/about') },
          { text: t.nav.business, href: link('/business') },
          { text: t.nav.projects, href: link('/projects') },
          { text: t.nav.news, href: link(getBlogPermalink()) },
          // 기술 용어집(2026-12-12 검색 키워드 — 모든 페이지에서 용어집으로 가는 내부 링크)
          { text: t.keywords.glossaryNav, href: link('/glossary') },
          { text: t.nav.contact, href: link('/contact') },
        ],
      },
      {
        title: t.nav.footerBusiness,
        links: businessLinks(locale),
      },
      {
        title: t.nav.footerContact,
        links: [
          { text: c.address },
          { text: `Tel. ${COMPANY.tel}`, href: telHref(COMPANY.tel) },
          { text: COMPANY.email, href: `mailto:${COMPANY.email}` },
        ],
      },
    ],
    secondaryLinks: [],
    socialLinks: [{ ariaLabel: 'Email', icon: 'tabler:mail', href: `mailto:${COMPANY.email}` }],
    // 사업자 정보(전자상거래법 표시 항목) + 저작권 — 사업자등록증과 같은 표기(번호들은 언어와 무관하게 원문 그대로)
    footNote: `
    ${COMPANY.nameKo} (${COMPANY.nameEn}) · ${t.nav.ceo} ${c.representative} · ${t.nav.bizNo} ${COMPANY.businessNumber}
    · ${t.nav.mailOrderNo} ${COMPANY.mailOrderNumber}<br />
    ${c.address} · Tel. ${COMPANY.tel} · ${COMPANY.email}<br />
    © ${new Date().getFullYear()} ${COMPANY.nameEn} All rights reserved.
  `,
  };
};
