/**
 * 회사 연혁(회사소개 "넥스투의 발자취") — 따로 적지 않고 기존 데이터에서 만든다(단일 소스).
 * -------------------------------------------------------------
 *  - 법인 설립   = company.ts COMPANY.founded (SHOW_FOUNDED_IN_HISTORY 스위치 — 2026-12-12 끔)
 *  - 구축 사례   = automation.ts automationCases 의 period(예 '2017~2018' → 2017 · '2021 · 2023' → 2021, 2023(2차))
 * 사례를 추가·수정하면 연혁도 자동으로 바뀐다. 실적·고객사를 지어내지 않는다(사실 데이터만).
 * (2026-12-11 사용자 "같은 구역이 여러 페이지에" → 회사소개의 지표 띠(홈과 같음)를 연혁으로 교체)
 */
import { COMPANY, companyText } from './company';
import { localize, useUi, type Locale } from '~/i18n';
import { automationCases } from './automation';

/** 연혁 한 줄 */
export interface HistoryItem {
  /** 연도(4자리) */
  year: number;
  /** 종류 — 설립 / 구축 */
  kind: 'founded' | 'case';
  /** 굵은 글자(고객사 또는 '법인 설립') */
  title: string;
  /** 아래 설명(구축 범위 등) */
  detail: string;
  /** 작은 꼬리표(업종 등 — 없으면 생략) */
  tag?: string;
}

/**
 * 연혁에 "법인 설립" 마디를 넣을지 — 2026-12-12 사용자 "법인 설립 부분은 없애주세요" → false.
 * 다시 보이게 하려면 true 로만 바꾸면 된다(설립 연도 = company.ts COMPANY.founded).
 */
export const SHOW_FOUNDED_IN_HISTORY = false;

/** 연혁에서 구축 범위를 나누는 구분자 — 사례 title 형식 "고객사 — 범위" */
const TITLE_SEP = ' — ';

/**
 * period 문자열에서 "시작 연도" 목록을 뽑는다.
 *   '2017~2018' → [2017]  (기간은 시작 연도 하나)
 *   '2021 · 2023' → [2021, 2023]  (따로 수행한 차수)
 */
const startYears = (period: string): number[] =>
  period.split('·').map((part) => Number(part.trim().match(/\d{4}/)?.[0])).filter((y) => Number.isFinite(y) && y > 0);

/**
 * 연혁 전체(연도 오름차순 · 같은 해는 설립 → 사례 순) — 언어별(2026-12-11 영어판).
 * 사례 글자는 automation.ts 의 { ko, en } 칸, "법인 설립"·"n차" 같은 틀 문구는 화면 문구 사전(sections.history*).
 */
export const getCompanyHistory = (locale: Locale): HistoryItem[] => {
  const t = useUi(locale);
  // 법인 설립 마디(스위치가 켜져 있을 때만)
  const founded: HistoryItem[] = SHOW_FOUNDED_IN_HISTORY
    ? [
        {
          year: Number(COMPANY.founded),
          kind: 'founded',
          title: t.sections.historyFounded,
          detail: t.sections.historyFoundedDetail(companyText(locale).name),
        },
      ]
    : [];
  return [
    ...founded,
    ...localize(automationCases, locale).flatMap((c) => {
      const [client, scope = ''] = c.title.split(TITLE_SEP);
      return startYears(c.period).map((year, i) => ({
        year,
        kind: 'case' as const,
        title: i === 0 ? client : t.sections.historyRound(client, i + 1),
        detail: scope,
        tag: c.sector,
      }));
    }),
  ].sort((a, b) => a.year - b.year || (a.kind === 'founded' ? -1 : b.kind === 'founded' ? 1 : 0));
};

/** 연도별 묶음 — 타임라인의 마디 하나 = 한 해 */
export const getHistoryByYear = (locale: Locale): { year: number; items: HistoryItem[] }[] =>
  getCompanyHistory(locale).reduce(
    (acc, item) => {
      const last = acc.at(-1);
      if (last && last.year === item.year) last.items.push(item);
      else acc.push({ year: item.year, items: [item] });
      return acc;
    },
    [] as { year: number; items: HistoryItem[] }[]
  );
