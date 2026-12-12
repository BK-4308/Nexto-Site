#!/usr/bin/env bash
# =============================================================================
# nexto.co.kr 배포 스크립트 — 빌드 → 점검 → 서버 백업 → 복사 → 남은 옛 파일 정리 → 확인
# -----------------------------------------------------------------------------
# 사용:
#   npm run deploy              # 실제 배포
#   npm run deploy -- --dry-run # 빌드·점검·바뀔 내용만 보여 주고 서버는 안 바꿈
#
# 서빙 구조(설계 06 §0):
#   운영 서버(공용) 의 web-nginx 컨테이너가 ~/docker/web/nginx/html 을 그대로 서빙한다(conf.d/default.conf).
#   → 정적 파일만 바꾸므로 nginx 설정 변경·reload 가 필요 없다. 🔴 공용 서버 — nginx 설정·다른 앱은 건드리지 않는다.
#
# 같은 html 폴더에 우리 사이트가 아닌 파일이 있다(LEGACY — Hafeed zip, the-lesson 등).
#   → 폴더를 통째로 지우거나 --delete 로 맞추지 않는다.
#   → 대신 "우리가 올린 파일 목록(manifest)" 을 서버 백업 폴더에 남겨, 다음 배포 때
#     "지난 목록에는 있고 이번엔 없는 파일" 만 지운다(빌드마다 바뀌는 _astro/ 해시 파일 · 없어진 페이지).
#     목록에 없는 파일은 절대 지우지 않는다.
#
# 필요: ① 로컬 .env 의 PUBLIC_WEB3FORMS_KEY(문의 양식 — 빌드에 들어감) ② 운영 서버 SSH 키(NEXTO_SSH_KEY 로 바꿀 수 있음)
# =============================================================================
set -euo pipefail

# ── 설정(값 바꿀 땐 여기만) ──────────────────────────────────────────────────
SSH_KEY="${NEXTO_SSH_KEY:-$HOME/.ssh/Ubuntu-24.04-key.pem}"   # 운영 서버 키
SSH_HOST="${NEXTO_SSH_HOST:-ubuntu@3.39.220.162}"             # 운영 서버
REMOTE_ROOT='~/docker/web/nginx'                              # html 폴더의 부모(백업 tar 기준)
REMOTE_HTML="$REMOTE_ROOT/html"                               # nginx 가 서빙하는 폴더
REMOTE_BACKUP='~/backups/nexto-site'                          # 백업 · manifest 보관(서빙 폴더 밖 — 외부에 안 보임)
SITE_URL='https://nexto.co.kr'                                # 배포 뒤 확인할 주소
# dist 에서 올리지 않는 것: 템플릿의 안 쓰는 관리 화면 · Cloudflare 전용 설정 · macOS 찌꺼기
EXCLUDES=('./decapcms' './_headers' '.DS_Store')
# 우리 사이트가 아닌 기존 파일(지우거나 덮어쓰면 안 됨 — 배포 뒤 200 확인도 한다)
LEGACY=('Hafeed-2023-12-29.zip' 'Hafeed-2024-12-01.zip' 'Test.zip' 'download2.html' 'download3.html'
        'introduce.html' 'test.html' 'index.nginx-debian.html' 'image' 'the-lesson' '.well-known')
# ─────────────────────────────────────────────────────────────────────────────

DRY_RUN=0
[[ "${1:-}" == "--dry-run" ]] && DRY_RUN=1

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
DIST="$ROOT/dist"
SSH=(ssh -i "$SSH_KEY" -o ConnectTimeout=15 "$SSH_HOST")
TMP="$(mktemp -d)"
trap 'rm -rf "$TMP"' EXIT

step() { printf '\n== %s\n' "$*"; }
die()  { printf '\n!! %s\n' "$*" >&2; exit 1; }

cd "$ROOT"

# ── 1. 사전 점검 ────────────────────────────────────────────────────────────
step "1. 사전 점검"
[[ -f "$SSH_KEY" ]] || die "SSH 키 없음: $SSH_KEY (NEXTO_SSH_KEY 로 지정)"
grep -q '^PUBLIC_WEB3FORMS_KEY=..' .env 2>/dev/null || die ".env 에 PUBLIC_WEB3FORMS_KEY 없음 — 문의 양식이 동작하지 않는다"
if [[ -n "$(git status --porcelain)" ]]; then
  echo "⚠️  커밋 안 된 변경이 있다(그대로 배포되지만 GitHub 와 운영이 어긋난다):"; git status --short | head -10
fi
git fetch -q origin 2>/dev/null || true
if [[ "$(git rev-parse HEAD)" != "$(git rev-parse origin/main 2>/dev/null || echo none)" ]]; then
  echo "⚠️  로컬 HEAD 와 origin/main 이 다르다(push 안 했거나 뒤처짐)"
fi
echo "배포 커밋 = $(git rev-parse --short HEAD) $(git log -1 --format=%s | cut -c1-60)"

# ── 2. 빌드 + 결과 점검 ─────────────────────────────────────────────────────
step "2. 빌드"
# 타입 검사 먼저(2026-12-11) — 빌드는 타입 오류가 있어도 통과한다. 특히 언어를 추가하고
# 데이터의 { ko, en, … } 칸을 덜 채운 채 배포하면 화면에 [object Object] 가 찍히므로 여기서 막는다.
npx astro check >"$TMP/check.log" 2>&1 || { grep -E "error|Result|errors" "$TMP/check.log" | tail -30; die "타입 검사 실패(번역 칸 누락 등) — npx astro check"; }
echo "타입 검사 통과"
npm run build >"$TMP/build.log" 2>&1 || { tail -30 "$TMP/build.log"; die "빌드 실패"; }
tail -2 "$TMP/build.log"
grep -q 'name="access_key"[^>]*value="[0-9a-f-]\{20,\}' "$DIST/contact/index.html" \
  || grep -q 'value="[0-9a-f-]\{20,\}"[^>]*name="access_key"' "$DIST/contact/index.html" \
  || die "문의 양식에 access_key 가 안 들어감(.env 확인)"
echo "문의 양식 키 = 들어감"
# 받는 곳별 키(2026-12-12) — 없으면 기존 키(admin@)로 받는다(배포는 진행 · 알림만)
for k in PUBLIC_WEB3FORMS_KEY_SALES PUBLIC_WEB3FORMS_KEY_INFO; do
  grep -q "^$k=.." .env 2>/dev/null && echo "  $k = 있음" || echo "  ⚠️  $k 없음 → 그 유형 문의는 기존 키(PUBLIC_WEB3FORMS_KEY)로 받음"
done

# 올릴 파일 목록(manifest) — 상대 경로, EXCLUDES 빼고
TAR_EX=(); for e in "${EXCLUDES[@]}"; do TAR_EX+=(--exclude="$e"); done
(cd "$DIST" && find . -type f ! -name '.DS_Store' ! -path './decapcms/*' ! -name '_headers' | sed 's#^\./##' | sort) >"$TMP/manifest.new"
echo "올릴 파일 $(wc -l <"$TMP/manifest.new" | tr -d ' ')개"

# LEGACY 와 이름이 겹치면 안 된다(덮어쓰기 방지)
for n in "${LEGACY[@]}"; do
  grep -q -e "^$n\$" -e "^$n/" "$TMP/manifest.new" && die "빌드 결과가 기존 파일과 겹침: $n"
done

# ── 3. 서버 상태 + 지울 옛 파일 계산 ────────────────────────────────────────
step "3. 서버 상태"
"${SSH[@]}" "test -d $REMOTE_HTML" </dev/null || die "서버 폴더 없음: $REMOTE_HTML"
"${SSH[@]}" "cat $REMOTE_BACKUP/manifest.txt 2>/dev/null || true" </dev/null >"$TMP/manifest.old"
if [[ -s "$TMP/manifest.old" ]]; then
  comm -23 "$TMP/manifest.old" "$TMP/manifest.new" >"$TMP/stale"
  # 안전장치: LEGACY 는 지울 목록에서 무조건 뺀다
  for n in "${LEGACY[@]}"; do grep -v -e "^$n\$" -e "^$n/" "$TMP/stale" >"$TMP/stale.f" || true; mv "$TMP/stale.f" "$TMP/stale"; done
  echo "지난 배포 목록 $(wc -l <"$TMP/manifest.old" | tr -d ' ')개 · 이번에 지울 옛 파일 $(wc -l <"$TMP/stale" | tr -d ' ')개"
  head -5 "$TMP/stale" | sed 's/^/   - /'
else
  : >"$TMP/stale"
  echo "지난 배포 목록 없음(첫 스크립트 배포) — 옛 파일 정리는 이번엔 건너뛴다"
fi
LOCAL_SHA=$(shasum -a 256 "$DIST/index.html" | cut -c1-16)
REMOTE_SHA=$("${SSH[@]}" "sha256sum $REMOTE_HTML/index.html | cut -c1-16" </dev/null)
echo "index.html  로컬 $LOCAL_SHA · 서버 $REMOTE_SHA $([[ $LOCAL_SHA == "$REMOTE_SHA" ]] && echo '(같음)' || echo '(바뀜)')"

if (( DRY_RUN )); then step "--dry-run: 여기까지(서버는 그대로)"; exit 0; fi

# ── 4. 백업 → 복사 → 옛 파일 정리 → manifest 저장 ──────────────────────────
step "4. 서버 백업"
TS=$(date +%Y%m%d-%H%M%S)
"${SSH[@]}" "mkdir -p $REMOTE_BACKUP && tar czf $REMOTE_BACKUP/html-$TS.tgz -C $REMOTE_ROOT html && ls -la $REMOTE_BACKUP/html-$TS.tgz" </dev/null

step "5. 복사"
COPYFILE_DISABLE=1 tar --no-xattrs -czf - -C "$DIST" "${TAR_EX[@]}" . \
  | "${SSH[@]}" "tar xzf - --no-same-owner -C $REMOTE_HTML 2>&1 | grep -v 'Ignoring unknown extended header' || true; chmod -R a+rX $REMOTE_HTML"
echo "복사 완료"

if [[ -s "$TMP/stale" ]]; then
  step "6. 옛 파일 정리($(wc -l <"$TMP/stale" | tr -d ' ')개 — 지난 배포에서 우리가 올린 것만)"
  # 경로는 stdin 으로 넘겨 서버에서 html 폴더 안 상대 경로로만 지운다(.. 포함 경로는 거부)
  # (빈 폴더는 남겨 둔다 — 우리 것이 아닌 빈 폴더까지 지울 위험을 피함)
  grep -v '\.\.' "$TMP/stale" | "${SSH[@]}" "cd $REMOTE_HTML && while IFS= read -r f; do [ -f \"\$f\" ] && rm -f -- \"\$f\"; done; echo 정리 완료"
fi
"${SSH[@]}" "cat > $REMOTE_BACKUP/manifest.txt" <"$TMP/manifest.new"

# ── 5. 확인 ─────────────────────────────────────────────────────────────────
step "7. 확인"
REMOTE_SHA=$("${SSH[@]}" "sha256sum $REMOTE_HTML/index.html | cut -c1-16" </dev/null)
[[ "$LOCAL_SHA" == "$REMOTE_SHA" ]] && echo "index.html 일치 ($LOCAL_SHA)" || die "index.html 불일치 — 서버 $REMOTE_SHA / 로컬 $LOCAL_SHA"
FAIL=0
for u in $(curl -s "$SITE_URL/sitemap-0.xml" | grep -o '<loc>[^<]*' | sed 's/<loc>//'); do
  c=$(curl -s -L -o /dev/null -w '%{http_code}' "$u"); [[ "$c" == 200 ]] || { echo "  $c $u"; FAIL=1; }
done
for n in download2.html introduce.html the-lesson/; do
  c=$(curl -s -o /dev/null -w '%{http_code}' "$SITE_URL/$n"); [[ "$c" == 200 ]] || { echo "  기존 파일 $c $n"; FAIL=1; }
done
(( FAIL == 0 )) && echo "전 페이지 200 · 기존 파일 200" || die "확인 실패 — 롤백: 서버에서 tar xzf $REMOTE_BACKUP/html-$TS.tgz -C $REMOTE_ROOT"
echo "배포 끝 · 백업 = $REMOTE_BACKUP/html-$TS.tgz (롤백: tar xzf … -C $REMOTE_ROOT)"

# ── 8. 검색엔진 알림(IndexNow — 네이버 · Bing 등 · 2026-12-12) ────────────────
# 바뀐 페이지만 알린다(scripts/indexnow.mjs). 실패해도 배포는 이미 끝났으므로 계속.
step "8. 검색엔진 알림(IndexNow)"
node scripts/indexnow.mjs || echo "⚠️  IndexNow 알림 실패(배포는 정상) — 나중에 node scripts/indexnow.mjs 로 다시"
