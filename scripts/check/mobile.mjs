// 모바일 점검 — 전 페이지(sitemap) × 폭 × 테마: ① 가로 넘침(문서 폭 > 화면 폭) ② 화면 밖으로 실제로 보이게 나간 요소
// + 전체 페이지 캡처. 2026-12-11 모바일 전수 점검에 쓴 도구를 리포로 옮김.
// 사용: node scripts/check/mobile.mjs [기준 주소] [출력 폴더] [폭들] [테마들]
//   예: node scripts/check/mobile.mjs http://localhost:4321 /tmp/nx-mobile 360,390 dark,light
// 캡처는 동작 줄이기(reducedMotion)로 찍는다 — 스크롤해야 나타나는 효과 때문에 전체 캡처가 흐리게 나오는 것 방지.
import { mkdirSync } from 'node:fs';
import { chromium } from 'playwright';

const BASE = (process.argv[2] ?? 'http://localhost:4321').replace(/\/$/, '');
const OUT = process.argv[3] ?? '/tmp/nx-mobile';
const WIDTHS = (process.argv[4] ?? '360,390').split(',').map(Number);
const THEMES = (process.argv[5] ?? 'dark').split(',');
mkdirSync(OUT, { recursive: true });

// 점검할 페이지 = sitemap 전부 + 404
const xml = await (await fetch(`${BASE}/sitemap-0.xml`)).text();
const paths = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
paths.push('/no-such-page');

const b = await chromium.launch({ channel: 'chrome' });
let problems = 0;
for (const theme of THEMES) {
  for (const w of WIDTHS) {
    for (const path of paths) {
      const p = await b.newPage({ viewport: { width: w, height: 800 }, colorScheme: theme, reducedMotion: 'reduce', isMobile: true, hasTouch: true });
      await p.goto(BASE + path);
      await p.waitForTimeout(700);
      const r = await p.evaluate(() => {
        const vw = document.documentElement.clientWidth;
        // 잘라내는(overflow hidden/clip) 조상 상자와의 교집합 = 실제로 보이는 범위
        const visible = (el) => {
          const q = el.getBoundingClientRect();
          let L = q.left, R = q.right;
          for (let a = el.parentElement; a; a = a.parentElement) {
            const cs = getComputedStyle(a);
            if (/(hidden|clip)/.test(cs.overflowX + cs.overflow)) { const c = a.getBoundingClientRect(); L = Math.max(L, c.left); R = Math.min(R, c.right); }
          }
          return [L, R];
        };
        const offs = [];
        for (const el of document.body.querySelectorAll('*')) {
          const cs = getComputedStyle(el);
          if (cs.display === 'none' || cs.visibility === 'hidden' || +cs.opacity === 0) continue;
          const q = el.getBoundingClientRect();
          if (!q.width || !q.height) continue;
          const [L, R] = visible(el);
          if (R - L > 0 && (R > vw + 1 || L < -1)) offs.push(`${el.tagName.toLowerCase()}.${String(el.className?.baseVal ?? el.className).split(/\s+/)[0]} ${Math.round(L)}~${Math.round(R)}`);
        }
        return { vw, docW: document.documentElement.scrollWidth, offs: offs.slice(0, 5), n: offs.length };
      });
      const bad = r.docW > r.vw || r.n > 0;
      if (bad) problems++;
      console.log(`${theme} ${w} ${path} ${bad ? '❌' : 'OK'} 문서폭 ${r.docW}/${r.vw}${r.n ? ` · 화면 밖 ${r.n}: ${r.offs.join(' | ')}` : ''}`);
      const name = path.replace(/\//g, '_').replace(/^_$/, 'home') || 'home';
      await p.screenshot({ path: `${OUT}/${theme}-${w}${name}.png`, fullPage: true });
      await p.close();
    }
  }
}
await b.close();
console.log(`\n문제 ${problems}건 · 캡처 = ${OUT}`);
process.exit(problems ? 1 : 0);
