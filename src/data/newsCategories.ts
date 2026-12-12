/**
 * 글 분류 — 구축 사례 / 소식 구분(2026-12-12 사용자 "프로젝트 진행 내역과 소식(기술동향 · 업계 소식 · 기타 정보 등)은 구별")
 * -------------------------------------------------------------
 * - 글 frontmatter `category` 에 아래 키 중 하나를 쓴다(언어 공통 키 · 보이는 이름 = i18n ui blog.categories).
 * - `project` = 구축 사례 → /projects 목록(상단 메뉴 "구축 사례"). 글 주소는 그대로(/project-…) — 검색 기록 유지.
 * - 그 밖의 분류 = 소식 → /blog 목록(분류 탭 = NEWS_CATEGORIES 순서).
 * 분류를 추가하려면: 여기 NEWS_CATEGORIES 에 키 추가 + ko/en blog.categories 에 이름 + (선택) PostCover 그림.
 */

/** 구축 사례 분류 키 */
export const PROJECT_CATEGORY = 'project';

/** 소식 분류 키(탭 순서) — 기술 동향 · 업계 소식 · 공지 · 기타 */
export const NEWS_CATEGORIES = ['tech', 'industry', 'notice', 'etc'] as const;
export type NewsCategory = (typeof NEWS_CATEGORIES)[number];

/**
 * 소식 목록 한 쪽에 보이는 글 수 — 분류 탭이 화면에서 바로 거르므로(쪽 나눔 없이) 넉넉히.
 * 글이 이보다 많아지면 2쪽이 생긴다(2쪽부터 noindex · 사이트맵 제외).
 */
export const NEWS_PAGE_SIZE = 60;

/** 구축 사례 글인지 */
export const isProjectPost = (post: { category?: { slug?: string } }): boolean => post.category?.slug === PROJECT_CATEGORY;
