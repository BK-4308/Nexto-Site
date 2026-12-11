/**
 * RSS — 언어마다 한 벌(/rss.xml · /en/rss.xml) · 그 언어 글만(2026-12-11 영어판).
 * 네이버 서치어드바이저에는 한국어 /rss.xml 이 제출돼 있다(주소 그대로 유지).
 */
import type { APIContext } from 'astro';
import { getRssString } from '@astrojs/rss';

import { SITE, APP_BLOG } from 'astrowind:config';
import { fetchPostsByLocale } from '~/utils/blog';
import { getPermalink } from '~/utils/permalinks';
import { localeStaticPaths, localeConfig, useUi, type Locale } from '~/i18n';

/** 언어마다 한 벌 */
export const getStaticPaths = localeStaticPaths;

export const GET = async ({ props }: APIContext) => {
  if (!APP_BLOG.isEnabled) {
    return new Response(null, {
      status: 404,
      statusText: 'Not found',
    });
  }

  const locale = (props as { locale: Locale }).locale;
  const t = useUi(locale);
  const posts = await fetchPostsByLocale(locale);

  const rss = await getRssString({
    title: t.blog.rssTitle,
    description: t.meta.description,
    site: import.meta.env.SITE,
    customData: `<language>${localeConfig(locale).htmlLang}</language>`,

    items: posts.map((post) => ({
      link: getPermalink(post.permalink, 'post'),
      title: post.title,
      description: post.excerpt,
      pubDate: post.publishDate,
    })),

    trailingSlash: SITE.trailingSlash,
  });

  return new Response(rss, {
    headers: {
      'Content-Type': 'application/xml',
    },
  });
};
