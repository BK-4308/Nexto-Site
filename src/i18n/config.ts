/**
 * 사이트 언어 목록 — 🔴 언어를 관리하는 유일한 곳(2026-12-11 사용자 "영어 추가 · 언어 관리는 한쪽에서").
 * -------------------------------------------------------------
 * 이 파일은 astro.config.ts(사이트맵 hreflang)에서도 읽으므로 `astro:` 가상 모듈을 import 하지 않는다(순수 TS).
 *
 * ▶ 새 언어 추가 절차(예: 일본어 ja)
 *   1. 아래 LOCALES 에 한 줄 추가 → `Locale` 타입에 'ja' 가 들어간다.
 *   2. `src/i18n/ui/ja.ts` 를 만들고(ui/en.ts 복사 후 번역) `src/i18n/ui/index.ts` 의 UI 에 등록.
 *   3. `npx astro check` → 데이터(`src/data/*.ts`)의 `{ ko, en }` 칸 중 ja 가 빠진 곳이 전부 오류로 나온다 → 채운다.
 *   4. 소식 글 = `src/data/post/ja/<같은 파일명>.md`(없으면 그 언어 목록에서 빠지고, 언어 전환은 그 언어 소식 목록으로).
 *   5. 페이지 파일은 손대지 않는다 — `src/pages/[...lang]/` 가 LOCALES 수만큼 자동으로 만든다.
 *
 * 주소 규칙: 기본 언어(ko)는 접두어 없음(/about), 그 밖의 언어는 /<prefix>/about.
 * (2026-12-11 사용자 결정 — 이미 검색엔진에 등록된 한국어 주소를 바꾸지 않기 위해)
 */

/** 언어 한 개의 설정 */
export interface LocaleConfig {
  /** 내부 코드(데이터 `{ ko, en }` 의 키 · 주소 접두어 기본값) */
  code: string;
  /** 언어 선택 메뉴에 보일 이름(그 언어로 적는다 — 읽지 못하는 사람도 자기 언어를 찾게) */
  label: string;
  /** 좁은 자리용 짧은 이름(헤더 버튼) */
  short: string;
  /** <html lang> · hreflang 값(BCP 47) */
  htmlLang: string;
  /** Open Graph og:locale 값 */
  ogLocale: string;
  /** 주소 접두어 — 기본 언어는 '' (접두어 없음) */
  prefix: string;
}

/**
 * 사용 언어 — 순서 = 언어 선택 메뉴 순서. 첫 번째가 기본 언어(접두어 없음).
 * `as const` 로 두어 code 값이 그대로 Locale 타입이 된다.
 */
export const LOCALES = [
  { code: 'ko', label: '한국어', short: 'KO', htmlLang: 'ko', ogLocale: 'ko_KR', prefix: '' },
  { code: 'en', label: 'English', short: 'EN', htmlLang: 'en', ogLocale: 'en_US', prefix: 'en' },
] as const satisfies readonly LocaleConfig[];

/** 언어 코드 타입('ko' | 'en' …) — LOCALES 에서 자동으로 만들어진다 */
export type Locale = (typeof LOCALES)[number]['code'];

/** 기본 언어(주소 접두어 없음 · 검색엔진 x-default) */
export const DEFAULT_LOCALE: Locale = LOCALES[0].code;

/** 언어 코드 목록 */
export const LOCALE_CODES = LOCALES.map((l) => l.code) as Locale[];

/** 코드 → 설정 */
export const localeConfig = (locale: Locale): LocaleConfig => LOCALES.find((l) => l.code === locale) ?? LOCALES[0];

/** 접두어 → 언어(접두어가 없거나 모르는 값이면 기본 언어) */
export const localeFromPrefix = (prefix: string | undefined): Locale =>
  (LOCALES.find((l) => l.prefix && l.prefix === prefix)?.code as Locale | undefined) ?? DEFAULT_LOCALE;
