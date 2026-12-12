// 예약 게시 확인 — "지난 WINDOW_HOURS 시간 안에 게시일이 된 글" 이 있는지 본다.
// 2026-12-12 사용자 "소식 글을 나눠서 올릴 예정" → 글마다 publishDate(게시 예정일)를 정해 두면
// GitHub Actions(.github/workflows/deploy.yml 의 매일 09:00 KST 예약 실행)가 이 스크립트로 확인하고,
// 해당 글이 있을 때만 빌드·배포한다(없으면 배포 생략 — 서버 백업이 매일 쌓이지 않게).
//
// 사용: node scripts/due-posts.mjs        → 있으면 목록 출력 + GITHUB_OUTPUT 에 due=true
// 판단 기준: draft 가 true 가 아니고, publishDate 가 (지금 - WINDOW_HOURS) 초과 ~ 지금 이하.
//   (빌드 쪽 필터 = src/utils/blog.ts 의 "publishDate <= 빌드 시각")
import { appendFileSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

/** 게시 글 폴더(언어 폴더 en/ 포함) */
const POST_DIR = 'src/data/post';
/** 이 시간 안에 게시일이 된 글을 "오늘 올릴 글" 로 본다 — 매일 1회 실행 + 실행 지연 여유 2시간 */
const WINDOW_HOURS = 26;

/** 폴더 아래 .md/.mdx 전부 */
const walk = (dir) =>
  readdirSync(dir).flatMap((n) => {
    const p = join(dir, n);
    return statSync(p).isDirectory() ? walk(p) : /\.mdx?$/.test(n) ? [p] : [];
  });

/** frontmatter 에서 한 줄짜리 값 꺼내기(따옴표 제거) — draft · publishDate 만 보면 되므로 YAML 파서 없이 */
const field = (fm, key) => fm.match(new RegExp(`^${key}:\\s*['"]?([^'"\\n#]+)`, 'm'))?.[1]?.trim();

const now = Date.now();
const from = now - WINDOW_HOURS * 3600 * 1000;
const due = walk(POST_DIR).filter((file) => {
  const fm = readFileSync(file, 'utf8').split(/^---$/m)[1] ?? '';
  if (field(fm, 'draft') === 'true') return false;
  const t = Date.parse(field(fm, 'publishDate') ?? '');
  return !Number.isNaN(t) && t > from && t <= now;
});

console.log(due.length ? `오늘 게시할 글 ${due.length}개:\n  ${due.join('\n  ')}` : '오늘 게시할 글 없음');
if (process.env.GITHUB_OUTPUT) appendFileSync(process.env.GITHUB_OUTPUT, `due=${due.length ? 'true' : 'false'}\n`);
