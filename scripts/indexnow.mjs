// IndexNow 알림 — 바뀐 페이지 주소를 검색엔진(네이버 · Bing 등 IndexNow 참여 엔진)에 바로 알린다.
// 2026-12-12 사용자 "외부 검색에 잘 노출되게" — 배포(scripts/deploy.sh) 끝에 자동 실행.
//
// 동작:
//   1. dist/sitemap-0.xml 의 주소마다 dist 의 HTML 내용 해시를 구한다.
//   2. 지난번 보낸 해시(.cache/indexnow-state.json — 로컬 · 커밋 안 함)와 비교해 바뀐/새 주소만 고른다(처음 = 전부).
//   3. IndexNow 공용 엔드포인트 + 네이버 서치어드바이저 엔드포인트로 보낸다. 성공한 경우에만 상태 저장.
// 사용: node scripts/indexnow.mjs [--all] [--dry-run]
//   --all     = 바뀐 것과 상관없이 전 페이지 · --dry-run = 고른 주소만 보여 주고 보내지 않음
// 키 파일: public/<INDEXNOW_KEY>.txt (내용 = 키) — 검색엔진이 사이트 소유를 확인하는 공개 파일(비밀 아님).
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

/** IndexNow 키 — public/<키>.txt 와 같아야 한다(바꾸면 그 파일 이름·내용도 함께) */
const INDEXNOW_KEY = '003c05c753462c26c59d5e3761057029';
/** 사이트 주소(seo.ts SITE_URL 과 같게) */
const SITE_URL = 'https://nexto.co.kr';
/** 보낼 곳 — 공용(api.indexnow.org → Bing · Yandex · Seznam 등에 공유) + 네이버 */
const ENDPOINTS = ['https://api.indexnow.org/indexnow', 'https://searchadvisor.naver.com/indexnow'];
const DIST = 'dist';
const STATE = '.cache/indexnow-state.json';

const args = new Set(process.argv.slice(2));
const ALL = args.has('--all');
const DRY = args.has('--dry-run');

// 1) 사이트맵 주소 → dist HTML 해시
const sitemap = readFileSync(join(DIST, 'sitemap-0.xml'), 'utf8');
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
const hashOf = (url) => {
  const path = new URL(url).pathname.replace(/\/$/, '');
  const file = join(DIST, path, 'index.html');
  return existsSync(file) ? createHash('sha256').update(readFileSync(file)).digest('hex').slice(0, 16) : null;
};
const now = Object.fromEntries(urls.map((u) => [u, hashOf(u)]).filter(([, h]) => h));

// 2) 바뀐 주소 고르기
const before = existsSync(STATE) ? JSON.parse(readFileSync(STATE, 'utf8')) : {};
const changed = Object.keys(now).filter((u) => ALL || before[u] !== now[u]);
console.log(`IndexNow: 사이트맵 ${urls.length}개 중 알릴 주소 ${changed.length}개${ALL ? '(--all)' : ''}`);
changed.slice(0, 8).forEach((u) => console.log('   ', u));
if (changed.length > 8) console.log(`    … 외 ${changed.length - 8}개`);
if (!changed.length || DRY) process.exit(0);

// 3) 보내기(엔드포인트마다) — 200/202 = 접수
const body = JSON.stringify({ host: new URL(SITE_URL).host, key: INDEXNOW_KEY, keyLocation: `${SITE_URL}/${INDEXNOW_KEY}.txt`, urlList: changed });
let ok = 0;
for (const ep of ENDPOINTS) {
  try {
    const r = await fetch(ep, { method: 'POST', headers: { 'Content-Type': 'application/json; charset=utf-8' }, body });
    console.log(`  ${ep} → ${r.status}${r.status === 200 || r.status === 202 ? ' 접수' : ` ${(await r.text()).slice(0, 120)}`}`);
    if (r.status === 200 || r.status === 202) ok++;
  } catch (e) {
    console.log(`  ${ep} → 실패 ${e.message}`);
  }
}
// 한 곳이라도 접수되면 상태 저장(다음엔 바뀐 것만)
if (ok) {
  mkdirSync('.cache', { recursive: true });
  writeFileSync(STATE, JSON.stringify(now, null, 1));
}
process.exit(0); // 알림 실패가 배포를 실패로 만들지 않게
