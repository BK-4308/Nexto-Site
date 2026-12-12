import type { PaginateFunction } from 'astro';
import { getCollection, render } from 'astro:content';
import type { CollectionEntry } from 'astro:content';
import type { Post, Taxonomy } from '~/types';
import { APP_BLOG } from 'astrowind:config';
import { cleanSlug, trimSlash, BLOG_BASE, POST_PERMALINK_PATTERN, CATEGORY_BASE, TAG_BASE } from './permalinks';
import { LOCALES, DEFAULT_LOCALE, localizePath, useUi, type Locale } from '~/i18n';
import { NEWS_PAGE_SIZE, isProjectPost } from '~/data/newsCategories';

/**
 * 글 id('en/project-…' 또는 'project-…') → [언어, 언어 없는 이름].
 * 첫 마디가 언어 접두어(config.ts LOCALES prefix)면 그 언어, 아니면 기본 언어 — 2026-12-11 영어판.
 */
const splitPostId = (id: string): [Locale, string] => {
  const [first, ...rest] = id.split('/');
  const hit = LOCALES.find((l) => l.prefix && l.prefix === first);
  return hit && rest.length ? [hit.code, rest.join('/')] : [DEFAULT_LOCALE, id];
};

const generatePermalink = async ({
  id,
  slug,
  publishDate,
  category,
}: {
  id: string;
  slug: string;
  publishDate: Date;
  category: string | undefined;
}) => {
  const year = String(publishDate.getFullYear()).padStart(4, '0');
  const month = String(publishDate.getMonth() + 1).padStart(2, '0');
  const day = String(publishDate.getDate()).padStart(2, '0');
  const hour = String(publishDate.getHours()).padStart(2, '0');
  const minute = String(publishDate.getMinutes()).padStart(2, '0');
  const second = String(publishDate.getSeconds()).padStart(2, '0');

  const permalink = POST_PERMALINK_PATTERN.replace('%slug%', slug)
    .replace('%id%', id)
    .replace('%category%', category || '')
    .replace('%year%', year)
    .replace('%month%', month)
    .replace('%day%', day)
    .replace('%hour%', hour)
    .replace('%minute%', minute)
    .replace('%second%', second);

  return permalink
    .split('/')
    .map((el) => trimSlash(el))
    .filter((el) => !!el)
    .join('/');
};

const getNormalizedPost = async (post: CollectionEntry<'post'>): Promise<Post> => {
  const { id, data } = post;
  const { Content, remarkPluginFrontmatter } = await render(post);

  const {
    publishDate: rawPublishDate = new Date(),
    updateDate: rawUpdateDate,
    title,
    excerpt,
    image,
    tags: rawTags = [],
    category: rawCategory,
    author,
    period,
    cover,
    draft = false,
    metadata = {},
  } = data;

  const slug = cleanSlug(id); // 'en/project-…' 처럼 언어 폴더가 주소 접두어가 된다(/en/project-…)
  const [locale, baseName] = splitPostId(id);
  const publishDate = new Date(rawPublishDate);
  const updateDate = rawUpdateDate ? new Date(rawUpdateDate) : undefined;

  // 분류 = 언어 공통 키(notice · insight · project) → 보이는 이름은 그 언어 화면 문구 사전(ui blog.categories)
  const categoryNames = useUi(locale).blog.categories as Record<string, string>;
  const category = rawCategory
    ? {
        slug: cleanSlug(rawCategory),
        title: categoryNames[rawCategory] ?? rawCategory,
      }
    : undefined;

  const tags = rawTags.map((tag: string) => ({
    slug: cleanSlug(tag),
    title: tag,
  }));

  return {
    id: id,
    slug: slug,
    permalink: await generatePermalink({ id, slug, publishDate, category: category?.slug }),

    publishDate: publishDate,
    updateDate: updateDate,

    title: title,
    excerpt: excerpt,
    image: image,

    category: category,
    tags: tags,
    author: author,
    period: period,
    cover: cover,
    locale,
    baseSlug: cleanSlug(baseName),

    draft: draft,

    metadata,

    Content: Content,
    // or 'content' in case you consume from API

    readingTime: remarkPluginFrontmatter?.readingTime,
  };
};

/** 예약 글(게시일이 미래)도 보여 줄지 — 로컬 미리 보기용 환경 변수(운영 빌드에서는 쓰지 않음) */
const SHOW_SCHEDULED = process.env.SHOW_SCHEDULED === '1';
/** 초안까지 보여 줄지 — 로컬 검토용(SHOW_DRAFTS=1 SHOW_SCHEDULED=1 npm run dev = 모든 글). 🔴 운영 배포에 쓰지 말 것 */
const SHOW_DRAFTS = process.env.SHOW_DRAFTS === '1';

const load = async function (): Promise<Array<Post>> {
  const posts = await getCollection('post');
  const normalizedPosts = posts.map(async (post) => await getNormalizedPost(post));

  // 예약 게시(2026-12-12): publishDate 가 빌드 시각보다 미래인 글은 아직 내보내지 않는다.
  // GitHub Actions 가 매일 09:00(KST) 그날 게시일인 글이 있으면 다시 빌드·배포 → 그날 사이트에 나타난다(.github/workflows/deploy.yml).
  // 로컬에서 예약 글까지 미리 보려면 SHOW_SCHEDULED=1 npm run dev (초안까지 = SHOW_DRAFTS=1 도)
  const now = Date.now();
  const results = (await Promise.all(normalizedPosts))
    .sort((a, b) => b.publishDate.valueOf() - a.publishDate.valueOf())
    .filter((post) => SHOW_DRAFTS || !post.draft)
    .filter((post) => SHOW_SCHEDULED || post.publishDate.valueOf() <= now);

  return results;
};

let _posts: Array<Post>;

/** */
export const isBlogEnabled = APP_BLOG.isEnabled;
export const isRelatedPostsEnabled = APP_BLOG.isRelatedPostsEnabled;
export const isBlogListRouteEnabled = APP_BLOG.list.isEnabled;
export const isBlogPostRouteEnabled = APP_BLOG.post.isEnabled;
export const isBlogCategoryRouteEnabled = APP_BLOG.category.isEnabled;
export const isBlogTagRouteEnabled = APP_BLOG.tag.isEnabled;

export const blogListRobots = APP_BLOG.list.robots;
export const blogPostRobots = APP_BLOG.post.robots;
export const blogCategoryRobots = APP_BLOG.category.robots;
export const blogTagRobots = APP_BLOG.tag.robots;

export const blogPostsPerPage = APP_BLOG?.postsPerPage;

/** */
export const fetchPosts = async (): Promise<Array<Post>> => {
  if (!_posts) {
    _posts = await load();
  }

  return _posts;
};

/** 그 언어의 글만(목록 · RSS · 관련 글) */
export const fetchPostsByLocale = async (locale: Locale): Promise<Array<Post>> =>
  (await fetchPosts()).filter((p) => p.locale === locale);

/**
 * 글 하나의 언어별 주소 + 실제 번역이 있는 언어.
 * - alternates : 언어 전환 스위치용 — 같은 baseSlug 글이 있으면 그 글, 없으면 그 언어 소식 목록(막다른 길 방지)
 * - available  : 그 글의 번역이 실제로 있는 언어 — 검색엔진 표시(hreflang · og:locale:alternate)는 이 언어만.
 *   (번역이 없는 언어에 "소식 목록"을 hreflang 으로 걸면 검색엔진에 잘못된 대응 관계를 알리게 된다 — 2026-12-11 ja 가상 추가 시험에서 발견)
 */
export const getPostAlternates = async (
  post: Post
): Promise<{ alternates: Record<Locale, string>; available: Locale[] }> => {
  const posts = await fetchPosts();
  const available: Locale[] = [];
  const alternates = Object.fromEntries(
    LOCALES.map((l) => {
      const twin = posts.find((p) => p.locale === l.code && p.baseSlug === post.baseSlug);
      if (twin) available.push(l.code);
      // 번역 없을 때 = 그 언어 목록(구축 사례 글이면 /projects · 그 밖은 소식 — 2026-12-12 분리)
      return [l.code, twin ? `/${twin.permalink}` : localizePath(isProjectPost(post) ? '/projects' : `/${BLOG_BASE}`, l.code)];
    })
  ) as Record<Locale, string>;
  return { alternates, available };
};

/** */
export const findPostsBySlugs = async (slugs: Array<string>): Promise<Array<Post>> => {
  if (!Array.isArray(slugs)) return [];

  const posts = await fetchPosts();

  return slugs.reduce(function (r: Array<Post>, slug: string) {
    posts.some(function (post: Post) {
      return slug === post.slug && r.push(post);
    });
    return r;
  }, []);
};

/** */
export const findPostsByIds = async (ids: Array<string>): Promise<Array<Post>> => {
  if (!Array.isArray(ids)) return [];

  const posts = await fetchPosts();

  return ids.reduce(function (r: Array<Post>, id: string) {
    posts.some(function (post: Post) {
      return id === post.id && r.push(post);
    });
    return r;
  }, []);
};

/** */
export const findLatestPosts = async ({ count, locale = DEFAULT_LOCALE }: { count?: number; locale?: Locale }): Promise<Array<Post>> => {
  const _count = count || 4;
  const posts = await fetchPostsByLocale(locale);

  return posts ? posts.slice(0, _count) : [];
};

/** */
export const getStaticPathsBlogList = async ({ paginate }: { paginate: PaginateFunction }) => {
  if (!isBlogEnabled || !isBlogListRouteEnabled) return [];
  // 언어마다 목록 한 벌 — /blog(기본 언어) · /en/blog …(그 언어 글만)
  // 2026-12-12 구축 사례(project)는 /projects 로 분리 → 소식 목록에서 뺀다 · 분류 탭이 화면에서 거르므로 쪽 크기 넉넉히
  const all = (await fetchPosts()).filter((p) => !isProjectPost(p));
  return LOCALES.flatMap((l) =>
    paginate(
      all.filter((p) => p.locale === l.code),
      {
        params: { blog: trimSlash(localizePath(`/${BLOG_BASE}`, l.code)) || undefined },
        pageSize: NEWS_PAGE_SIZE,
      }
    )
  );
};

/** */
export const getStaticPathsBlogPost = async () => {
  if (!isBlogEnabled || !isBlogPostRouteEnabled) return [];
  return (await fetchPosts()).flatMap((post) => ({
    params: {
      blog: post.permalink,
    },
    props: { post },
  }));
};

/** */
export const getStaticPathsBlogCategory = async ({ paginate }: { paginate: PaginateFunction }) => {
  if (!isBlogEnabled || !isBlogCategoryRouteEnabled) return [];

  const posts = await fetchPosts();
  const categories: Record<string, Taxonomy> = {};
  posts.map((post) => {
    if (post.category?.slug) {
      categories[post.category.slug] = post.category;
    }
  });

  return Array.from(Object.keys(categories)).flatMap((categorySlug) =>
    paginate(
      posts.filter((post) => post.category?.slug && categorySlug === post.category?.slug),
      {
        params: { category: categorySlug, blog: CATEGORY_BASE || undefined },
        pageSize: blogPostsPerPage,
        props: { category: categories[categorySlug] },
      }
    )
  );
};

/** */
export const getStaticPathsBlogTag = async ({ paginate }: { paginate: PaginateFunction }) => {
  if (!isBlogEnabled || !isBlogTagRouteEnabled) return [];

  const posts = await fetchPosts();
  const tags: Record<string, Taxonomy> = {};
  posts.map((post) => {
    if (Array.isArray(post.tags)) {
      post.tags.map((tag) => {
        tags[tag.slug] = tag;
      });
    }
  });

  return Array.from(Object.keys(tags)).flatMap((tagSlug) =>
    paginate(
      posts.filter((post) => Array.isArray(post.tags) && post.tags.find((elem) => elem.slug === tagSlug)),
      {
        params: { tag: tagSlug, blog: TAG_BASE || undefined },
        pageSize: blogPostsPerPage,
        props: { tag: tags[tagSlug] },
      }
    )
  );
};

/** */
export async function getRelatedPosts(originalPost: Post, maxResults: number = 4): Promise<Post[]> {
  const allPosts = await fetchPostsByLocale(originalPost.locale); // 같은 언어 글끼리만
  const originalTagsSet = new Set(originalPost.tags ? originalPost.tags.map((tag) => tag.slug) : []);

  const postsWithScores = allPosts.reduce((acc: { post: Post; score: number }[], iteratedPost: Post) => {
    if (iteratedPost.slug === originalPost.slug) return acc;

    let score = 0;
    if (iteratedPost.category && originalPost.category && iteratedPost.category.slug === originalPost.category.slug) {
      score += 5;
    }

    if (iteratedPost.tags) {
      iteratedPost.tags.forEach((tag) => {
        if (originalTagsSet.has(tag.slug)) {
          score += 1;
        }
      });
    }

    acc.push({ post: iteratedPost, score });
    return acc;
  }, []);

  postsWithScores.sort((a, b) => b.score - a.score);

  const selectedPosts: Post[] = [];
  let i = 0;
  while (selectedPosts.length < maxResults && i < postsWithScores.length) {
    selectedPosts.push(postsWithScores[i].post);
    i++;
  }

  return selectedPosts;
}
