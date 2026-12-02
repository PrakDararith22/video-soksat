import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, NUM, SANS} from '../theme';
import {
  CursorKey,
  cursorAt,
  khmerNum,
  progress,
  SPRING_POP,
  SPRING_SNAPPY,
  SPRING_SOFT,
  springIn,
} from '../lib/anim';

/* ------------------------------------------------------------------ */
/* Stage overlays                                                      */
/* ------------------------------------------------------------------ */

const GRAIN_SVG =
  "<svg xmlns='http://www.w3.org/2000/svg' width='240' height='240'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/><feColorMatrix type='saturate' values='0'/></filter><rect width='100%' height='100%' filter='url(%23n)' opacity='0.5'/></svg>";

export const Grain: React.FC<{opacity?: number}> = ({opacity = 0.05}) => (
  <AbsoluteFill
    style={{
      pointerEvents: 'none',
      opacity,
      mixBlendMode: 'overlay',
      backgroundImage: `url("data:image/svg+xml;utf8,${GRAIN_SVG}")`,
      backgroundSize: '240px 240px',
    }}
  />
);

export const Vignette: React.FC<{strength?: number}> = ({strength = 0.62}) => (
  <AbsoluteFill
    style={{
      pointerEvents: 'none',
      background: `radial-gradient(75% 65% at 50% 48%, rgba(0,0,0,0) 40%, rgba(0,0,0,${strength * 0.35}) 72%, rgba(0,0,0,${strength}) 100%)`,
    }}
  />
);

/** Letterbox-safe thin frame used by both videos. */
export const StageFrame: React.FC<{color?: string; opacity?: number}> = ({
  color = C.tealBright,
  opacity = 0.16,
}) => (
  <AbsoluteFill style={{pointerEvents: 'none'}}>
    <div
      style={{
        position: 'absolute',
        inset: 34,
        border: `1px solid ${color}`,
        opacity,
        borderRadius: 6,
      }}
    />
    <div
      style={{
        position: 'absolute',
        left: 34,
        top: 34,
        width: 64,
        height: 64,
        borderLeft: `2px solid ${color}`,
        borderTop: `2px solid ${color}`,
        opacity: opacity * 2,
      }}
    />
    <div
      style={{
        position: 'absolute',
        right: 34,
        bottom: 34,
        width: 64,
        height: 64,
        borderRight: `2px solid ${color}`,
        borderBottom: `2px solid ${color}`,
        opacity: opacity * 2,
      }}
    />
  </AbsoluteFill>
);

/* ------------------------------------------------------------------ */
/* Text animation                                                      */
/* ------------------------------------------------------------------ */

export const Reveal: React.FC<{
  start: number;
  children: React.ReactNode;
  style?: React.CSSProperties;
  y?: number;
  x?: number;
  blur?: number;
  duration?: number;
  snappy?: boolean;
}> = ({start, children, style, y = 34, x = 0, blur = 8, duration = 22, snappy}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const p = springIn(frame, fps, start, snappy ? SPRING_SNAPPY : SPRING_SOFT);
  const o = progress(frame, start, duration);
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

/** Word-by-word kinetic entrance. Khmer-safe: no clipping masks. */
export const WordReveal: React.FC<{
  text: string;
  start: number;
  step?: number;
  style?: React.CSSProperties;
  wordStyle?: React.CSSProperties;
  blur?: number;
  rise?: number;
}> = ({text, start, step = 3, style, wordStyle, blur = 10, rise = 46}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const words = text.split(' ');
  return (
    <div style={{display: 'flex', flexWrap: 'wrap', ...style}}>
      {words.map((word, i) => {
        const p = springIn(frame, fps, start + i * step, SPRING_SNAPPY);
        const o = progress(frame, start + i * step, 16);
        return (
          <span
            key={`${word}-${i}`}
            style={{
              display: 'inline-block',
              opacity: o,
              transform: `translateY(${(1 - p) * rise}px) rotate(${(1 - p) * 2}deg)`,
              filter: `blur(${(1 - o) * blur}px)`,
              marginRight: '0.28em',
              ...wordStyle,
            }}
          >
            {word}
          </span>
        );
      })}
    </div>
  );
};

export const Counter: React.FC<{
  to: number;
  start: number;
  duration?: number;
  from?: number;
  khmer?: boolean;
  decimals?: number;
  style?: React.CSSProperties;
  suffix?: React.ReactNode;
  prefix?: React.ReactNode;
}> = ({to, start, duration = 44, from = 0, khmer, decimals = 0, style, suffix, prefix}) => {
  const frame = useCurrentFrame();
  const p = progress(frame, start, duration);
  const value = from + (to - from) * p;
  const rendered = decimals > 0 ? value.toFixed(decimals) : String(Math.round(value));
  return (
    <span style={{fontVariantNumeric: 'tabular-nums', ...style}}>
      {prefix}
      {khmer ? khmerNum(rendered) : rendered}
      {suffix}
    </span>
  );
};

/** Small tracked kicker line. */
export const Kicker: React.FC<{
  children: React.ReactNode;
  color?: string;
  style?: React.CSSProperties;
}> = ({children, color = C.tealBright, style}) => (
  <div
    style={{
      display: 'flex',
      alignItems: 'center',
      gap: 14,
      fontFamily: SANS,
      fontSize: 26,
      fontWeight: 600,
      letterSpacing: '0.16em',
      color,
      textTransform: 'uppercase',
      ...style,
    }}
  >
    <span style={{width: 44, height: 2, background: color, opacity: 0.8, display: 'inline-block'}} />
    {children}
  </div>
);

/* ------------------------------------------------------------------ */
/* Cursor & callouts                                                   */
/* ------------------------------------------------------------------ */

export const Cursor: React.FC<{
  frame: number;
  keys: CursorKey[];
  fade: {inAt: number; outAt: number};
  color?: string;
  tint?: string;
  scale?: number;
}> = ({frame, keys, fade, color = '#FFFFFF', tint = C.tealBright, scale = 1}) => {
  const state = cursorAt(frame, keys, fade);
  if (state.visible <= 0.001) return null;
  return (
    <div
      style={{
        position: 'absolute',
        left: state.x,
        top: state.y,
        opacity: state.visible,
        transform: `scale(${scale * (1 - state.click * 0.1)})`,
        transformOrigin: '2px 2px',
        zIndex: 50,
        filter: 'drop-shadow(0 6px 10px rgba(0,0,0,0.35))',
      }}
    >
      <svg width={32} height={40} viewBox="0 0 24 30" style={{display: 'block'}}>
        <path
          d="M3 1.6 L21 16.3 L12.7 17.9 L16.4 26.4 L12 28.4 L8.2 19.7 L3 24.4 Z"
          fill={color}
          stroke="rgba(0,0,0,0.28)"
          strokeWidth="1.1"
          strokeLinejoin="round"
        />
      </svg>
      {state.click > 0 ? (
        <div
          style={{
            position: 'absolute',
            left: 2,
            top: 2,
            width: 58,
            height: 58,
            marginLeft: -29,
            marginTop: -29,
            borderRadius: 999,
            border: `2px solid ${tint}`,
            opacity: 1 - state.click,
            transform: `scale(${0.35 + state.click * 1.5})`,
          }}
        />
      ) : null}
    </div>
  );
};

/** Pulsing anchor ring + label pill, connected by a hairline. */
export const Callout: React.FC<{
  frame: number;
  start: number;
  x: number;
  y: number;
  label: string;
  sub?: string;
  dir?: 'right' | 'left';
  accent?: string;
  tone?: 'dark' | 'light';
  width?: number;
}> = ({frame, start, x, y, label, sub, dir = 'right', accent = C.tealBright, tone = 'dark', width = 320}) => {
  const {fps} = useVideoConfig();
  const p = springIn(frame, fps, start, SPRING_SNAPPY);
  const pulse = (frame - start) / 46;
  const ring = pulse > 0 ? (pulse % 1) : 0;
  const dark = tone === 'dark';

  const card = (
    <div
      style={{
        width,
        background: dark ? 'rgba(4,10,42,0.82)' : 'rgba(255,255,255,0.96)',
        border: `1px solid ${dark ? 'rgba(121,237,228,0.35)' : C.rule}`,
        borderRadius: 12,
        padding: '14px 20px',
        boxShadow: dark ? `0 18px 40px rgba(0,0,0,0.45), 0 0 0 1px rgba(121,237,228,0.06)` : '0 14px 30px rgba(0,0,0,0.16)',
        backdropFilter: 'blur(10px)',
        opacity: p,
        transform: `translateY(${(1 - p) * 14}px)`,
      }}
    >
      <div style={{fontFamily: SANS, fontSize: 26, fontWeight: 700, color: dark ? C.white : C.navy, lineHeight: 1.45}}>
        {label}
      </div>
      {sub ? (
        <div
          style={{
            fontFamily: SANS,
            fontSize: 18,
            color: dark ? 'rgba(255,255,255,0.6)' : C.muted,
            marginTop: 2,
            lineHeight: 1.5,
          }}
        >
          {sub}
        </div>
      ) : null}
    </div>
  );

  return (
    <div style={{position: 'absolute', left: x, top: y, zIndex: 40}}>
      <div style={{position: 'absolute', left: -6, top: -6}}>
        <div
          style={{
            width: 12,
            height: 12,
            borderRadius: 999,
            background: accent,
            boxShadow: `0 0 16px ${accent}`,
          }}
        />
        <div
          style={{
            position: 'absolute',
            left: -13,
            top: -13,
            width: 38,
            height: 38,
            borderRadius: 999,
            border: `1.5px solid ${accent}`,
            opacity: (1 - ring) * 0.7 * p,
            transform: `scale(${0.4 + ring * 1.4})`,
          }}
        />
      </div>
      <div
        style={{
          position: 'absolute',
          top: 0,
          [dir === 'right' ? 'left' : 'right']: 0,
          display: 'flex',
          alignItems: 'center',
          flexDirection: dir === 'right' ? 'row' : 'row-reverse',
          transform: dir === 'right' ? 'none' : 'none',
        }}
      >
        <div
          style={{
            width: 64 * p,
            height: 1.5,
            background: `linear-gradient(${dir === 'right' ? '90deg' : '270deg'}, ${accent}, rgba(121,237,228,0.15))`,
            margin: dir === 'right' ? '0 0 0 6px' : '0 6px 0 0',
          }}
        />
        <div style={{margin: dir === 'right' ? '0 0 0 4px' : '0 4px 0 0', transform: `translateY(${-8}px)`}}>{card}</div>
      </div>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* Chart                                                               */
/* ------------------------------------------------------------------ */

export type ChartPoint = {x: string; y: number};

export const LineChart: React.FC<{
  width: number;
  height: number;
  data: number[];
  labels?: string[];
  draw: number; // 0..1
  color?: string;
  threshold?: number;
  thresholdLabel?: string;
  min?: number;
  max?: number;
  gridLines?: number;
  axisColor?: string;
  labelColor?: string;
  fillOpacity?: number;
  strokeWidth?: number;
  highlight?: {value: number; label: string; opacity: number};
}> = ({
  width,
  height,
  data,
  labels,
  draw,
  color = C.teal,
  threshold,
  thresholdLabel,
  min: minProp,
  max: maxProp,
  gridLines = 4,
  axisColor = C.ruleSoft,
  labelColor = C.gray400,
  fillOpacity = 0.14,
  strokeWidth = 3,
  highlight,
}) => {
  const pad = {l: 46, r: 18, t: 20, b: 34};
  const innerW = width - pad.l - pad.r;
  const innerH = height - pad.t - pad.b;

  const values = threshold !== undefined ? [...data, threshold] : data;
  const rawMin = minProp ?? Math.min(...values);
  const rawMax = maxProp ?? Math.max(...values);
  const span = Math.max(0.0001, rawMax - rawMin);
  const lo = rawMin - span * 0.15;
  const hi = rawMax + span * 0.18;

  const px = (i: number) => pad.l + (i / Math.max(1, data.length - 1)) * innerW;
  const py = (v: number) => pad.t + innerH - ((v - lo) / (hi - lo)) * innerH;

  const points = data.map((v, i) => [px(i), py(v)] as const);
  const path = points.map(([x, y], i) => `${i === 0 ? 'M' : 'L'}${x.toFixed(1)} ${y.toFixed(1)}`).join(' ');
  const area = `${path} L ${px(data.length - 1).toFixed(1)} ${pad.t + innerH} L ${pad.l} ${pad.t + innerH} Z`;

  let length = 0;
  for (let i = 1; i < points.length; i++) {
    length += Math.hypot(points[i][0] - points[i - 1][0], points[i][1] - points[i - 1][1]);
  }

  const grid = Array.from({length: gridLines + 1}, (_, i) => {
    const v = lo + ((hi - lo) * i) / gridLines;
    return {v, y: py(v)};
  });

  return (
    <svg width={width} height={height} style={{display: 'block', overflow: 'visible'}}>
      {grid.map((g, i) => (
        <g key={i}>
          <line x1={pad.l} x2={width - pad.r} y1={g.y} y2={g.y} stroke={axisColor} strokeWidth={1} />
          <text
            x={pad.l - 10}
            y={g.y + 4}
            textAnchor="end"
            fontFamily={NUM}
            fontSize={12}
            fill={labelColor}
          >
            {g.v.toFixed(0)}
          </text>
        </g>
      ))}

      {threshold !== undefined ? (
        <g>
          <line
            x1={pad.l}
            x2={width - pad.r}
            y1={py(threshold)}
            y2={py(threshold)}
            stroke={C.error}
            strokeWidth={1.6}
            strokeDasharray="7 6"
            opacity={0.85}
          />
          {thresholdLabel ? (
            <text x={pad.l + 8} y={py(threshold) - 8} fontFamily={SANS} fontSize={12} fill={C.error}>
              {thresholdLabel}
            </text>
          ) : null}
        </g>
      ) : null}

      <path d={area} fill={color} opacity={fillOpacity * draw} />
      <path
        d={path}
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray={`${length} ${length}`}
        strokeDashoffset={length * (1 - draw)}
      />

      {labels
        ? labels.map((label, i) =>
            label ? (
              <text
                key={i}
                x={px(i)}
                y={height - 8}
                textAnchor="middle"
                fontFamily={NUM}
                fontSize={12}
                fill={labelColor}
              >
                {label}
              </text>
            ) : null,
          )
        : null}

      {highlight && highlight.opacity > 0 ? (
        <g opacity={highlight.opacity}>
          <circle
            cx={px(data.length - 1)}
            cy={py(highlight.value)}
            r={13}
            fill="none"
            stroke={C.error}
            strokeWidth={1.5}
            opacity={0.45}
          />
          <circle cx={px(data.length - 1)} cy={py(highlight.value)} r={6} fill={C.error} />
          <rect
            x={px(data.length - 1) - 96}
            y={py(highlight.value) - 42}
            width={88}
            height={26}
            rx={6}
            fill={C.error}
          />
          <text
            x={px(data.length - 1) - 52}
            y={py(highlight.value) - 24}
            textAnchor="middle"
            fontFamily={NUM}
            fontSize={13}
            fontWeight={600}
            fill={C.white}
          >
            {highlight.label}
          </text>
        </g>
      ) : null}
    </svg>
  );
};

/* ------------------------------------------------------------------ */
/* Panels, chips, KPI                                                  */
/* ------------------------------------------------------------------ */

export const Panel: React.FC<{
  children: React.ReactNode;
  style?: React.CSSProperties;
  padding?: number;
}> = ({children, style, padding = 20}) => (
  <div
    style={{
      background: C.panel,
      border: `1px solid ${C.rule}`,
      borderRadius: 12,
      padding,
      boxShadow: '0 2px 12px rgba(0,0,0,0.05)',
      ...style,
    }}
  >
    {children}
  </div>
);

export const Chip: React.FC<{
  bg: string;
  fg: string;
  dot?: string;
  children: React.ReactNode;
  style?: React.CSSProperties;
}> = ({bg, fg, dot, children, style}) => (
  <span
    style={{
      display: 'inline-flex',
      alignItems: 'center',
      gap: 7,
      background: bg,
      color: fg,
      borderRadius: 999,
      padding: '5px 12px',
      fontFamily: SANS,
      fontSize: 13,
      fontWeight: 500,
      lineHeight: 1.4,
      whiteSpace: 'nowrap',
      ...style,
    }}
  >
    {dot ? <span style={{width: 7, height: 7, borderRadius: 999, background: dot}} /> : null}
    {children}
  </span>
);

export const ProgressBar: React.FC<{
  value: number; // 0..1
  color?: string;
  width?: number;
  height?: number;
}> = ({value, color = C.success, width = 90, height = 6}) => (
  <div style={{display: 'flex', alignItems: 'center', gap: 8}}>
    <div style={{width, height, borderRadius: 999, background: C.sunken, overflow: 'hidden'}}>
      <div style={{width: `${Math.min(1, Math.max(0, value)) * 100}%`, height, background: color, borderRadius: 999}} />
    </div>
  </div>
);

/** Golden-angle decimal heading for the metric strip. */
export const MetricBlock: React.FC<{
  label: string;
  value: React.ReactNode;
  sub?: string;
  color?: string;
  style?: React.CSSProperties;
}> = ({label, value, sub, color = C.cream, style}) => (
  <div style={{display: 'flex', flexDirection: 'column', gap: 6, ...style}}>
    <span style={{fontFamily: SANS, fontSize: 24, fontWeight: 500, color: 'rgba(255,255,255,0.55)', lineHeight: 1.5}}>
      {label}
    </span>
    <span style={{fontFamily: NUM, fontSize: 76, fontWeight: 700, color, lineHeight: 1, letterSpacing: '-0.02em'}}>
      {value}
    </span>
    {sub ? (
      <span style={{fontFamily: SANS, fontSize: 20, color: 'rgba(255,255,255,0.45)', lineHeight: 1.5}}>{sub}</span>
    ) : null}
  </div>
);
