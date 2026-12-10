import { getPermalink, getBlogPermalink } from './utils/permalinks';
import { businessAreas, businessHref } from './data/business';
import { COMPANY, shownFax, telHref } from './data/company';

// ─────────────────────────────────────────────────────────────
// 넥스투 글로벌 내비게이션 / 푸터
// - 사업 분야 메뉴·푸터 링크는 src/data/business.ts 에서 자동 생성(분야 추가 = 그 파일만).
// - 연락처·사업자 정보는 src/data/company.ts 한 곳에서.
// ─────────────────────────────────────────────────────────────

/** 상세가 있는 사업 분야 → 메뉴 링크(준비 중 분야는 메뉴에서 뺀다) */
const businessLinks = businessAreas
  .map((a) => ({ text: a.title, href: businessHref(a) }))
  .filter((l): l is { text: string; href: string } => !!l.href)
  .map((l) => ({ text: l.text, href: getPermalink(l.href) }));

export const headerData = {
  links: [
    { text: '회사소개', href: getPermalink('/about') },
    {
      // 드롭다운: 전체 보기 + 분야별
      text: '사업 분야',
      links: [{ text: '전체 보기', href: getPermalink('/business') }, ...businessLinks],
    },
    { text: '소식', href: getBlogPermalink() },
    { text: '문의', href: getPermalink('/contact') },
  ],
  actions: [{ text: '문의하기', href: getPermalink('/contact'), variant: 'primary' as const }],
};

export const footerData = {
  links: [
    {
      title: '회사',
      links: [
        { text: '회사소개', href: getPermalink('/about') },
        { text: '사업 분야', href: getPermalink('/business') },
        { text: '소식', href: getBlogPermalink() },
        { text: '문의', href: getPermalink('/contact') },
      ],
    },
    {
      title: '사업 분야',
      links: businessLinks,
    },
    {
      title: '연락처',
      links: [
        { text: COMPANY.address },
        { text: `Tel. ${COMPANY.tel}`, href: telHref(COMPANY.tel) },
        // 팩스는 SHOW_FAX 스위치가 켜져 있을 때만(company.ts)
        ...(shownFax ? [{ text: `Fax. ${shownFax}` }] : []),
        { text: COMPANY.email, href: `mailto:${COMPANY.email}` },
      ],
    },
  ],
  secondaryLinks: [],
  socialLinks: [{ ariaLabel: 'Email', icon: 'tabler:mail', href: `mailto:${COMPANY.email}` }],
  // 사업자 정보(전자상거래법 표시 항목) + 저작권 — 사업자등록증과 같은 표기
  footNote: `
    ${COMPANY.nameKo} (${COMPANY.nameEn}) · 대표이사 ${COMPANY.representative} · 사업자등록번호 ${COMPANY.businessNumber}
    · 통신판매업 신고 ${COMPANY.mailOrderNumber}<br />
    ${COMPANY.address} · Tel. ${COMPANY.tel} · ${COMPANY.email}<br />
    © ${new Date().getFullYear()} ${COMPANY.nameEn} All rights reserved.
  `,
};
