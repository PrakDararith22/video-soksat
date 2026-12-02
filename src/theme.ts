import {FONT_KH, FONT_LATIN} from './lib/fonts';

/**
 * Soksat brand tokens (from App/design). The video adds a small set of
 * luminance-shifted variants because the app's teal (#006A67) is too dark to
 * glow on a near-black stage — every variant is derived from the same hue.
 */
export const C = {
  navy: '#000B58',
  navyDeep: '#02051C',
  navyStage: '#040A33',
  navyMid: '#001448',
  teal: '#006A67',
  tealBright: '#1FC8BE',
  tealSoft: '#79EDE4',
  tealDim: '#0E4B4A',
  cream: '#FFF4B7',
  creamDim: '#C9BF8F',
  white: '#FFFFFF',

  // app surfaces
  canvas: '#F8F8F8',
  panel: '#FFFFFF',
  sunken: '#F0F0F0',
  rule: '#D9D9D9',
  ruleSoft: '#EAEAEA',
  ink: '#171717',
  inkSoft: '#404040',
  muted: '#737373',
  gray300: '#BFBFBF',
  gray400: '#999999',

  success: '#16A34A',
  successTint: '#E8F5EC',
  successText: '#166534',
  warn: '#F59E0B',
  warnTint: '#FEF3C7',
  warnText: '#92400E',
  error: '#DC2626',
  errorTint: '#FEE2E2',
  errorText: '#B91C1C',
  tealTint: '#E3F1F0',
  tealText: '#005350',
  navyText: '#003161',
  navyTint: '#E3EAF4',
} as const;

export const SANS = `"${FONT_KH}", "Noto Sans Khmer", system-ui, sans-serif`;
export const NUM = `"${FONT_LATIN}", "Space Grotesk", "Noto Sans Khmer", sans-serif`;

/** Video canvas. */
export const W = 1920;
export const H = 1080;

export const GRAD = {
  stage: `radial-gradient(120% 90% at 50% 40%, #0A1560 0%, #03081F 45%, #01030D 100%)`,
  stageWarm: `radial-gradient(100% 80% at 50% 55%, #0B2A4A 0%, #03102E 50%, #01030D 100%)`,
};
