import { I18N } from 'astrowind:config';
import { useUi, DEFAULT_LOCALE, type Locale } from '~/i18n';

export const formatter: Intl.DateTimeFormat = new Intl.DateTimeFormat(I18N?.language, {
  year: 'numeric',
  month: 'short',
  day: 'numeric',
  timeZone: 'UTC',
});

export const getFormattedDate = (date: Date): string => (date ? formatter.format(date) : '');

/**
 * 소식 글의 날짜 자리에 보일 문구 — 2026-12-11 사용자 "날짜는 빼고 연도만 표시".
 * @param post.period       직접 지정한 기간 문구(예 '2017~2018년') — 있으면 그대로
 * @param post.publishDate  없으면 이 날짜의 연도(UTC 기준) + 그 언어의 연도 접미사(ui blog.yearSuffix — 한국어 '년' · 영어 없음)
 * @param post.locale       글 언어(없으면 기본 언어)
 */
export const getPostPeriodLabel = (post: { period?: string; publishDate?: Date; locale?: Locale }): string =>
  post.period ??
  (post.publishDate ? `${post.publishDate.getUTCFullYear()}${useUi(post.locale ?? DEFAULT_LOCALE).blog.yearSuffix}` : '');

export const trim = (str = '', ch?: string) => {
  let start = 0,
    end = str.length || 0;
  while (start < end && str[start] === ch) ++start;
  while (end > start && str[end - 1] === ch) --end;
  return start > 0 || end < str.length ? str.substring(start, end) : str;
};

// Function to format a number in thousands (K) or millions (M) format depending on its value
export const toUiAmount = (amount: number) => {
  if (!amount) return 0;

  let value: string;

  if (amount >= 1000000000) {
    const formattedNumber = (amount / 1000000000).toFixed(1);
    if (Number(formattedNumber) === parseInt(formattedNumber)) {
      value = parseInt(formattedNumber) + 'B';
    } else {
      value = formattedNumber + 'B';
    }
  } else if (amount >= 1000000) {
    const formattedNumber = (amount / 1000000).toFixed(1);
    if (Number(formattedNumber) === parseInt(formattedNumber)) {
      value = parseInt(formattedNumber) + 'M';
    } else {
      value = formattedNumber + 'M';
    }
  } else if (amount >= 1000) {
    const formattedNumber = (amount / 1000).toFixed(1);
    if (Number(formattedNumber) === parseInt(formattedNumber)) {
      value = parseInt(formattedNumber) + 'K';
    } else {
      value = formattedNumber + 'K';
    }
  } else {
    value = Number(amount).toFixed(0);
  }

  return value;
};
