/**
 * 화면 문구 — 한국어(기준 사전). 키 모양이 곧 `UiDict` 타입이다.
 * -------------------------------------------------------------
 * - 다른 언어 사전(en.ts …)은 이 키를 모두 채워야 빌드된다(빠지면 타입 오류).
 * - 여기에는 "화면 틀" 문구만 — 메뉴 · 버튼 · 구역 제목 · 안내 · 그림 속 라벨 · 페이지 머리말.
 *   콘텐츠(사업 분야 · 솔루션 · 사례 · 회사 정보)는 src/data/*.ts 의 { ko, en } 칸에 있다.
 * - 값이 함수인 키는 숫자·이름을 끼워 넣는 문구(언어마다 어순이 달라 함수로 둔다).
 * - 구역 순서: 공통 → 메뉴·푸터 → 소식 → 페이지별 → 컴포넌트별 → 그림 속 라벨
 */
export const ko = {
  /** 사이트 기본 메타(제목 틀 · 설명 · 사이트 이름) — config.yaml metadata 대신 언어별로 */
  meta: {
    siteName: '주식회사 넥스투',
    titleTemplate: '%s — 넥스투',
    defaultTitle: '주식회사 넥스투 — WE ARE ALWAYS NEXT TO YOU',
    description:
      '주식회사 넥스투(NEXTO Co., Ltd.) — 산업자동화·공장자동화(PLC·HMI·SCADA), MES·스마트팩토리, AI·빅데이터, 원격 접속 RemoteSupport, 디지털 사이니지(DID)를 만드는 소프트웨어·시스템 기업입니다.',
  },

  /** 여러 곳에서 쓰는 짧은 문구 */
  common: {
    contact: '문의하기',
    viewAll: '전체 보기',
    learnMore: '자세히 보기',
    comingSoon: '준비 중',
    home: '홈',
    skipToContent: '본문 바로가기',
  },

  /** 언어 선택 */
  lang: {
    switchLabel: '언어 선택',
  },

  /** 라이트·다크 전환 */
  theme: {
    toggle: '라이트/다크 화면 전환',
    light: '라이트',
    dark: '다크',
  },

  /** 헤더·푸터 메뉴 */
  nav: {
    about: '회사소개',
    business: '사업 분야',
    /** 사업 분야 드롭다운 첫 항목(목록 페이지) — '전체 보기' 만으로는 어디로 가는지 모호(2026-12-12 Lighthouse) */
    businessAll: '사업 분야 전체',
    projects: '구축 사례',
    news: '소식',
    contact: '문의',
    footerCompany: '회사',
    footerBusiness: '사업 분야',
    footerContact: '연락처',
    /** 푸터 사업자 정보 줄 라벨 */
    ceo: '대표이사',
    bizNo: '사업자등록번호',
    mailOrderNo: '통신판매업 신고',
  },

  /** 소식(블로그) */
  /** 검색 키워드 구역 — 관련 기술 칩 · FAQ · 용어집(2026-12-12 · 데이터 = data/keywords.ts) */
  keywords: {
    techTagline: 'Technologies',
    techTitle: '관련 기술',
    techSubtitle: '용어를 누르면 기술 용어집에서 쉬운 설명을 볼 수 있습니다.',
    faqTagline: 'FAQ',
    faqTitle: '자주 묻는 질문',
    glossaryNav: '기술 용어집',
    glossaryTagline: 'Glossary',
    glossaryHeadline: '공장자동화부터 AI까지,\n기술 용어집',
    glossaryIntro:
      '공장자동화(FA)·산업자동화, PLC·HMI·SCADA, MES·스마트팩토리, AI·딥러닝·빅데이터·디지털 트윈, 원격 접속까지 — 현장에서 자주 쓰는 기술 용어를 쉽게 풀어 썼습니다.',
    aka: '다른 이름',
    related: '관련 서비스',
  },

  /** 구축 사례 목록(/projects — 2026-12-12 사례/소식 분리) */
  projects: {
    title: '구축 사례',
    tagline: 'Projects',
    headline: '현장에서 증명한\n자동화 구축 사례',
    intro: '사료공장의 생산·출하 자동화부터 공공 환경시설까지 — 넥스투가 직접 설계·구축한 공장자동화·산업자동화 대표 프로젝트입니다.',
  },

  blog: {
    title: '소식',
    subtitle: '기술 동향과 업계 소식, 넥스투의 공지를 전합니다.',
    /** 목록 2쪽부터 제목 뒤 */
    pageSuffix: (n: number) => ` — ${n}쪽`,
    newer: '최근 소식',
    older: '이전 소식',
    backToList: '소식 목록으로',
    /** 구축 사례 글 아래 "목록으로"(2026-12-12 사례/소식 분리) */
    backToProjects: '구축 사례 목록으로',
    /** 소식 분류 탭 — 전체 · 글 없을 때 */
    all: '전체',
    empty: '아직 이 분류의 글이 없습니다.',
    related: '관련 소식',
    allNews: '소식 전체 보기',
    /** 읽는 시간(분) */
    readingTime: (min: number) => `${min}분 분량`,
    /** 게시 연도 뒤 접미사(기간 문구가 없는 글) */
    yearSuffix: '년',
    /** 분류 키(글 frontmatter category) → 보이는 이름 */
    categories: { tech: '기술 동향', industry: '업계 소식', notice: '공지', etc: '기타', project: '구축 사례' },
    rssTitle: '넥스투 소식',
  },

  /** 공유 버튼 */
  share: {
    label: '공유:',
    x: 'X(트위터)로 공유',
    facebook: '페이스북으로 공유',
    linkedin: '링크드인으로 공유',
    whatsapp: '왓츠앱으로 공유',
    email: '이메일로 공유',
  },

  /** 404 */
  notFound: {
    title: '페이지를 찾을 수 없습니다',
    error: '오류',
    heading: '요청하신 페이지를 찾을 수 없습니다.',
    body: '주소가 바뀌었거나 삭제된 페이지일 수 있습니다. 홈에서 원하시는 내용을 찾아보세요.',
    home: '홈으로 가기',
  },

  // ───────────────────────── 페이지별 ─────────────────────────

  /** 홈 */
  home: {
    whoTitle: '언제나 고객 곁에 있는 기술 파트너',
    whoItems: [
      { title: '현장에서 시작합니다', description: '공장·처리장·매장의 실제 운영을 이해하고, 그 현장에 맞는 시스템을 설계합니다.' },
      {
        title: '직접 만든 소프트웨어',
        description: '제어 시스템부터 사이니지 CMS, 원격 지원 제품까지 핵심 소프트웨어를 직접 개발합니다.',
      },
      { title: '구축 뒤에도 함께', description: '원격 지원 기술로 방문 없이 빠르게 점검하고, 운영·유지보수까지 책임집니다.' },
    ],
    whoBody: '넥스투는 현장의 설비와 화면, 그리고 사람을 소프트웨어로 연결해 고객의 일을 더 쉽고 안정적으로 만듭니다.',
    casesTitle: '산업 자동화 대표 구축 사례',
    casesSubtitle: '사료 제조 공장의 생산·출하 자동화부터 공공 환경시설 운영 자동화까지, 넥스투가 구축·운영하고 있습니다.',
    ctaTitle: '프로젝트를 검토 중이신가요?',
    ctaSubtitle: '산업 자동화·디지털 사이니지·원격 지원, 넥스투가 함께 고민하겠습니다.',
  },

  /** 회사소개 */
  about: {
    title: '회사소개',
    description: (name: string, nameEn: string) =>
      `${name}(${nameEn}) — 산업 자동화, 디지털 사이니지, 원격 지원 소프트웨어를 만드는 기술 기업. 회사 개요와 오시는 길.`,
    heroTitle: '언제나 고객 곁에 있는\n기술 파트너',
    heroSubtitle: (name: string, slogan: string) =>
      `${name}는 공장의 공정 제어와 생산 관리, 디지털 사이니지, 원격 지원 소프트웨어를 직접 개발하고 구축하는 기술 기업입니다. "${slogan}" — 언제나 고객 곁에서 함께합니다.`,
    overviewTitle: '회사 개요',
    rows: {
      name: '회사명',
      ceo: '대표이사',
      founded: '설립',
      bizNo: '사업자등록번호',
      business: '사업 분야',
      address: '주소',
      contact: '연락처',
    },
    /** 설립 연도 표기 */
    foundedYear: (y: string) => `${y}년`,
  },

  /** 문의 */
  contact: {
    title: '문의',
    heroTitle: '문의하기',
    heroSubtitle: '자동화·스마트팩토리·AI 도입, 무엇이든 편하게 문의해 주세요.',
    formTitle: '온라인 문의',
    formIntro: '아래 양식을 작성해 주시면 담당자가 영업일 기준 24시간 이내에 답변드립니다.',
    name: '이름 *',
    company: '회사명',
    email: '이메일 *',
    phone: '연락처',
    type: '문의 유형',
    message: '문의 내용 *',
    consent: '개인정보 수집·이용에 동의합니다. (문의 접수 및 답변 목적으로만 사용)',
    submit: '문의 보내기',
    sending: '보내는 중…',
    /** 문의 유형 — 산업 자동화 하위 솔루션 앞말 */
    typeAutomation: (s: string) => `산업 자동화 — ${s}`,
    typeOther: '기타',
    /** 수신 메일 제목 · 보낸 이 이름(관리자가 받는 메일 — 언어를 알 수 있게) */
    mailSubject: '[넥스투 홈페이지] 새 문의가 접수되었습니다',
    mailFrom: '넥스투 웹사이트',
    sentTitle: '문의가 접수되었습니다',
    sentMessage: '남겨 주신 이메일로 영업일 기준 24시간 이내에 답변드리겠습니다. 감사합니다.',
    ok: '확인',
    infoTitle: '연락처',
    infoSubtitle: '언제든 편하게 연락 주세요.',
    phoneLabel: '전화',
    emailLabel: '이메일',
    addressLabel: '오시는 길',
  },

  /** 사업 분야 허브(/business) */
  businessHub: {
    title: '사업 분야',
    description: '넥스투의 사업 분야 — 산업 자동화, 디지털 사이니지(DID), 원격 지원 RemoteSupport.',
    heroTitle: '현장과 화면을 잇는\n소프트웨어 기술',
    heroIntro:
      '공장의 설비를 제어하는 자동화 시스템부터, 여러 곳의 디스플레이를 관리하는 사이니지, 원격으로 기기를 지원하는 RemoteSupport 까지 — 넥스투는 현장에서 검증한 기술로 제품과 서비스를 만듭니다.',
    areasSubtitle: '분야를 눌러 자세한 내용을 확인하세요.',
    ctaTitle: '어떤 분야든 편하게 문의하세요',
    ctaSubtitle: '현장 상황을 알려 주시면 맞는 해법을 제안해 드립니다.',
  },

  /** 사업 분야 상세(/business/{slug}) */
  businessDetail: {
    features: '주요 기능',
    useCases: '이런 곳에서 씁니다',
    others: '다른 사업 분야',
    ctaTitle: (area: string) => `${area} 도입을 검토 중이신가요?`,
    ctaSubtitle: '현장 상황을 알려 주시면 맞는 구성을 제안해 드립니다.',
  },

  /** 산업 자동화 허브(/services) */
  automationHub: {
    heroTitle: '공정을 멈추지 않게,\n현장에 맞춘 자동화',
    heroIntro:
      '사료공장·하수처리장·소각장·일반 공장의 공정 제어와 생산 관리(MES)를 설계·구축하고, 운영·유지보수까지 함께합니다.',
    serviceType: '산업 자동화 시스템 구축·운영',
    solutionsSubtitle: '진단부터 구축·운영까지 — 현장에 필요한 기술을 제공합니다. 각 솔루션의 상세 내용을 확인하세요.',
    industriesSubtitle: '사료 제조를 중심으로, 공정 자동화가 필요한 다양한 현장에 적용합니다.',
    roadmapTitle: '단계적으로 함께 만듭니다.',
    roadmapSubtitle: '효과가 큰 곳부터 한 단계씩 — 단계마다 결과를 확인하며 나아갑니다.',
    casesTitle: '대표 구축 사례',
    whyTitle: '왜 넥스투인가',
    whySubtitle: '설계부터 운영까지, 현장을 멈추지 않게 지원합니다.',
    ctaTitle: '도입을 검토 중이신가요?',
    ctaSubtitle: '현 수준 진단부터 구축까지, 넥스투가 함께 고민하겠습니다.',
  },

  /** 솔루션 상세(/services/{slug}) */
  solution: {
    /** 페이지 제목 "MES — 산업 자동화" */
    pageTitle: (s: string, hub: string) => `${s} — ${hub}`,
    allSolutions: '솔루션 전체 보기',
    challenge: '현장의 과제',
    approachTitle: '넥스투는 이렇게 진행합니다',
    approachSubtitle: '현장 진단부터 안정화까지, 단계마다 결과를 확인하며 나아갑니다.',
    scopeTitle: '주요 범위',
    scopeSubtitle: '넥스투가 제공하는 핵심 항목입니다.',
    outcomes: '기대 효과',
    more: '다른 솔루션',
    ctaTitle: '이 솔루션이 필요하신가요?',
    ctaSubtitle: '현장 진단부터 구축·운영까지, 넥스투가 함께 고민하겠습니다.',
    /** 진행 단계 이름 앞 "n단계 " 떼기(그림 칸에 이름만) */
    stepPrefix: /^\d+단계\s*/,
  },

  // ───────────────────────── 컴포넌트 기본 제목 ─────────────────────────

  sections: {
    businessAreas: '사업 분야',
    businessLinks: '사업 분야 바로가기',
    cases: '산업 자동화 대표 구축 사례',
    valuesTitle: '우리의 가치',
    valuesSubtitle: '넥스투가 일하는 방식입니다.',
    historyTitle: '넥스투의 발자취',
    historySubtitle: '사료 제조 공장의 생산·출하 자동화부터 공공 환경시설까지 — 현장에 남긴 구축 이력입니다.',
    // 2026-12-12 사용자: 실제 구축 사례는 더 많음 → "대표"
    historyCases: '대표 구축 사례',
    /** 연혁 — 설립 항목 */
    historyFounded: '법인 설립',
    historyFoundedDetail: (name: string) => `${name} 설립`,
    /** 연혁 — 같은 고객사 n차 */
    historyRound: (client: string, n: number) => `${client} (${n}차)`,
    industries: '적용 분야',
    featured: '핵심 강점',
    solutions: '솔루션',
    location: '오시는 길',
  },

  /** 오시는 길(LocationMap) */
  location: {
    phone: '전화',
    email: '이메일',
    hq: '본사',
    copy: '주소 복사',
    copied: '복사됨',
    copyFailed: '복사 실패',
    naver: '네이버 지도',
    kakao: '카카오맵',
    mapTitle: (name: string) => `${name} 위치 지도`,
  },

  /** 히어로 슬라이더(문구 본문은 data/hero.ts) */
  heroSlider: {
    label: '넥스투 소개',
    tabs: '슬라이드 선택',
    pause: '자동 넘김 멈춤',
    resume: '자동 넘김 다시 시작',
    remoteBadge: '암호화 연결 · 4대 접속 중',
    linuxServer: 'Linux 서버',
  },

  // ───────────────────────── 그림 속 라벨 ─────────────────────────

  art: {
    cyberAlt: 'AI 칩과 회로, 신경망을 표현한 그림',
    /** 홈 디지털 트윈 */
    twin: {
      cloud: '클라우드',
      analytics: '데이터 분석',
      ai: '인공지능',
      equipment: '생산 설비',
      robotics: '로보틱스',
      gateway: '게이트웨이',
      control: '제어 시스템',
      up: '▲ IoT 수집 신호',
      down: '▼ 최적화 의사결정',
      status: 'DIGITAL TWIN · 실시간 동기화',
    },
    /** 사업 분야 카드 그림 */
    card: {
      utilization: '가동률',
      autoRun: 'RUN · 자동 운전',
      ticker: '오늘의 공지 · 행사 안내 · 날씨 맑음 18℃ · 오늘의 공지 · 행사 안내',
      remoteSession: '원격 세션 · 암호화 연결',
      liveStatus: '실시간 상태',
      anomaly: '이상 감지',
      justNow: '방금 전 · 알림',
      log: '기록',
    },
    /** 산업 자동화 히어로 공장 홀로그램 */
    factory: {
      siloTemp: 'SILO B-2 · 온도',
      normal: '정상',
      mixLine: '배합라인 · 가동률',
      batch: '배치 3/5',
      bulk: '벌크출하',
      loading: '차량 2대 · 상차 중',
      predictive: '예측 정비',
      pellet: '펠렛기 #2 · D-12',
    },
    /** 사업 분야 허브 지도(HubVisual) — 없음(라벨은 데이터) */
    /** MES 화면 */
    mes: {
      status: { done: '완료', run: '진행', wait: '대기' },
      title: '통합 운영 현황',
      site: '사료 1공장',
      target: '금일 목표',
      produced: '금일 생산',
      rate: '달성률',
      running: '설비 가동',
      units: '대',
      production: '생산 현황',
      cols: ['상태', '제품명', '목표량', '생산량'],
      equipment: '설비 가동 현황',
      check: '점검',
      stock: '벌크 재고',
      shipped: '출하 완료 · 계근 연동',
      /** 요일(일~토) — 화면 시계 */
      days: ['일', '월', '화', '수', '목', '금', '토'],
    },
    /** 사이니지 화면 */
    signage: {
      location: '본사 1층 로비',
      weather: '맑음 · 미세먼지 좋음',
      fx: '환율',
      fxBase: '매매기준',
      notice: '공지',
      elevatorWeather: '12° 맑음',
      ticket: '번호표',
      /** "3번 창구" — 숫자 앞·뒤 글자(언어마다 어순이 달라 둘로) */
      deskPrefix: '',
      deskSuffix: '번 창구',
      /** "대기 4명" — 숫자 앞·뒤 글자 */
      waitPrefix: '대기 ',
      waitSuffix: '명',
      devices: '단말 128대 · 정상 128',
      schedule: '광고판 · 로비 · 엘리베이터 · 매장 — 예약 송출 6건',
      days: ['일', '월', '화', '수', '목', '금', '토'],
    },
    /** 왜 넥스투(원격 유지보수 장면) */
    why: {
      toastTitle: '원격 점검 완료',
      toastSub: '현장 방문 없이 조치',
    },
    /** 솔루션 상세 "현장의 과제" 장면 */
    challenge: {
      dataCards: { LOGBOOK: '수기 일지', EXCEL: '엑셀', PLC: '설비', QC: '품질', SHIP: '출하' },
      manual: '수작업',
      autoLine: '자동 라인',
    },
  },
};

export type UiDict = typeof ko;
