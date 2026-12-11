# TODO — (주)넥스투 홈페이지

> 살아있는 작업 추적. 완료 항목은 `[x]` 체크, 종료된 Phase는 `완료_이력.md`로 이관.
> 최종 갱신: 2026-12-10 (솔루션 상세 4종 리디자인) · 2026-12-09 (사업 4분야 구조 완성 — 사용자 검토 → 운영 서버 게시 대기)

---

## ▶ 다음 세션 여기서 시작 — "사업 4분야 구조 완성본 검토 → 운영 서버 게시" (2026-12-09)

> **배경(2026-12-09 사용자)**: Windows 코드서명 인증서(MS Artifact Signing) 신청에 회사 웹사이트 = **nexto.co.kr** 필요.
> 사업 분야가 넓어(산업 자동화 · DID · 원격 접속 · 반려동물 앱 개발 중) **"현장의 설비와 화면을 소프트웨어로 연결하는 기술 기업"** 으로 묶어 회사 전체 사이트로 먼저 완성.
> 사용자 요청: 확장성 · SEO 고려 · 게시판은 나중에 필요 → 설계 04 §6·§6-1.
> 미라콤식 대형 리디자인(07 마스터플랜)은 **보류** — 이 구조 위에 나중에 확장.

- [x] (Claude) IA 재구성 — 메뉴 "사업 분야"(드롭다운 자동) · `/business` 허브 · `/business/digital-signage` · `/business/remote-support` · 산업 자동화 = `/services`(주소 유지) · 반려동물 = 준비 중 카드
- [x] (Claude) 데이터 단일 소스 — `data/business.ts` · `data/company.ts`(사업자 정보 · 지표) · `data/automation.ts`(사례 · 적용 분야 · 단계) · `data/seo.ts`
- [x] (Claude) **주소 정정** 서울 송파 → **경기도 성남시 분당구 야탑로 103, 708호**(사업자등록증) · 푸터에 상호·영문명·대표·사업자번호·통신판매업 번호 · 회사소개 "회사 개요" 표
- [x] (Claude) 적용 분야에 **하수처리장 · 소각장** 추가(사용자 사업 분야)
- [x] (Claude) SEO — canonical `https://nexto.co.kr` · robots Sitemap 줄 · JSON-LD(Organization · WebSite · BreadcrumbList · Service · SoftwareApplication) · 구글/네이버 소유 확인 자리
- [x] (Claude) 검증 — 빌드 15페이지 · `astro check` 0 오류 · 7페이지 × 데스크톱/모바일 캡처(가로 넘침 0 · 콘솔 오류 0)
- [x] (Claude) 디자인 시안 3종 → **사용자 B안 선택**(2026-12-09) · 제목·메뉴·본문 모두 Pretendard(제목 명조→고딕 12-09) · 다크 바탕 더 어둡게(--nx-dark-* 토큰) · **홈 히어로 슬라이더(움직임)** · 사진 카드 · 남색 지표 띠 — 설계 03 §0
      · 글꼴 변수 따옴표 버그 수정(그동안 시스템 글꼴) · 제목 keep-all · 검증: 빌드 15 · check 0 · 자동 넘김 확인 · 가로 넘침 0 · 콘솔 오류 0
- [x] (Claude) 사용자 피드백 반영 다듬기(2026-12-09) — 설계 03 각 행
      · Dark Reader(사용자 Chrome 확장) 강제 다크 차단(darkreader-lock · color-scheme) · 사업 카드 4종 장면 그림(BusinessCardArt) · RemoteSupport 히어로 OS 4종 아이콘
      · /business 히어로 3층 기술 스택 그림(TechStackArt) · /services 히어로 공장 홀로그램(FactoryHoloArt · HUD 4장: 사일로/배합라인/벌크출하/펠렛기)
      · 여백·제목 크기 공통 유틸(nx-sec-y · nx-hero-y · nx-title) · 솔루션 카드(SolutionCards) · 구역 머리 공통(SectionHead) · 소식 화면 한글화
      · 검증: 14페이지 × 라이트/다크 × 390/360 가로 넘침 0 · 화면 밖 0 · 콘솔 오류 0
- [x] (Claude) **솔루션 상세 4종 리디자인**(2026-12-10 사용자 "실사 위주로 품질 떨어짐 → 고급·세련 · 첨단기술·AI·사이버틱·깔끔") — 사진 제거 · 전용 6구역(`components/nexto/service/*`) · 설계 03 §0 행
      · 데이터: services.ts scope·effects → `{title, icon}` · `en` · `tone`(SolutionCards 색도 여기서) · image 필드 제거
      · 검증: check 0 오류 · 빌드 15페이지 · 4페이지 × 라이트/다크 × 1440/390 캡처 · 가로 넘침 0 · 콘솔 오류 0
- [x] (Claude) **/services 적용 분야 카드 비주얼화**(2026-12-10 사용자 "좀 더 비주얼하게") — 업종 6종 움직이는 장면 카드(IndustryCards · IndustryScene) · 설계 03 §0 행
      · 데이터: automationIndustries → IndustryItem(en·scene·tone·tags·featured) · 설명의 "(핵심 강점)" 문구 → 배지로
      · 검증: check 0 오류 · 빌드 15페이지 · 라이트/다크 × 1440/390 캡처 · 가로 넘침 0 · 콘솔 오류 0
- [x] (Claude) **남은 고정 실사 전부 → 움직이는 그림**(2026-12-10 사용자 "실사로 된 곳 모두 · 잘 되어 있는 것은 유지 · 가능하면 움직이게") — 설계 03 §0 행
      · /services 도입 단계 = AdoptionRoadmap(계단 발판 홀로그램) · 왜 넥스투인가 = WhyNexto(제어반 ↔ 원격 노트북) · 소식 표지 = PostCover(분류별) · 글 2건 image 제거
      · 유지: 홈 히어로 사료 플랜트(사용자 "잘 되어 있는 것은 바꾸지 말 것") — 빌드 결과 사진 img = 이것 하나뿐
      · 검증: check 0 오류 · 빌드 15페이지 · /services·/blog·글 2건 라이트/다크·데스크톱/모바일 캡처 · 가로 넘침 0
- [x] (Claude) **소식 글 상세 글씨 축소**(2026-12-10 사용자 "이런 글씨들은 작게") — 제목 30/36→24/28px · 요약 20/24→16/17px(양쪽 맞춤 해제) · 본문 prose-xl→prose-base · 소제목 22px · 설계 03 §0 행
- [x] (Claude) **섹션 위 공백 축소 · 사이트 전체 점검**(2026-12-10 사용자 "각 단락의 위 공백이 너무 큼 · 다른 부분도") — 설계 03 §0 "섹션 여백" 행
      · `nx-sec-y`/`nx-hero-y` 40/48 → 28/32px(섹션 사이 96 → 64px) · 푸터 위 48→40 · 링크↔회사 정보 92→약 40px
      · 소식: 글 사이 80→40 · 목록 끝 공백 178→74px · 글 상세·태그·분류 페이지 `nx-sec-y` · 문의 페이지 머리 여백·제목(60→40px)
      · 검증: 빈 띠 자동 측정(10페이지 데스크톱·모바일 — 72px 넘는 곳은 지표 띠 경계·문의 상자→푸터 74~82px 뿐) · check 0 오류 · 빌드 15페이지 · 라이트/다크·모바일 캡처
- [x] (Claude) **팩스 번호 사이트 표시 숨김**(2026-12-10 사용자 — 번호 개통·사무실 회선 연결 전) — `company.ts` `SHOW_FAX=false` 스위치 · 푸터·회사소개 2곳·문의 페이지·schema.org 에서 빠짐(빌드 결과 Fax 0건 · Tel 15페이지 유지) · 회선 연결되면 true 로
- [x] (Claude) **소식 = 구축 사례 8건 추가 · 홈페이지 오픈 글 2020년으로**(2026-12-11 사용자) — `src/data/post/project-*.md` 8개(현장 1곳 = 글 1편 · 분류 "구축 사례")
      · 2017~2018 대한사료 · 2020 우리와(대한제분) · 2021 고려산업 창녕 · 2023 고려산업 창녕 제2 · 2024 부국사료 아산 · 2025 하림사료 · 2026 제일사료 · 2026 광명 공공폐수처리시설
      · 날짜는 연도만 받아 **각 연도 12월 1일**로 둠(2017~2018 = 2018-12-01 · 광명 = 2026-12-02) · `hello-nexto.md` 게시일 2020-01-01 · 원문 오타 "게근→계근" · "페수→폐수"
      · PostCover 에 `'구축 사례'` → 연결망 장면 + PROJECT 라벨 한 줄 · 검증: /blog 1·2쪽 · 글 상세 라이트/다크 · 데스크톱/모바일 캡처
- [x] (Claude) **소식 목록 다듬기**(2026-12-11 사용자 "날짜 빼고 연도만 · 한 칸 높이 줄여 · 표지 단조로움 → 프로젝트마다 다르게") — 설계 03 "구축 사례 표지 · 소식 목록" 행
      · 연도만: `getPostPeriodLabel`(utils.ts) — 목록·상세 공통 · frontmatter `period`(대한사료 = '2017~2018년') · 제목 앞 [연도] 제거
      · 한 칸 높이 약 330 → 150px(표지 열 260px 고정 · 제목 18/20px · 요약 16px)
      · 표지 = frontmatter `cover` 로 공정 장면 8종(벌크·포장·계근·도징·수투입·ERP·관제·수처리) — 글 8건에 하나씩
      · 검증: check 0 오류 · /blog 1·2쪽 라이트/다크 · 모바일 · 표지 8종 캡처
- [x] (Claude) **회사소개 "우리의 가치" · "오시는 길" 디자인 개선**(2026-12-11 사용자) — 설계 03 "회사소개 가치 · 오시는 길" 행
      · 가치 = `CoreValues`(카드 3장 · 데이터 company.ts `COMPANY_VALUES`) · 오시는 길 = `LocationMap`(연락처 판 + 구글 지도 · 네이버/카카오 버튼 · 주소 복사 · 링크 = `MAP_LINKS`)
      · about.astro 에서 Steps2 · Features2 사용 제거 · 검증: check 0 오류 · 라이트/다크 · 데스크톱/모바일 캡처
- [x] (Claude) **구축 사례 카드 4 → 7건 · 내용 보강**(2026-12-11 사용자 "구축 사례 내용 더 추가") — 홈 · /services 공용(`automation.ts` automationCases)
      · 추가 = 우리와(대한제분) 음성 · 제일사료 대전·함안 · 광명 공공폐수처리시설(가로 두 칸 `wide`) · 연도순 정렬
      · 기존 4건 = 현장(공장)·연도 줄 · 도징/수투입 칩 · ERP 연동 칩(사용자 실적 목록 기준) · 칩 묶음 데이터화(`groups` — 생산/출하/운영) · 부제 "…공공 환경시설 운영 자동화까지"
- [x] (Claude) **모바일 점검 · 홈 히어로 좁은 화면 수정**(2026-12-11 사용자 "작은 화면에서 우측 잘림 · 다른 페이지도 모바일 확인") — 설계 03 "히어로 좁은 화면" 행
      · 히어로(≤900px): 그림을 글 뒤 옅게·오른쪽 잘림 → **버튼 아래 가운데에 온전히**(연결도·사이니지·원격 — 자리 변수 `--hs-art-w` · `--hs-art-bottom` 을 HeroSlider 한 곳에서) · 무대 높이 800/860px · 그늘 세로로
        측정(360·390·480·540·768·900px × 4장): 글↔그림 겹침 0 · 그림 잘림 0 · 원격 그림 커서 기본 자리 = 노트북 화면(동작 줄이기 때 구석에 뜨던 것)
      · 전 페이지 모바일(360·390): 가로 넘침 0(14페이지) · 전체 캡처 눈으로 확인 · 모바일 메뉴 열림 확인 · 사이트 안 링크 23개 깨짐 0
      · 고침: 소식 분류 이름 링크 `/category` 404(분류 페이지 꺼짐) → 꺼져 있으면 글자만 · 404 페이지 · 소식 페이지 넘김 영문 → 한국어
- [x] (Claude) **소식 글 카드 구분**(2026-12-11 사용자 "다크모드일 때 하나하나 구분이 명확하지 않음") — 소식 목록(ListItem) · 관련 소식(GridItem) 글마다 카드
      · 바탕(다크 흰색 4% · 라이트 흰색) · 테두리(ring) · 마우스 올리면 하늘색 테두리 · 글 사이 간격 40 → 20px · 관련 소식 표지 16:9 고정 · 검증: 라이트/다크 · 모바일/데스크톱 캡처
- [x] (Claude) **대표 전화 = 휴대폰 010-7114-4308**(2026-12-11 사용자 "전화번호는 휴대폰 번호로") — `company.ts` tel 한 값(이전 02-404-3350 = 다른 곳 번호라 사용 불가 — 보관도 안 함)
      · 푸터 · 회사소개(개요 · 오시는 길) · 문의 페이지 · 검색엔진 정보(schema.org) 일괄 반영 · 문의 페이지 Mobile 줄 뺌(같은 번호 중복) · 렌더 결과 02-404 0건 확인
      · rsp365.com `businessInfo.ts` phone 도 010-7114-4308 → ✅ 2026-12-11 14:19 운영 반영(사용자 "지금 바로" · RemoteViewer `628c9df`)
      · 팩스 02-404-3351 도 다른 곳 번호(사용자) → **삭제** · 팩스 스위치(SHOW_FAX · shownFax · telFaxText → telText)까지 제거
- [x] (Claude) **상단 RSS 버튼(와이파이 모양) 숨김**(2026-12-11 사용자 "누르니 XML 이 표시" → 권장안) — `PageLayout` 의 `showRssFeed` 뺌(상단·모바일 메뉴) · `/rss.xml` 주소는 유지
- [x] (Claude) **문의 양식: 보낸 뒤 우리 페이지로 돌아와 접수 팝업**(2026-12-11 사용자) — Web3Forms `redirect` → `/contact?sent=1` · **팝업**(dialog — 확인 · Esc · 바깥 누르기로 닫힘 · 주소창 sent 지움) · 보내는 동안 버튼 잠금
      · fetch(같은 화면 전송)는 안 씀: api.web3forms.com 이 Cloudflare 봇 검사(`cf-mitigated: challenge`) 뒤라 CORS 사전 확인 403(12-11 실측)
      · 자동 시험 불가: 헤드리스 브라우저는 Cloudflare 검사 화면에서 멈춤(발송 0) → ✅ 사용자 실브라우저 시험 1통 · **admin@nexto.co.kr 수신 확인**(12-11)
      · 양식 크기 줄임(사용자): 입력 높이 50→40px · 글씨 15px · 항목 간격 24→16px · 머리 제목 30→24px · 버튼 낮춤 — 상자 높이 데스크톱 727px
- [ ] (선택 · 사용자 답 대기) 디지털 사이니지 · RemoteSupport 상세 히어로에도 그림 넣기 · ~~/services 남은 공장 사진 2장 교체~~(12-10 완료) · "설립 2018년 vs 업력 20년" 문구 확인
- [x] (Claude) ✅ **운영 개시 2026-12-11 14:39 — https://nexto.co.kr**(사용자 "운영 개시") · `8678c45` 빌드 → 공용 nginx `~/docker/web/nginx/html/`(설정 무변경 · 기존 파일 유지 · decapcms 제외)
      · 백업 `~/backups/nexto-site/html-20261211-143904.tgz` · index.html sha 일치 · sitemap 23페이지 200 · 옛 파일(download2 · the-lesson · zip) 200 · 라이브 화면 확인 · 문의 redirect = https://nexto.co.kr/contact/?sent=1
      · 남은 것(설정 변경 — 사용자 결정): www 인증서 · http→https 넘김 · nginx 에서 사이트 404.html 쓰기 → 설계 06 §0
- [x] (Claude) **배포 스크립트 `npm run deploy`**(2026-12-11 사용자 "진행") — `scripts/deploy.sh`: 점검(.env 키 · git) → 빌드 → 문의 키 확인 → 서버 백업 → 복사 → **manifest 로 옛 파일만 정리** → 확인(sha · 전 페이지 · 기존 파일 200)
      · `--dry-run` 2회 확인(서버 무변경) · 정리 필터 시험(가짜 목록 — 기존 파일 제외 확인) · 서버 manifest 첫 등록 56개 · CLAUDE.md 키움 규칙(다른 프로젝트 것) 빼고 사이트·배포 규칙 넣음
- [x] (Claude) **점검 도구 리포로**(2026-12-11) — `npm run check:links`(사이트 안 링크 전수 · data: 링크 제외) · `npm run check:mobile`(sitemap 전 페이지 × 폭 × 테마 가로 넘침 + 캡처)
      · 운영(https://nexto.co.kr) 실행: 링크 23개 이상 0 · 모바일(390 다크) 문제 0 — 없는 주소만 nginx 기본 404(폭 980, 위 "운영 마무리 3건" ③)
      · Nexto-Site 메모리에 오늘 운영 내용 · 실적 7곳 · 작업 방식 메모 옮김(RemoteViewer 세션에서 작업했던 것)
- [ ] (사용자) 완성본 검토 — 디자인(B안 적용본) · 문구(특히 DID · RemoteSupport 소개) · ~~반려동물 카드 노출 여부~~(12-09 결정: "모니터링 서비스"로 두루뭉술하게 표기 · 키워드·자세히 보기 다른 카드와 같게) · 소식 글 2건(샘플) 유지 여부
- [ ] (사용자) 실제 현장 사진(있으면) — 사료공장 · 제어반 · 사이니지 설치 · 제품 화면 → 카드·히어로 교체
- [x] (Claude) 운영 서버 게시 — ✅ 2026-12-11 운영 개시(위 항목) · 이후 배포 = `npm run deploy`
- [ ] (사용자 결정 · 공용 nginx 설정 변경 — 승인 후 백업·`nginx -t`·무중단 reload) **운영 마무리 3건** — 설계 06 §0
      ① `www.nexto.co.kr` 인증서에 www 추가(certbot 재발급 — 지금 www 로 들어오면 https 실패) ② http → https 넘김 ③ 없는 주소에 사이트 `404.html` 쓰기(`error_page 404 /404.html`)
- [ ] (사용자) 게시 후 구글 서치 콘솔 · 네이버 서치어드바이저 등록 → 소유 확인 코드를 `data/seo.ts` 에
- [ ] (후속) 게시판 — 필요 시 종류 결정(회사 글 / 방문자 글 / 회원) → 설계 04 §6-1

---

## (보류) 이전 시작점 — "홈 와이어프레임 확인부터" (2026-07-04)


> **가장 먼저 할 일:** 홈 저해상도 와이어프레임을 눈으로 확인 → 섹션 순서·구성 승인/수정.
> 1. 파일 열기: [`docs/설계/wireframe/home.html`](../설계/wireframe/home.html) (브라우저로 직접 열거나 캡처)
> 2. 확인 질문 2가지:
>    - (a) 홈 섹션 순서·구성(①Hero~⑩푸터, 아래 표) 이대로 OK? 빼기/더하기/순서 변경?
>    - (b) OK면 다음 페이지 와이어프레임 착수 → **서비스·솔루션 허브 / 서비스 상세 / 업종 / 사례 / 회사소개 허브** 순
> 3. 홈 섹션 구성(🟢=1차 ProTech 완성도 / 갈색=후순위 미라콤 지향):
>    ①Hero(로드페이드인·호버줌) ②핵심메시지밴드 ③핵심사업 서비스8종(사진카드) ④솔루션 NeoPlant·DCP·NeoFace ⑤적용업종8종(⭐사료+미라콤7종) ⑥구축사례4건→/cases ⑦신뢰지표+후기(다크) ⑧인사이트/소식 ⑨Contact CTA(다크) ⑩푸터
>
> **큰 방향:** [Miracom](https://miracom-inc.com/main.do)=궁극 To-be(등대) / ProTech=현실 도달 완성도 / 미라콤 **구조 미러링 + 넥스투 실데이터**.
> **핵심 설계 문서:** [`docs/설계/07_리디자인_마스터플랜.md`](../설계/07_리디자인_마스터플랜.md) (IA·카탈로그·Phase 전부 여기).
> **잔여 확인:** DCP·NeoFace 각 기능 범위(레이아웃엔 영향 없음, 카탈로그 확정 전 확인).
> 기존 커스텀 컴포넌트: `src/components/nexto/` (`Hero.astro`, `Services.astro`) — Phase 1에서 개선.
> 최신 커밋: `dfc93b1`. 원격 `origin/main` 최신. (이번 세션 변경분 미커밋)

**설계 진행(5단계) — [`07_리디자인_마스터플랜.md`](../설계/07_리디자인_마스터플랜.md) §5**
- [x] [설계 A] IA 확정 + 마스터플랜 문서 초안 (2026-07-04)
- [x] [설계 A] 사용자 승인 (2026-07-04): 업종=미라콤7종+사료 / 솔루션=NeoPlant·DCP·NeoFace / 에너지·IT인프라 제공
- [x] [설계 B] 콘텐츠 카탈로그 반영 — *DCP·NeoFace 기능 범위만 잔여 확인*
- [ ] [설계 C] 와이어프레임(홈+핵심 페이지) ← 현재 여기
- [ ] [설계 D] 디자인 시스템 토큰 확정
- [ ] [실행] Phase 1~6 구현

**현재 상태 (완료된 것)**
- 배포처: **Cloudflare Pages** / 문의 폼: **Web3Forms**(env `PUBLIC_WEB3FORMS_KEY`, 무료=클라이언트 제출만) — **실제 메일 수신 확인됨**. 수신 이메일 **admin@nexto.co.kr**(사이트 표기도 통일). 로컬 `.env`에 키 등록됨(커밋 제외).
- **git 원격·push 완료**, `origin/main` 추적. GitHub `https://github.com/BK-4308/Nexto-Site.git`.
- 이미지(산업/플랜트 로컬화)·OG/favicon(넥스투 브랜딩)·접근성(theme-color/skip-link)·한글 줄바꿈(break-keep) 완료.
- ⚠️ **CI 워크플로 커밋 보류**: keychain PAT에 `workflow` 스코프 없어 `.github/workflows/actions.yaml` push 거부됨 → `.gitignore`에 `.github/workflows/` 추가하고 커밋에서 제외(**파일은 로컬 유지**). 재추가하려면: (a) PAT에 workflow 스코프 부여 후 `.gitignore`에서 해당 줄 제거→커밋, 또는 (b) GitHub 웹UI에서 직접 워크플로 추가(웹은 스코프 무관). 배포는 Cloudflare Pages 자체 빌드라 기능 영향 없음.
- ℹ️ `.claude/settings.local.json`도 머신 로컬 설정이라 `.gitignore` 처리(커밋 제외).

---

## 🎨 디자인 전면 개편 (진행 중, 2026-07-03) — 최우선

> **방향 재확정**: 기존 AstroWind 기본 룩 유지가 아니라, **커스텀 프리미엄 리디자인(모던·담대·기술기업)**. 유료 템플릿 복제 없이 새 디자인 언어로 창작. 브랜드 블루(#1C75BC)·다크 히어로·굵은 타이포·호버 인터랙션.
> **진행 방식**: 홈 상단부터 만들어 스크린샷/라이브로 확인 → 승인 후 전 섹션·전 페이지 확산(오해 재발 방지). 새 커스텀 컴포넌트는 `src/components/nexto/`.

- [x] 홈 Hero 커스텀 재제작 (`nexto/Hero.astro`) — 다크 그라디언트+그리드+글로우, 그라디언트 헤드라인, 프레임 이미지+플로팅 스탯, 데스크톱/모바일 검증
- [x] 홈 "핵심 사업 영역" 카드 리디자인 (`nexto/Services.astro`) — 아이콘 타일·호버 액센트바·카드 리프트
- [x] 방향 사용자 승인 (2026-07-03)
- [ ] 홈 나머지 섹션 리디자인: 적용 분야(Industries) / 소개(Who We Are) / 도입 단계(Steps→타임라인) / 통계(Stats 밴드) / 구축 사례(Case Studies) / 최신 소식 / CTA
- [ ] 전 페이지 확산: 회사소개 · 서비스(목록+상세) · 문의 · 블로그 — 헤더/푸터/공통 요소 톤 통일
- [ ] 전 브레이크포인트 재점검(리디자인 후 Playwright 재캡처)

**그다음 남은 작업**
- [x] **무료 스톡 이미지 교체 완료 (2026-07-03)** — Unsplash 임시 URL 전량 제거 → **산업/플랜트 일반** 이미지 8종을 `src/assets/images/`에 로컬화(Astro webp 최적화). 홈/회사소개/서비스 Hero·콘텐츠·서비스4종·블로그2건 매핑, 빌드 검증(12페이지). ⚠️ 후속: 각 이미지 라이선스/출처(Unsplash 무료 라이선스) 최종 확인.
- [x] **OG 이미지·favicon 넥스투용 제작 완료 (2026-07-03)** — favicon.svg/ico/apple-touch-icon "N" 모노그램(브랜드 블루 #1C75BC), Safari mask-icon 색상 교정, OG 이미지 `og-nexto.png`(1200×630, NEXTO 워드마크+태그라인+서비스) 제작 후 `config.yaml` openGraph 반영. AstroWind 데모 이미지(default/hero-image/app-store/google-play) 정리. 빌드 검증(12페이지).
- (사용자) Web3Forms 키 발급 · Cloudflare Pages 연결 · nexto.co.kr 도메인(www 여부) → `config.yaml` site URL 반영
- [x] **연혁 섹션 제거 (2026-07-03)** — 실연도 미확정으로 회사소개에서 연혁(Steps2) 블록 삭제. **향후 실데이터 확보 시 재추가 예정.**

---

> ⚠️ **방향 전환(2026-06-18)**: 자체 컴포넌트 구현 대신 **무료 템플릿 AstroWind 채택 후 개조**로 전환.
> 아래 P0~P2의 "자체 구현" 항목들은 초기 버전 산출물이며, 현재 코드베이스는 AstroWind 기반으로 교체됨.
> 신규 진행 상황은 아래 **"AstroWind 개조"** 섹션 참조.

---

## 진행 중: AstroWind 고도화(컨설팅 룩) + 콘텐츠 제작

> **방향 확정(2026-07-03)**: 유료 템플릿(Consultech) 구매 검토했으나 비용(₩75,678~) 대비 불필요로 판단.
> **현재 무료 AstroWind(MIT) 기반을 컨설팅/IT 기업 룩으로 고도화**하기로 결정. 유료 템플릿 코드/디자인 복제는 하지 않음(저작권).
> 콘텐츠는 참조 사이트(Miracom, EMAX)의 **업계 관행 구조만** 참조해 신규 제작 → [05_콘텐츠_초안.md](../설계/05_콘텐츠_초안.md).

- [x] 참조 사이트 2곳(Miracom/EMAX) 구조·메시지 분석
- [x] 콘텐츠 맵 + 홈 카피 초안 작성 ([05_콘텐츠_초안.md](../설계/05_콘텐츠_초안.md))
- [x] 홈 카피 초안 사용자 확정
- [x] 서비스 5종(S1~S5) 상세 카피 확장 + 회사소개/문의/적용산업 카피
- [x] 현재 사이트 상태 점검(페이지/컴포넌트 인벤토리) → 고도화 계획 확정
- [x] 홈: Stats 실수치 반영(고객사 15) + **적용 산업 섹션 추가**(빌드 검증 완료)
- [x] 홈: 고객사례 섹션 추가(실사례 4건: 대한사료·고려산업·부국사료·하림, 빌드 검증 완료)
- [x] 홈: 적용 분야 섹션 재조정(식품·사료 강점 + 제조 전반 확장, 무관 산업 제외, 빌드 검증)
- [x] 서비스 상세 페이지 반영 — 데이터 주도(`src/data/services.ts`) + `/services/[slug]` 4종(산업자동화·MES·스마트팩토리·AI), 목록/홈 카드 → 상세 링크 연결, 빌드 검증(12페이지)
- [x] 회사소개: 설립 2018 반영(연혁 2016→2018 수정), Stats 동기화(고객사 15), 연혁 내용 실도메인화
- [x] 회사소개: 연혁 섹션 제거(실연도 미확정, 향후 재추가) — '10+년' vs 설립2018 정합성은 재추가 시 함께 결정 (2026-07-03)
- [x] 문의 페이지: 폼 전송 동작(문의 유형 select + 회사명 + Mobile 번호), 빌드/HTML 검증
- [x] 배포처 확정: **Cloudflare Pages** → 폼 **Web3Forms**로 교체(환경변수 `PUBLIC_WEB3FORMS_KEY`), 배포 가이드 [06_배포.md](../설계/06_배포.md)
- [x] ~~(사용자) Web3Forms 키 발급 + GitHub 저장소 + Cloudflare Pages 연결 + nexto.co.kr 도메인~~ → Cloudflare 대신 운영 서버 공용 nginx 로 게시(2026-12-11) · Web3Forms 키·GitHub 완료
- [x] 무료 스톡 이미지 선별·삽입 (`src/assets/images/`) — 산업/플랜트 일반 8종 로컬화, 빌드 검증(2026-07-03)
- [x] 플레이스홀더(`[확인 필요]`) 점검 — 실콘텐츠용 플레이스홀더 없음 확인(폼 field placeholder·프레임워크 주석만 존재), 연락처 실값 확인 (2026-07-03)
- [x] 빌드 검증 — 12페이지 정상 (2026-07-03)
- [x] **정적 반응형·접근성 감사 + 개선 (2026-07-03)** — theme-color(브랜드/다크), 본문 바로가기(skip-to-content) 링크, 연락처 죽은 링크(`href="#"` 5곳) 제거. 이미지 반응형(w-full/width:100%)·viewport·모바일 메뉴·alt·폼 라벨·heading 계층 정상 확인.
- [x] **반응형 실브라우저 시각 점검 완료 (2026-07-03)** — Playwright(devDep)+chromium로 5개 페이지×모바일/태블릿/데스크톱 스크린샷 캡처·점검. 전 브레이크포인트 레이아웃 정상, 깨진 이미지 0. 세로형 plant-storage Hero도 object-cover로 정상. **수정**: 홈 Hero 한글 제목 중간 줄바꿈(고아 '다') → `break-keep`(word-break:keep-all) 적용. ℹ️ playwright는 dev 전용(배포 무관), 불필요 시 `npm rm -D playwright`.

---

## (보류) AstroWind 개조

- [x] AstroWind 이식 (docs/CLAUDE.md/.claude 보존) + 의존성 설치
- [x] 브랜딩: `config.yaml`(사이트명/SEO/언어 ko), 블루 컬러(`CustomStyles.astro`), Pretendard 폰트
- [x] `navigation.ts` 한글 메뉴 + 넥스투 연락처 푸터
- [x] `Logo.astro` NEXTO 워드마크(블루 "T")
- [x] 홈/회사소개/제품·서비스/문의 페이지 넥스투 콘텐츠
- [x] 데모 페이지 제거(homes/landing/pricing/영문 terms·privacy), 넥스투 블로그 글 2건
- [x] 한글 태그/카테고리 슬러그 이슈 → 블로그 tag/category 페이지 비활성화
- [x] 빌드 검증 (8 페이지 정상)
- [ ] 실데이터 교체(연혁/실적 숫자/서비스 상세/이미지)
- [x] OG 이미지·favicon 넥스투용 제작 — "N" 모노그램 파비콘 + og-nexto.png(2026-07-03)
- [x] 배포 도메인 확정 후 `config.yaml` site URL 반영 — `https://nexto.co.kr`(www 없이)
- [x] 접근성 정적 감사 + 개선(theme-color/skip-link/죽은 링크 제거), 반응형 정적 확인 (2026-07-03)
- [x] 반응형 실제 브라우저 시각 점검 — Playwright 스크린샷, 전 브레이크포인트 정상 + 한글 제목 break-keep 적용 (2026-07-03)

---

## (초기 자체 구현 버전 — 교체됨) 완료: P0 — 설계 & 스캐폴드

- [x] 요구사항 확인 (목적/스택/디자인/페이지/확장전략/다국어)
- [x] 설계 문서 작성 (01_PRD, 02_IA_사이트맵, 03_디자인시스템, 04_아키텍처)
- [x] Astro + Tailwind + TypeScript 프로젝트 스캐폴드
- [x] `src/config/site.ts` 브랜드/연락처/내비 단일 설정
- [x] `tailwind.config.mjs` 브랜드 컬러/폰트 토큰
- [x] `src/styles/global.css` (Tailwind + Pretendard)
- [x] Content Collections 스키마(`src/content/config.ts`)
- [x] `npm run build` 최초 검증 (11 페이지 빌드 성공)

## 완료: P1 — 공통 레이아웃 & 홈
- [x] BaseLayout (head/SEO + Header + Footer)
- [x] Header (로고 + 내비 + 모바일 메뉴 + 문의 CTA)
- [x] Footer (회사정보/연락처/메뉴)
- [x] 공통 컴포넌트: Hero, SectionHeading, Card, Button, CTASection, Icon, ContactForm
- [x] 홈(index) — Hero / 핵심사업 / 강점 / 대표서비스 / 최신소식 / CTA

## 완료: P2 — 콘텐츠 페이지
- [x] /about 회사소개
- [x] /services 목록 + /services/[slug] 상세
- [x] /blog 목록 + /blog/[slug] 상세
- [x] /contact 문의 폼 + 연락처 + 오시는 길
- [x] 샘플 콘텐츠(services 4종, blog 2건)

## 진행 중: P3 — SEO & 마무리
- [x] sitemap / robots.txt
- [x] Organization JSON-LD
- [x] i18n 라벨 사전(ko 채움, en 골격)
- [x] favicon
- [ ] OG 이미지(og-image.png) 제작 — 현재 경로만 지정됨
- [ ] 실제 콘텐츠 교체(연혁/숫자/서비스 상세 실데이터)
- [x] 접근성 정적 감사 + 개선(theme-color/skip-link/죽은 링크 제거), 반응형 정적 확인 (2026-07-03)
- [x] 반응형 실제 브라우저 시각 점검 — Playwright 스크린샷, 전 브레이크포인트 정상 + 한글 제목 break-keep 적용 (2026-07-03)
- [x] 배포 도메인 확정 후 site URL 반영 — `https://nexto.co.kr`

## 추후: P4 (별도 논의)
- [ ] 영문 콘텐츠 작성
- [x] 문의 폼 백엔드 — Web3Forms(admin@nexto.co.kr 수신 확인 2026-12-11) · 보낸 뒤 접수 팝업
- [ ] 신규 사업 사이트 클론 가이드 실행
