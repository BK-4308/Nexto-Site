// 사이트 안 링크 전부 따라가며 깨진 링크(200 아님) 찾기 — 2026-12-11 (분류 링크 /category 404 를 이걸로 찾음)
// 사용: node scripts/check/links.mjs [기준 주소]   (기본 http://localhost:4321 · 운영 점검은 https://nexto.co.kr)
const BASE = (process.argv[2] ?? 'http://localhost:4321').replace(/\/$/, '');
/** 따라가지 않을 링크(외부 · 메일 · 전화 · 내장 data:(파비콘 등) · 정적 파일) */
const SKIP = /^(https?:|mailto:|tel:|javascript:|data:|\/\/)|\.(css|js|svg|png|ico|xml|webmanifest|txt|jpe?g|webp|avif|woff2?|zip)$/i;

const status = new Map(); // 경로 → 상태 코드
const from = new Map(); // 경로 → 처음 발견한 페이지
const queue = ['/'];
while (queue.length) {
  const path = queue.shift();
  if (status.has(path)) continue;
  const res = await fetch(BASE + path, { redirect: 'follow' });
  status.set(path, res.status);
  if (res.status !== 200 || !(res.headers.get('content-type') ?? '').includes('html')) continue;
  const html = await res.text();
  for (const m of html.matchAll(/href="([^"#?]+)/g)) {
    const h = m[1];
    if (SKIP.test(h) || h.startsWith('/_')) continue;
    const p = new URL(h, BASE + path).pathname; // 상대 경로도 절대 경로로
    if (!status.has(p) && !queue.includes(p)) { queue.push(p); from.set(p, path); }
  }
}
const bad = [...status].filter(([, s]) => s !== 200);
console.log(`${BASE} — 검사 ${status.size}개 · 이상 ${bad.length}개`);
for (const [p, s] of bad) console.log(s, decodeURI(p), '← 링크가 있는 페이지:', from.get(p));
process.exit(bad.length ? 1 : 0);
