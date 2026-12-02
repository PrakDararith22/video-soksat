import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {FONT_ARCHIVO, FONT_KH, FONT_LATIN} from './fonts';
import {LogoMark} from '../components/Logo';
import {progress, springIn, SPRING_SNAPPY, SPRING_SOFT} from './anim';

/** Shared art-direction palette (fixed brand colours, not theme-dependent). */
export const PAL = {
  paper: '#FAF3E1',
  paper2: '#F3EFE2',
  card: '#FFFDF7',
  ink: '#000B58',
  ink2: '#12305F',
  teal: '#5B8F86',
  tealDeep: '#2F6F68',
  slate: '#7E93A8',
  ochre: '#B9853F',
  olive: '#5E6B42',
  signal: '#D64535',
  stage: '#040819',
  cream: '#FFF4B7',
  bone: '#FDF8EA',
  sage: '#B9C7A8',
} as const;

export const KH = `"${FONT_KH}", "Noto Sans Khmer", sans-serif`;
export const GROTESK = `"${FONT_LATIN}", "Space Grotesk", sans-serif`;
export const ARCHIVO = `"${FONT_ARCHIVO}", "Archivo", sans-serif`;

const GRAIN_SVG =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='220' height='220'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.55'/%3E%3C/svg%3E\")";

export const PaperGrain: React.FC<{opacity?: number}> = ({opacity = 0.16}) => (
  <AbsoluteFill
    style={{
      pointerEvents: 'none',
      zIndex: 60,
      backgroundImage: GRAIN_SVG,
      backgroundSize: '220px 220px',
      mixBlendMode: 'multiply',
      opacity,
    }}
  />
);

export const DarkGrain: React.FC<{opacity?: number}> = ({opacity = 0.13}) => (
  <AbsoluteFill
    style={{
      pointerEvents: 'none',
      zIndex: 60,
      backgroundImage: GRAIN_SVG,
      backgroundSize: '220px 220px',
      mixBlendMode: 'overlay',
      opacity,
    }}
  />
);

export const WarmVignette: React.FC<{strength?: number}> = ({strength = 0.55}) => (
  <AbsoluteFill
    style={{
      pointerEvents: 'none',
      zIndex: 55,
      background: `radial-gradient(76% 68% at 50% 44%, rgba(0,0,0,0) 42%, rgba(74,48,16,${0.14 * strength}) 78%, rgba(42,28,9,${0.32 * strength}) 100%)`,
    }}
  />
);

export const PlateVignette: React.FC<{strength?: number}> = ({strength = 0.6}) => (
  <AbsoluteFill
    style={{
      pointerEvents: 'none',
      zIndex: 55,
      background: `radial-gradient(80% 72% at 50% 46%, rgba(0,0,0,0) 46%, rgba(20,16,6,${0.22 * strength}) 100%)`,
    }}
  />
);

/** Text that springs up into place. Khmer-safe: no clipping masks. */
export const SpringText: React.FC<{
  start: number;
  children: React.ReactNode;
  style?: React.CSSProperties;
  y?: number;
  x?: number;
  blur?: number;
  snappy?: boolean;
  opacityDuration?: number;
}> = ({start, children, style, y = 44, x = 0, blur = 7, snappy, opacityDuration = 20}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const p = springIn(frame, fps, start, snappy ? SPRING_SNAPPY : SPRING_SOFT);
  const o = progress(frame, start, opacityDuration);
  return (
    <div
      style={{
        opacity: o,
        transform: `translate(${(1 - p) * x}px, ${(1 - p) * y}px)`,
        filter: blur > 0 ? `blur(${(1 - o) * blur}px)` : undefined,
        willChange: 'transform, opacity',
        ...style,
      }}
    >
      {children}
    </div>
  );
};

export const HairRule: React.FC<{
  start: number;
  color?: string;
  width?: number | string;
  height?: number;
  style?: React.CSSProperties;
}> = ({start, color = 'rgba(0,11,88,0.22)', width = '100%', height = 1, style}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const p = springIn(frame, fps, start, SPRING_SOFT);
  return (
    <div
      style={{
        width,
        height,
        background: color,
        transform: `scaleX(${p})`,
        transformOrigin: 'left center',
        ...style,
      }}
    />
  );
};

export const PulseDot: React.FC<{
  frame: number;
  size?: number;
  color?: string;
  style?: React.CSSProperties;
}> = ({frame, size = 9, color = PAL.signal, style}) => {
  const pulse = 0.55 + 0.45 * Math.sin(frame * 0.18);
  return (
    <span
      style={{
        display: 'inline-block',
        width: size,
        height: size,
        borderRadius: 999,
        background: color,
        opacity: pulse,
        boxShadow: `0 0 ${size * 1.4}px ${color}`,
        flexShrink: 0,
        ...style,
      }}
    />
  );
};

export const BrandCorner: React.FC<{
  start: number;
  color: string;
  wordColor: string;
  size?: number;
  label?: string;
  style?: React.CSSProperties;
}> = ({start, color, wordColor, size = 34, label = 'SOKSAT', style}) => (
  <SpringText start={start} style={{display: 'flex', alignItems: 'center', gap: 13, ...style}}>
    <LogoMark size={size} color={color} />
    <span
      style={{
        fontFamily: ARCHIVO,
        fontWeight: 800,
        fontSize: 21,
        letterSpacing: '0.16em',
        color: wordColor,
        lineHeight: 1,
      }}
    >
      {label}
    </span>
  </SpringText>
);

/** Large headline lines used by every direction. */
export const HeadlineKh: React.FC<{
  start: number;
  fontSize: number;
  color: string;
  secondColor?: string;
  lineHeight?: number;
  weight?: number;
  letterSpacing?: string;
  style?: React.CSSProperties;
  secondStyle?: React.CSSProperties;
}> = ({start, fontSize, color, secondColor, lineHeight = 1.48, weight = 800, letterSpacing = '-0.005em', style, secondStyle}) => (
  <div style={{fontFamily: KH, fontWeight: weight, fontSize, lineHeight, letterSpacing, color, ...style}}>
    <SpringText start={start} y={64} blur={9}>
      ដឹងមុនពេល
    </SpringText>
    <SpringText start={start + 24} y={64} blur={9} style={{color: secondColor ?? color, ...secondStyle}}>
      យឺតពេល
    </SpringText>
  </div>
);
