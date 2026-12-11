/**
 * "현장의 과제" 모니터 장면 공통 값 — 모든 장면(ChallengeSignal · Line · Data · Roadmap)이 같은 화면 크기를 쓴다.
 * 값을 바꾸면 모든 장면의 비율·격자가 함께 바뀐다(장면마다 따로 고치지 않게).
 */

/** 장면 SVG 화면 크기(viewBox) */
export const SCENE_W = 560;
export const SCENE_H = 220;

/** 배경 격자 간격 */
export const SCENE_GRID = 28;

/** 장면 공통 색 — BEFORE(문제 상태) · 중립 하늘색(전환/NEXTO) */
export const SCENE_COLOR = {
  /** 문제 상태 — 주황 → 장미색 */
  warn: '#fbbf24',
  bad: '#fb7185',
  /** 전환 · 꼬리표 · 격자 */
  sky: '#7dd3fc',
  skyLight: '#e0f2fe',
  /** 정상 상태 점(LIVE 등) */
  ok: '#34d399',
} as const;

/**
 * 시작~끝 구간을 n칸으로 나눈 값 목록(양 끝 포함하지 않음) — 격자선 위치 계산용
 * @param size  전체 길이
 * @param step  간격
 */
export const gridLines = (size: number, step: number): number[] =>
  Array.from({ length: Math.floor(size / step) }, (_, i) => (i + 1) * step);

/**
 * 모든 장면 컴포넌트가 받는 값(같은 모양이어야 ServiceChallenge 가 표에서 골라 그대로 넘길 수 있다)
 * @prop tone   [진한, 밝은] 서비스 대표 색
 * @prop steps  진행 단계 이름(roadmap 장면만 씀 — 나머지 장면은 무시)
 */
export interface SceneProps {
  tone: [string, string];
  steps?: string[];
}
