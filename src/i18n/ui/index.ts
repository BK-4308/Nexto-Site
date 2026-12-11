/**
 * 화면 문구 사전 등록 — 언어 코드 → 사전.
 * `Record<Locale, UiDict>` 이므로 config.ts 에 언어를 추가하면 여기서 빠진 사전이 타입 오류로 드러난다.
 * 사전 모양(키)은 한국어 사전(ko.ts)이 기준 — 다른 언어 사전은 같은 키를 모두 채워야 한다.
 */
import type { Locale } from '../config';
import { ko, type UiDict } from './ko';
import { en } from './en';

export type { UiDict };

const UI: Record<Locale, UiDict> = { ko, en };

/** 그 언어의 화면 문구 사전 — `const t = useUi(locale); t.nav.about` */
export const useUi = (locale: Locale): UiDict => UI[locale];
