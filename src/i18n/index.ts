/**
 * 다국어 도구 — 페이지·컴포넌트·데이터가 언어를 다룰 때 이 파일의 함수만 쓴다.
 * -------------------------------------------------------------
 *  - 언어 목록·주소 규칙 = ./config.ts(유일한 설정 위치)
 *  - 화면 문구(메뉴·버튼·안내) = ./ui/<언어>.ts  → `useUi(locale)`
 *  - 데이터 글자 칸 = `Localized<T>`({ ko: …, en: … }) → `localize(data, locale)` 로 한 번에 풀기
 *
 * 현재 언어는 "주소"로 정한다(`getLocale(Astro.url)`) — 페이지가 props 로 넘겨주지 않아도
 * 어느 컴포넌트에서나 같은 답을 얻는다(헤더·푸터·그림 컴포넌트 등).
 */
import { LOCALES, DEFAULT_LOCALE, LOCALE_CODES, localeConfig, localeFromPrefix, type Locale } from './config';

export { LOCALES, DEFAULT_LOCALE, LOCALE_CODES, localeConfig, type Locale };
import { useUi as useUiFor } from './ui';
export { useUi, type UiDict } from './ui';

// ─────────────────────────────────────────────────────────────
// 주소 ↔ 언어
// ─────────────────────────────────────────────────────────────

/** 주소 첫 마디(접두어) 목록 — 기본 언어 제외 */
const PREFIXES = LOCALES.map((l) => l.prefix).filter(Boolean) as string[];

/** 경로를 마디로 나눈다('/en/about' → ['en','about']) */
const segments = (path: string): string[] => path.split(/[?#]/)[0].split('/').filter(Boolean);

/** 주소(URL 또는 경로)에서 현재 언어를 알아낸다 — '/en/…' → 'en', 그 밖 → 기본 언어 */
export const getLocale = (url: URL | string): Locale => {
  const path = typeof url === 'string' ? url : url.pathname;
  const first = segments(path)[0];
  return PREFIXES.includes(first) ? localeFromPrefix(first) : DEFAULT_LOCALE;
};

/** 경로에서 언어 접두어를 뗀다('/en/about' → '/about', '/en' → '/') */
export const stripLocale = (path: string): string => {
  const segs = segments(path);
  if (segs.length && PREFIXES.includes(segs[0])) segs.shift();
  return '/' + segs.join('/');
};

/**
 * 언어 없는 경로 → 그 언어의 경로.
 *   localizePath('/about', 'en') → '/en/about' · localizePath('/', 'en') → '/en' · localizePath('/about', 'ko') → '/about'
 * 외부 주소·mailto·tel·#앵커는 그대로 돌려준다. 이미 접두어가 붙어 있으면 바꿔 단다.
 */
export const localizePath = (path: string, locale: Locale): string => {
  if (/^([a-z]+:|#|\/\/)/i.test(path)) return path;
  const [pure, rest = ''] = (() => {
    const i = path.search(/[?#]/);
    return i < 0 ? [path, ''] : [path.slice(0, i), path.slice(i)];
  })();
  const base = stripLocale(pure);
  const { prefix } = localeConfig(locale);
  if (!prefix) return base + rest;
  return (base === '/' ? `/${prefix}` : `/${prefix}${base}`) + rest;
};

/** 같은 페이지의 언어별 주소(언어 전환 · hreflang) */
export interface Alternate {
  locale: Locale;
  href: string;
}

/**
 * 지금 페이지의 언어별 주소 — 기본은 접두어만 바꾼 주소.
 * 언어마다 존재 여부가 다른 페이지(소식 글)는 `override` 로 언어별 주소를 직접 준다(없는 언어는 그 언어 소식 목록 등).
 */
export const getAlternates = (url: URL | string, override?: Partial<Record<Locale, string>>): Alternate[] => {
  const path = typeof url === 'string' ? url : url.pathname;
  return LOCALE_CODES.map((locale) => ({ locale, href: override?.[locale] ?? localizePath(path, locale) }));
};

/**
 * `src/pages/[...lang]/` 페이지의 getStaticPaths 용 — 언어마다 한 벌씩.
 *   기본 언어 → { lang: undefined }(접두어 없음) · 그 밖 → { lang: 'en' }
 */
export const localeStaticPaths = () =>
  LOCALES.map((l) => ({ params: { lang: l.prefix || undefined }, props: { locale: l.code as Locale } }));

// ─────────────────────────────────────────────────────────────
// 데이터 글자 칸
// ─────────────────────────────────────────────────────────────

/**
 * 언어별 값 한 칸 — 모든 언어 키가 필수(언어를 추가하면 빠진 칸이 타입 오류로 드러난다).
 *   title: { ko: '회사소개', en: 'About' }
 */
export type Localized<T = string> = { [K in Locale]: T };

/** `Localized<T>` 를 품은 자료형에서 언어 칸을 풀어 낸 자료형(튜플·배열·중첩 객체 모양은 그대로) */
export type Resolved<T> =
  T extends Localized<infer U>
    ? Resolved<U>
    : T extends (...args: never[]) => unknown
      ? T
      : T extends object
        ? { [K in keyof T]: Resolved<T[K]> }
        : T;

/** 값이 언어 칸인지(키가 정확히 언어 코드 전부) */
const isLocalized = (v: unknown): v is Localized<unknown> => {
  if (!v || typeof v !== 'object' || Array.isArray(v)) return false;
  const keys = Object.keys(v);
  return keys.length === LOCALE_CODES.length && LOCALE_CODES.every((c) => c in v);
};

/**
 * 데이터 전체에서 언어 칸을 골라 낸다(깊이 상관없이) — 컴포넌트는 결과를 예전처럼 문자열로 쓰면 된다.
 *   const services = localize(serviceDetails, locale)  // services[0].title === 'MES'(en) …
 */
export function localize<T>(data: T, locale: Locale): Resolved<T> {
  if (isLocalized(data)) return localize((data as Localized<unknown>)[locale], locale) as Resolved<T>;
  if (Array.isArray(data)) return data.map((v) => localize(v, locale)) as Resolved<T>;
  if (data && typeof data === 'object' && Object.getPrototypeOf(data) === Object.prototype) {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(data)) out[k] = localize(v, locale);
    return out as Resolved<T>;
  }
  return data as Resolved<T>;
}

/** 언어 칸 하나만 꺼낼 때(짧게) */
export const tr = <T>(value: Localized<T>, locale: Locale): T => value[locale];

// ─────────────────────────────────────────────────────────────
// 컴포넌트용 한 줄 도구
// ─────────────────────────────────────────────────────────────

/**
 * 컴포넌트·페이지 맨 위에서 한 번 — 현재 언어 · 화면 문구 · 링크 변환을 한꺼번에.
 *   const { locale, t, link } = useI18n(Astro.url);
 *   <a href={link('/contact')}>{t.common.contact}</a>
 */
export const useI18n = (url: URL | string) => {
  const locale = getLocale(url);
  return {
    locale,
    t: useUiFor(locale),
    /** 언어 없는 내부 경로 → 현재 언어 경로 */
    link: (path: string) => localizePath(path, locale),
  };
};
