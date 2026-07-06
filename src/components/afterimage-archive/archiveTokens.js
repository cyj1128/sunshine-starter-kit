/**
 * AFTERIMAGE PRESS Archive 디자인/모션 토큰
 *
 * 원천: FABLE_BUILD_PACK/05_MOTION_TOKENS.json, 06_DESIGN_TOKENS.json
 * 컴포넌트는 값을 직접 하드코딩하지 않고 반드시 이 모듈을 참조한다.
 */
import designTokens from '../../data/afterimage/designTokens.json';
import motionTokens from '../../data/afterimage/motionTokens.json';

export const colors = designTokens.colors;
export const typography = designTokens.typography;
export const radii = designTokens.radii;
export const shadows = designTokens.shadow;
export const layout = designTokens.layout;

export const durations = motionTokens.durations;
export const easing = motionTokens.easing;
export const transforms = motionTokens.transforms;

/** 오브젝트별 opening 애니메이션 길이 (ms) */
export const openingDurations = {
  'book': durations.openMedium,
  'film': durations.openFast,
  'blueprint-case': durations.openMedium,
  'envelope': durations.openMedium,
  'map-tube': durations.openSlow,
  'frame': durations.openMedium,
};

/** 프로젝트 공용 폰트 스택 (AfterimagePressPage 와 동일 변수 사용) */
export const fonts = {
  display: 'var(--font-display, "Cormorant Garamond", Georgia, serif)',
  body: 'var(--font-body, "IBM Plex Sans", "Helvetica Neue", sans-serif)',
  mono: 'var(--font-mono, "IBM Plex Mono", ui-monospace, monospace)',
};

/** 아카이브 공용 메타 텍스트 스타일 (mono, uppercase) */
export const metaTextSx = {
  fontFamily: fonts.mono,
  fontSize: '0.64rem',
  fontWeight: 500,
  lineHeight: 1.4,
  letterSpacing: '0.09em',
  textTransform: 'uppercase',
  fontVariantNumeric: 'tabular-nums',
};
