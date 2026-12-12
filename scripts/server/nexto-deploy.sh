#!/usr/bin/env bash
# =============================================================================
# nexto-deploy — 운영 서버 쪽 "사이트 배포 전용" 도우미 (서버 경로: ~/bin/nexto-deploy)
# -----------------------------------------------------------------------------
# 왜 있나(2026-12-12 · 사용자 승인 "전용 배포 키 + 명령 제한"):
#   웹 관리자(/admin)에서 글을 저장하면 GitHub Actions 가 자동 배포한다. 그때 쓰는 SSH 키는
#   GitHub 비밀값(Secrets)에 들어가므로, 그 키로는 **이 스크립트의 정해진 동작만** 할 수 있게 묶는다.
#   서버 ~/.ssh/authorized_keys 의 배포 키 줄:
#     restrict,command="/home/ubuntu/bin/nexto-deploy --gate" ssh-ed25519 AAAA… nexto-site-deploy
#   → 그 키로 접속하면 어떤 명령을 보내도 이 스크립트가 실행되고, 보낸 명령(SSH_ORIGINAL_COMMAND)은
#     아래 허용 목록의 "동작 이름" 하나만 받아들인다(인자 · 경로 · 셸 문법 불가).
#   로컬(Mac) 배포 scripts/deploy.sh 도 같은 동작 이름으로 이 스크립트를 부른다 → 경로가 한 곳에만 있다.
#
# 🔴 공용 서버: 이 스크립트는 nexto 서빙 폴더(HTML) · 우리 백업 폴더(BACKUP) 밖은 건드리지 않는다.
#    nginx 설정 · 다른 앱 · 남의 파일(LEGACY)은 대상이 아니다. 지우기는 "지난 manifest 에 있던 파일" 만.
#
# 동작(첫 인자):
#   check         서빙 폴더 있는지(없으면 실패)
#   manifest-get  지난 배포 파일 목록 출력
#   manifest-put  표준입력 → 새 파일 목록 저장
#   sha           서빙 중인 index.html sha256 앞 16자
#   backup        서빙 폴더 통째 백업(tgz) + 오래된 백업 정리(최근 KEEP_BACKUPS 개 + 첫 게시 전 백업은 항상 보존)
#   extract       표준입력의 tar.gz 를 서빙 폴더에 풀기(덮어쓰기만 · 지우기 없음)
#   prune         표준입력의 상대 경로들 중 "지난 manifest 에 있던 파일" 만 지우기
#   state-get     IndexNow 상태(json) 출력(없으면 {})
#   state-put     표준입력 → IndexNow 상태 저장
# =============================================================================
set -euo pipefail

# ── 설정(값 바꿀 땐 여기만 · scripts/deploy.sh 와 설계 06 §0 과 같게) ──────────
HTML="$HOME/docker/web/nginx/html"          # nginx(web-nginx)가 서빙하는 폴더
PARENT="$HOME/docker/web/nginx"             # 백업 tar 기준(html 폴더의 부모)
BACKUP="$HOME/backups/nexto-site"           # 백업 · manifest · IndexNow 상태(서빙 폴더 밖)
KEEP_BACKUPS=20                             # 남길 배포 백업 수(하나 ≈ 30MB)
PINNED_BACKUP='html-20261211-143904.tgz'    # 운영 개시 전 원본 — 정리 대상에서 항상 제외
ACTIONS='check manifest-get manifest-put sha backup extract prune state-get state-put'
# ─────────────────────────────────────────────────────────────────────────────

die() { echo "nexto-deploy: $*" >&2; exit 1; }

# --gate: 배포 키 전용 진입점 — 보낸 명령이 허용 동작 이름 하나와 정확히 같을 때만 실행
if [[ "${1:-}" == "--gate" ]]; then
  REQ="${SSH_ORIGINAL_COMMAND:-}"
  # 로컬 deploy.sh 는 "~/bin/nexto-deploy <동작>" 형태로 보낸다 → 앞의 실행 경로는 떼고 동작만 본다
  REQ="${REQ#\~/bin/nexto-deploy }"
  REQ="${REQ#/home/ubuntu/bin/nexto-deploy }"
  [[ "$REQ" =~ ^[a-z-]+$ ]] || die "허용되지 않은 요청"
  [[ " $ACTIONS " == *" $REQ "* ]] || die "허용되지 않은 동작: $REQ"
  set -- "$REQ"
fi

ACTION="${1:-}"
mkdir -p "$BACKUP"

case "$ACTION" in
  check)
    test -d "$HTML" || die "서빙 폴더 없음: $HTML"
    echo ok ;;
  manifest-get)
    cat "$BACKUP/manifest.txt" 2>/dev/null || true ;;
  manifest-put)
    cat >"$BACKUP/manifest.txt.new" && mv "$BACKUP/manifest.txt.new" "$BACKUP/manifest.txt"
    echo "manifest $(wc -l <"$BACKUP/manifest.txt") 줄" ;;
  sha)
    sha256sum "$HTML/index.html" | cut -c1-16 ;;
  backup)
    TS=$(date +%Y%m%d-%H%M%S)
    tar czf "$BACKUP/html-$TS.tgz" -C "$PARENT" html
    echo "$BACKUP/html-$TS.tgz"
    # 오래된 배포 백업 정리 — 우리 백업 폴더의 html-*.tgz 만 · 최신 KEEP_BACKUPS 개와 PINNED 는 남김
    ls -1t "$BACKUP"/html-*.tgz 2>/dev/null | tail -n +$((KEEP_BACKUPS + 1)) | while IFS= read -r f; do
      [[ "$(basename "$f")" == "$PINNED_BACKUP" ]] || rm -f -- "$f"
    done ;;
  extract)
    tar xzf - --no-same-owner -C "$HTML" 2>&1 | grep -v 'Ignoring unknown extended header' || true
    chmod -R a+rX "$HTML"
    echo "복사 완료" ;;
  prune)
    # 안전장치: 지난 manifest 에 실제로 있던 경로 + 상대 경로 + '..' 없음 — 셋 다 만족할 때만 지운다
    OLD="$BACKUP/manifest.txt"
    [[ -s "$OLD" ]] || { echo "manifest 없음 — 정리 건너뜀"; exit 0; }
    n=0
    while IFS= read -r f; do
      [[ -z "$f" || "$f" == /* || "$f" == *..* ]] && continue
      grep -qxF -- "$f" "$OLD" || continue
      [[ -f "$HTML/$f" ]] && rm -f -- "$HTML/$f" && n=$((n + 1))
    done
    echo "정리 $n개" ;;
  state-get)
    cat "$BACKUP/indexnow-state.json" 2>/dev/null || echo '{}' ;;
  state-put)
    cat >"$BACKUP/indexnow-state.json.new" && mv "$BACKUP/indexnow-state.json.new" "$BACKUP/indexnow-state.json"
    echo "IndexNow 상태 저장" ;;
  *)
    die "사용: nexto-deploy {${ACTIONS// /|}}" ;;
esac
