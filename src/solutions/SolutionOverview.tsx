import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {Counter} from '../components/ui';
import {LogoMark} from '../components/Logo';
import {progress, rand, springIn, SPRING_SNAPPY, SPRING_SOFT} from '../lib/anim';
import {
  ARCHIVO,
  GROTESK,
  HairRule,
  KH,
  PAL,
  PaperGrain,
  SpringText,
  WarmVignette,
} from '../lib/paper';

/**
 * Solution Overview — slide 7.
 * The sensing stack, not the app: collar (IMU + temperature) and weigh station
 * (load cells → weight) feeding one insight layer. 30s, silent, 16:9.
 *
 * Structure: title → collar → weigh station → signal-to-insight map → quote.
 * Everything is frame-derived; no useFrame, no CSS animation.
 */

const INK_BODY = '#46505F';
const INK_LABEL = '#6B7280';
const RULE = 'rgba(0,11,88,0.12)';

const win = (frame: number, inStart: number, inDur: number, outStart: number, outDur: number) =>
  Math.min(progress(frame, inStart, inDur), 1 - progress(frame, outStart, outDur));

const CHAPTERS = [
  {n: '01', kh: 'ខ្សែក', from: 198, to: 660},
  {n: '02', kh: 'ស្ថានីយ', from: 660, to: 1124},
  {n: '03', kh: 'ការតភ្ជាប់', from: 1124, to: 1602},
  {n: '04', kh: 'សកម្មភាព', from: 1602, to: 2048},
];

/* ------------------------------------------------------------------ */
/* Glyphs                                                              */
/* ------------------------------------------------------------------ */

type GlyphName = 'activity' | 'temp' | 'scale' | 'heart' | 'growth' | 'cycle' | 'alert';

const GLYPH_PATHS: Record<GlyphName, React.ReactNode> = {
  activity: <path d="M2 12h4.2L9 4.5l4.2 15L16 12h6" />,
  temp: (
    <>
      <path d="M10 13.8V5.5a2 2 0 1 1 4 0v8.3a4.2 4.2 0 1 1-4 0Z" />
      <path d="M12 9.5v7" />
    </>
  ),
  scale: (
    <>
      <path d="M2.5 18.5h19" />
      <path d="M5 18.5v-4.8h14v4.8" />
      <path d="M8.5 13.7V9h7v4.7" />
      <path d="M17.5 9V5.6h3" />
    </>
  ),
  heart: <path d="M12 20.2s-7.4-4.6-7.4-10A4.3 4.3 0 0 1 12 7.1a4.3 4.3 0 0 1 7.4 3.1c0 5.4-7.4 10-7.4 10Z" />,
  growth: (
    <>
      <path d="M3 18l5.2-5.4 3.8 3L20 7" />
      <path d="M15.5 7H20v4.5" />
    </>
  ),
  alert: (
    <>
      <path d="M12 3 22 20H2L12 3Z" />
      <path d="M12 9v5" />
      <path d="M12 17h.01" />
    </>
  ),
  cycle: (
    <>
      <path d="M4.2 12a7.8 7.8 0 0 1 13.2-5.6" />
      <path d="M17.4 3.2v3.4H14" />
      <path d="M19.8 12a7.8 7.8 0 0 1-13.2 5.6" />
      <path d="M6.6 20.8v-3.4H10" />
    </>
  ),
};

const Glyph: React.FC<{name: GlyphName; size?: number; color?: string; strokeWidth?: number}> = ({
  name,
  size = 24,
  color = PAL.tealDeep,
  strokeWidth = 1.6,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke={color}
    strokeWidth={strokeWidth}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    style={{display: 'block', flexShrink: 0}}
  >
    {GLYPH_PATHS[name]}
  </svg>
);

/* ------------------------------------------------------------------ */
/* 2D — cow + weigh platform                                           */
/* ------------------------------------------------------------------ */

const CowIllustration: React.FC<{frame: number; walking?: boolean; live?: boolean}> = ({frame, walking = false, live = false}) => {
  const tailA = Math.sin(frame * (walking ? 0.085 : 0.05)) * 7;
  const led = 0.45 + 0.55 * Math.max(0, Math.sin(frame * 0.22));
  const breath = Math.sin(frame * 0.045);
  const step = walking ? Math.sin(frame * 0.16) : 0;
  const bodyLift = breath * 1.6 + (walking ? Math.abs(step) * 1.4 : 0);
  const headBob = Math.sin(frame * 0.045 + 0.7) * 1.8;
  const headTilt = Math.sin(frame * 0.02) * 0.9;
  const blinkPhase = frame % 260;
  const blink = blinkPhase < 9 ? 1 - Math.abs(blinkPhase - 4.5) / 4.5 : 0;
  const earFlick = Math.pow(Math.max(0, Math.sin(frame * 0.021 - 0.4)), 14);
  const earAngle = -13 * earFlick;
  const stroke = PAL.ink;
  const bodyFill = PAL.paper2;
  const snoutFill = PAL.bone;
  const spots = PAL.teal;

  return (
    <svg width="100%" viewBox="0 0 520 360" style={{overflow: 'visible', display: 'block'}}>
      {/* contact shadows */}
      {[111, 165, 331, 385].map((cx) => (
        <ellipse key={cx} cx={cx} cy={334} rx={26} ry={5} fill="rgba(0,11,88,0.10)" />
      ))}
      {/* legs: walk cycle in chapter 01, planted on the scale in 02 */}
      {[
        {x: 98, phase: 1, fill: '#E7DFC9'},
        {x: 152, phase: -1, fill: bodyFill},
        {x: 318, phase: -1, fill: '#E7DFC9'},
        {x: 372, phase: 1, fill: bodyFill},
      ].map((leg) => (
        <g key={leg.x} transform={`rotate(${step * 5 * leg.phase} ${leg.x + 13} 252)`}>
          <rect x={leg.x} y={252} width={26} height={80} rx={12} fill={leg.fill} stroke={stroke} strokeWidth={2.4} />
        </g>
      ))}

      <g transform={`translate(0 ${bodyLift})`}>
        {/* tail */}
        <g transform={`rotate(${tailA} 84 148)`}>
          <path d="M84 148 C52 168 44 218 56 258" stroke={stroke} strokeWidth={7} strokeLinecap="round" fill="none" />
          <ellipse cx={57} cy={266} rx={12} ry={17} fill={spots} stroke={stroke} strokeWidth={2.2} />
        </g>
        {/* body */}
        <rect x={60} y={118} width={380} height={156} rx={78} fill={bodyFill} stroke={stroke} strokeWidth={2.8} />
        {/* spots */}
        <ellipse cx={172} cy={172} rx={44} ry={30} fill={spots} transform="rotate(-8 172 172)" />
        <ellipse cx={268} cy={224} rx={48} ry={32} fill={spots} transform="rotate(6 268 224)" />
        <ellipse cx={344} cy={162} rx={26} ry={19} fill={spots} transform="rotate(-4 344 162)" />

        {/* head group — bobs and tilts on its own */}
        <g transform={`translate(26 ${headBob - 4}) rotate(${headTilt} 450 150)`}>
          <g transform={`rotate(${earAngle} 400 98)`}>
            <path d="M404 96 C382 82 364 86 356 102 C370 110 392 108 404 96 Z" fill={snoutFill} stroke={stroke} strokeWidth={2.4} />
          </g>
          <path d="M436 78 C434 58 442 46 458 42 C454 58 452 68 450 78 Z" fill="#C9C2A8" stroke={stroke} strokeWidth={2.2} />
          <circle cx={452} cy={128} r={54} fill={bodyFill} stroke={stroke} strokeWidth={2.8} />
          <ellipse cx={466} cy={108} rx={5.5} ry={5.5 * (1 - blink * 0.92)} fill={PAL.ink} />
          <rect x={466} y={138} width={60} height={44} rx={22} fill={snoutFill} stroke={stroke} strokeWidth={2.4} />
          <circle cx={486} cy={160} r={3.2} fill={PAL.ink} opacity={0.75} />
          <circle cx={506} cy={160} r={3.2} fill={PAL.ink} opacity={0.75} />
        </g>

        {/* collar + device sit on the neck, above the head group */}
        <g transform="rotate(8 438 202)">
          <rect x={430} y={164} width={16} height={76} rx={8} fill={PAL.tealDeep} stroke={stroke} strokeWidth={2.4} />
          <rect x={433} y={172} width={4} height={60} rx={2} fill="rgba(143,246,234,0.38)" />
        </g>
        <rect x={428} y={196} width={34} height={32} rx={8} fill={PAL.ink} stroke={PAL.ink} strokeWidth={2} />
        <circle cx={445} cy={212} r={4.2} fill="#8FF6EA" opacity={led} />
        <g stroke="#1FC8BE" strokeWidth={3} strokeLinecap="round" fill="none">
          <path d="M462 210 A 30 30 0 0 1 480 240" opacity={0.75 * Math.max(0, Math.sin(frame * 0.09))} />
          <path d="M473 204 A 48 48 0 0 1 499 252" opacity={0.6 * Math.max(0, Math.sin(frame * 0.09 - 1.1))} />
          <path d="M484 198 A 66 66 0 0 1 519 264" opacity={0.45 * Math.max(0, Math.sin(frame * 0.09 - 2.2))} />
        </g>
      </g>

      {live ? (
        <g transform="translate(246 48)">
          <rect x={0} y={0} width={206} height={46} rx={10} fill={PAL.card} stroke="rgba(0,11,88,0.16)" strokeWidth={1.4} />
          <circle cx={15} cy={16} r={3.6} fill={PAL.tealDeep} opacity={0.5 + 0.5 * Math.sin(frame * 0.18)} />
          <text x={26} y={19} fontFamily={GROTESK} fontSize={8} letterSpacing={1.6} fill={PAL.tealDeep}>LIVE</text>
          <text x={13} y={36} fontFamily={KH} fontSize={11.5} fill={PAL.ink}>IMU 62% · 39.8°C</text>
        </g>
      ) : null}
    </svg>
  );
};

const PlatformIllustration: React.FC<{frame: number}> = ({frame}) => {
  const pulse = 0.55 + 0.45 * Math.sin(frame * 0.14);
  return (
    <svg width="100%" height="100%" viewBox="0 0 960 320" style={{overflow: 'visible', display: 'block'}}>
      {/* display post */}
      <rect x={60} y={-30} width={16} height={122} rx={7} fill="#0B1B3A" stroke={PAL.ink} strokeWidth={2.4} />
      {/* display */}
      <rect x={-4} y={-132} width={144} height={96} rx={14} fill="#081A45" stroke={PAL.ink} strokeWidth={2.8} />
      <rect x={8} y={-122} width={120} height={76} rx={8} fill="#04161C" stroke="rgba(31,200,190,0.5)" strokeWidth={2} />
      <text x={68} y={-82} textAnchor="middle" fontFamily="Archivo, Arial, sans-serif" fontSize={34} fontWeight={800} fill="#C4FFF8">
        210.0
      </text>
      <text x={68} y={-58} textAnchor="middle" fontFamily="'Space Grotesk', Arial, sans-serif" fontSize={11} fill="rgba(143,246,234,0.7)">
        KG · LIVE
      </text>
      <circle cx={122} cy={-112} r={4} fill="#8FF6EA" opacity={pulse} />

      {/* deck */}
      <polygon points="80,90 900,90 944,150 36,150" fill="#1B2A44" stroke={PAL.ink} strokeWidth={2.6} />
      <polygon points="36,150 944,150 944,176 36,176" fill="#0C1830" stroke={PAL.ink} strokeWidth="2.6" />
      <line x1={84} y1={90} x2={896} y2={90} stroke="#1FC8BE" strokeWidth={2.4} opacity={0.8} />
      <text x={480} y={168} textAnchor="middle" fontFamily="'Space Grotesk', Arial, sans-serif" fontSize={11} letterSpacing={3} fill="rgba(255,244,183,0.4)">
        SOKSAT · WEIGH STATION
      </text>

      {/* load cells + legs */}
      {[130, 340, 640, 850].map((x) => (
        <g key={x}>
          <rect x={x - 18} y={176} width={36} height={22} rx={6} fill="#0B1B3A" stroke={PAL.ink} strokeWidth={2.2} />
          <circle cx={x} cy={215} r={3.5} fill="#8FF6EA" opacity={pulse} />
        </g>
      ))}
      <rect x={120} y={198} width={16} height={44} rx={7} fill="#0B1B3A" stroke={PAL.ink} strokeWidth={2.2} />
      <rect x={820} y={198} width={16} height={44} rx={7} fill="#0B1B3A" stroke={PAL.ink} strokeWidth={2.2} />
    </svg>
  );
};

/* ------------------------------------------------------------------ */
/* 2D — chrome                                                         */
/* ------------------------------------------------------------------ */

const Header: React.FC<{frame: number}> = ({frame}) => (
  <div
    style={{
      position: 'absolute',
      left: 92,
      right: 92,
      top: 58,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      zIndex: 40,
    }}
  >
    <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
      <LogoMark size={30} color={PAL.ink} />
      <span
        style={{
          fontFamily: ARCHIVO,
          fontSize: 19,
          fontWeight: 800,
          letterSpacing: '0.16em',
          color: PAL.ink,
        }}
      >
        SOKSAT
      </span>
      <span
        style={{
          fontFamily: GROTESK,
          fontSize: 11.5,
          letterSpacing: '0.15em',
          color: '#667085',
          marginLeft: 8,
          textTransform: 'uppercase',
        }}
      >
        ដំណោះស្រាយ · Solution
      </span>
    </div>

    <div style={{display: 'flex', gap: 26}}>
      {CHAPTERS.map((ch, i) => {
        const fill =
          frame < ch.from ? 0 : frame >= ch.to ? 1 : progress(frame, ch.from, ch.to - ch.from);
        const active = frame >= ch.from && frame < ch.to;
        const past = frame >= ch.to;
        return (
          <div key={ch.n} style={{width: 132, opacity: active ? 1 : past ? 0.62 : 0.48}}>
            <div style={{display: 'flex', alignItems: 'baseline', gap: 8}}>
              <span
                style={{
                  fontFamily: GROTESK,
                  fontSize: 11,
                  letterSpacing: '0.18em',
                  color: active ? PAL.tealDeep : '#6B7280',
                }}
              >
                {ch.n}
              </span>
              <span
                style={{
                  fontFamily: KH,
                  fontSize: 17,
                  fontWeight: active ? 600 : 500,
                  color: active ? PAL.ink : '#5F6673',
                }}
              >
                {ch.kh}
              </span>
            </div>
            <div style={{marginTop: 9, height: 2, background: RULE, overflow: 'hidden'}}>
              <div
                style={{
                  height: '100%',
                  background: PAL.tealDeep,
                  transform: `scaleX(${fill})`,
                  transformOrigin: 'left center',
                }}
              />
            </div>
          </div>
        );
      })}
    </div>
  </div>
);

const Footer: React.FC = () => (
  <div
    style={{
      position: 'absolute',
      left: 92,
      right: 92,
      bottom: 52,
      zIndex: 40,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      fontFamily: GROTESK,
      fontSize: 11,
      letterSpacing: '0.12em',
      textTransform: 'uppercase',
      color: '#5A6270',
    }}
  >
    <span style={{fontFamily: KH, fontSize: 14, letterSpacing: 0, color: '#5F6673', textTransform: 'none'}}>
      សុខសត្វ · ដំណោះស្រាយ
    </span>
    <span>Three signals · One insight</span>
    <span>SOKSAT / 07</span>
  </div>
);

const SceneKicker: React.FC<{start: number; n: string; label: string}> = ({start, n, label}) => (
  <SpringText start={start} y={14} blur={3}>
    <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
      <span style={{fontFamily: GROTESK, fontSize: 13, letterSpacing: '0.2em', color: PAL.tealDeep}}>
        {n}
      </span>
      <span style={{width: 34, height: 1, background: 'rgba(47,111,104,0.42)'}} />
      <span style={{fontFamily: KH, fontSize: 17, fontWeight: 600, color: PAL.tealDeep}}>{label}</span>
    </div>
  </SpringText>
);

const BodyText: React.FC<{start: number; children: React.ReactNode; width?: number}> = ({
  start,
  children,
  width = 600,
}) => (
  <SpringText start={start} y={16} blur={4}>
    <div
      style={{
        width,
        fontFamily: KH,
        fontSize: 25,
        fontWeight: 400,
        lineHeight: 1.75,
        color: INK_BODY,
      }}
    >
      {children}
    </div>
  </SpringText>
);

/* ------------------------------------------------------------------ */
/* 2D — scene 1 instruments                                            */
/* ------------------------------------------------------------------ */

const InstrumentTile: React.FC<{
  start: number;
  frame: number;
  label: string;
  value: React.ReactNode;
  unit?: string;
  glyph: GlyphName;
  children: React.ReactNode;
}> = ({start, frame, label, value, unit, glyph, children}) => {
  const {fps} = useVideoConfig();
  const p = springIn(frame, fps, start, SPRING_SOFT);
  return (
    <div
      style={{
        flex: 1,
        background: PAL.card,
        border: `1px solid ${RULE}`,
        boxShadow: '0 22px 44px -28px rgba(0,11,88,0.32)',
        padding: '20px 22px 18px',
        opacity: p,
        transform: `translateY(${(1 - p) * 26}px)`,
      }}
    >
      <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
        <span style={{fontFamily: KH, fontSize: 17, fontWeight: 500, color: '#5F6673'}}>{label}</span>
        <Glyph name={glyph} size={22} color="rgba(47,111,104,0.55)" />
      </div>
      <div style={{display: 'flex', alignItems: 'baseline', gap: 7, marginTop: 8}}>
        <span
          style={{
            fontFamily: ARCHIVO,
            fontSize: 54,
            fontWeight: 800,
            lineHeight: 1.05,
            letterSpacing: '-0.03em',
            color: PAL.ink,
            fontVariantNumeric: 'tabular-nums',
          }}
        >
          {value}
        </span>
        {unit ? (
          <span style={{fontFamily: KH, fontSize: 16, color: '#5F6673', paddingBottom: 6}}>{unit}</span>
        ) : null}
      </div>
      <div style={{marginTop: 12}}>{children}</div>
    </div>
  );
};

const ActivityMeter: React.FC<{frame: number; value: number}> = ({frame, value}) => {
  const bars = 20;
  return (
    <div style={{display: 'flex', alignItems: 'flex-end', gap: 3, height: 30}}>
      {Array.from({length: bars}).map((_, i) => {
        const h = 8 + 22 * (0.4 + 0.6 * Math.abs(Math.sin(i * 0.85 + frame * 0.06 + rand(i) * 2)));
        const filled = i / bars < value / 100;
        return (
          <div
            key={i}
            style={{
              flex: 1,
              height: h,
              background: filled ? PAL.tealDeep : 'rgba(0,11,88,0.13)',
              opacity: filled ? 0.55 + 0.45 * (i / bars) : 0.6,
            }}
          />
        );
      })}
    </div>
  );
};

const TempGauge: React.FC<{value: number}> = ({value}) => {
  const p = Math.min(1, Math.max(0, (value - 38) / 4));
  return (
    <div style={{height: 30, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end'}}>
      <div style={{position: 'relative', height: 6, background: 'rgba(0,11,88,0.12)'}}>
        <div
          style={{
            position: 'absolute',
            left: 0,
            top: 0,
            bottom: 0,
            width: `${p * 100}%`,
            background: PAL.tealDeep,
            opacity: 0.75,
          }}
        />
        <div
          style={{
            position: 'absolute',
            left: `calc(${p * 100}% - 5px)`,
            top: -4,
            width: 10,
            height: 14,
            borderRadius: 999,
            background: PAL.ink,
            boxShadow: '0 0 0 3px rgba(250,243,225,0.9)',
          }}
        />
      </div>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          marginTop: 6,
          fontFamily: GROTESK,
          fontSize: 10,
          letterSpacing: '0.06em',
          color: '#7A8290',
        }}
      >
        <span>38.0</span>
        <span>42.0 °C</span>
      </div>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* 2D — scene 2 chart                                                  */
/* ------------------------------------------------------------------ */

const CHART = {w: 560, h: 178, top: 16, bottom: 34, left: 8, right: 22};

const chartPoints = () => {
  const values = [0.62, 0.55, 0.58, 0.44, 0.42, 0.26, 0.18]; // 7 days, bottom-origin
  const innerW = CHART.w - CHART.left - CHART.right;
  const innerH = CHART.h - CHART.top - CHART.bottom;
  return values.map((v, i) => ({
    x: CHART.left + (innerW * i) / (values.length - 1),
    y: CHART.top + innerH * v,
  }));
};

const smoothPath = (pts: Array<{x: number; y: number}>) => {
  let d = `M${pts[0].x} ${pts[0].y}`;
  for (let i = 1; i < pts.length; i++) {
    const p0 = pts[i - 2] ?? pts[i - 1];
    const p1 = pts[i - 1];
    const p2 = pts[i];
    const p3 = pts[i + 1] ?? p2;
    const c1x = p1.x + (p2.x - p0.x) / 6;
    const c1y = p1.y + (p2.y - p0.y) / 6;
    const c2x = p2.x - (p3.x - p1.x) / 6;
    const c2y = p2.y - (p3.y - p1.y) / 6;
    d += ` C${c1x} ${c1y} ${c2x} ${c2y} ${p2.x} ${p2.y}`;
  }
  return d;
};

const WeightChart: React.FC<{draw: number}> = ({draw}) => {
  const pts = chartPoints();
  const line = smoothPath(pts);
  const baseY = CHART.h - CHART.bottom;
  const area = `${line} L${pts[pts.length - 1].x} ${baseY} L${pts[0].x} ${baseY} Z`;
  const last = pts[pts.length - 1];

  return (
    <svg width={CHART.w} height={CHART.h} viewBox={`0 0 ${CHART.w} ${CHART.h}`} style={{display: 'block', overflow: 'visible'}}>
      <defs>
        <linearGradient id="weightFill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={PAL.tealDeep} stopOpacity="0.22" />
          <stop offset="100%" stopColor={PAL.tealDeep} stopOpacity="0" />
        </linearGradient>
      </defs>
      {[0.34, 0.64, 0.94].map((f) => (
        <line
          key={f}
          x1={CHART.left}
          x2={CHART.w - CHART.right}
          y1={CHART.top + (CHART.h - CHART.top - CHART.bottom) * f}
          y2={CHART.top + (CHART.h - CHART.top - CHART.bottom) * f}
          stroke="rgba(0,11,88,0.08)"
          strokeWidth={1}
          strokeDasharray="3 7"
        />
      ))}
      <path d={area} fill="url(#weightFill)" opacity={Math.min(1, draw * 1.6)} />
      <line
        x1={CHART.left}
        x2={CHART.w - CHART.right}
        y1={baseY}
        y2={baseY}
        stroke="rgba(0,11,88,0.18)"
        strokeWidth={1}
      />
      <path
        d={line}
        fill="none"
        stroke={PAL.tealDeep}
        strokeWidth={2.6}
        strokeLinecap="round"
        strokeLinejoin="round"
        pathLength={1}
        strokeDasharray={1}
        strokeDashoffset={1 - draw}
      />
      <circle cx={last.x} cy={last.y} r={9} fill="rgba(47,111,104,0.16)" opacity={draw > 0.92 ? 1 : 0} />
      <circle cx={last.x} cy={last.y} r={4.5} fill={PAL.tealDeep} opacity={draw > 0.92 ? 1 : 0} />
      {pts.map((p, i) => (
        <circle key={i} cx={p.x} cy={p.y} r={2} fill={PAL.tealDeep} opacity={0.35 * draw} />
      ))}
      <text x={CHART.left} y={CHART.h - 6} fontFamily="Noto Sans Khmer, sans-serif" fontSize={12} fill="#7A8290">
        ៧ ថ្ងៃមុន
      </text>
      <text x={CHART.w - CHART.right} y={CHART.h - 6} textAnchor="end" fontFamily="Noto Sans Khmer, sans-serif" fontSize={12} fill="#7A8290">
        ថ្ងៃនេះ
      </text>
    </svg>
  );
};

/* ------------------------------------------------------------------ */
/* 2D — scene 3 map                                                    */
/* ------------------------------------------------------------------ */

const INPUT_ROWS = [
  {glyph: 'activity' as GlyphName, label: 'ចលនា (IMU)', value: '62%'},
  {glyph: 'temp' as GlyphName, label: 'សីតុណ្ហភាព', value: '39.8°C'},
  {glyph: 'scale' as GlyphName, label: 'ទម្ងន់', value: '210 គ.ក.'},
];

const OUTPUT_CARDS: Array<{
  glyph: GlyphName;
  label: string;
  value: string;
  unit?: string;
  chip: string;
  tone: 'signal' | 'ochre' | 'teal';
  sub: string;
}> = [
  {glyph: 'temp', label: 'សីតុណ្ហភាព', value: '39.8', unit: '°C', chip: 'អប្រក្រតី', tone: 'signal', sub: 'ចលនាថយចុះ'},
  {glyph: 'scale', label: 'ទម្ងន់', value: '208', unit: 'គ.ក.', chip: 'ថយចុះ', tone: 'ochre', sub: 'ថយ ២ គ.ក. ក្នុង ៧ ថ្ងៃ'},
  {glyph: 'growth', label: 'កំណើនប្រចាំថ្ងៃ', value: '−0.3', unit: 'គ.ក./ថ្ងៃ', chip: 'ថយចុះ', tone: 'ochre', sub: 'ក្នុង ៧ ថ្ងៃចុងក្រោយ'},
  {glyph: 'activity', label: 'សកម្មភាព', value: '62', unit: '%', chip: 'ថយ ២៨%', tone: 'ochre', sub: 'ថយ ២៨% ធៀបសប្តាហ៍មុន'},
  {glyph: 'alert', label: 'ហានិភ័យជំងឺ', value: 'ខ្ពស់', chip: 'ខ្ពស់', tone: 'signal', sub: 'គ្រុនក្តៅ · ការឆ្លងមេរោគ'},
  {glyph: 'cycle', label: 'កំណាត់', value: 'ដល់ពេល', chip: 'ដល់ពេល', tone: 'teal', sub: 'ពេលបង្កាត់ ២៤–៣៦ ម៉ោង'},
];

const cubicAt = (
  p0: {x: number; y: number},
  p1: {x: number; y: number},
  p2: {x: number; y: number},
  p3: {x: number; y: number},
  t: number,
) => {
  const u = 1 - t;
  return {
    x: u * u * u * p0.x + 3 * u * u * t * p1.x + 3 * u * t * t * p2.x + t * t * t * p3.x,
    y: u * u * u * p0.y + 3 * u * u * t * p1.y + 3 * u * t * t * p2.y + t * t * t * p3.y,
  };
};

type Flow = {
  p0: {x: number; y: number};
  p1: {x: number; y: number};
  p2: {x: number; y: number};
  p3: {x: number; y: number};
  start: number;
};

const IN_FLOWS: Flow[] = [
  {p0: {x: 450, y: 578}, p1: {x: 480, y: 578}, p2: {x: 540, y: 700}, p3: {x: 600, y: 700}, start: 1218},
  {p0: {x: 450, y: 666}, p1: {x: 480, y: 666}, p2: {x: 540, y: 700}, p3: {x: 600, y: 700}, start: 1226},
  {p0: {x: 450, y: 754}, p1: {x: 480, y: 754}, p2: {x: 540, y: 700}, p3: {x: 600, y: 700}, start: 1234},
];

const LORA_FLOW: Flow = {
  p0: {x: 700, y: 700},
  p1: {x: 742, y: 700},
  p2: {x: 770, y: 680},
  p3: {x: 800, y: 666},
  start: 1252,
};

const OUT_FLOWS: Flow[] = [
  {p0: {x: 1000, y: 666}, p1: {x: 1040, y: 666}, p2: {x: 1058, y: 534}, p3: {x: 1090, y: 534}, start: 1306},
  {p0: {x: 1000, y: 666}, p1: {x: 1040, y: 666}, p2: {x: 1058, y: 610}, p3: {x: 1090, y: 610}, start: 1314},
  {p0: {x: 1000, y: 666}, p1: {x: 1040, y: 666}, p2: {x: 1058, y: 686}, p3: {x: 1090, y: 686}, start: 1322},
  {p0: {x: 1000, y: 666}, p1: {x: 1040, y: 666}, p2: {x: 1058, y: 762}, p3: {x: 1090, y: 762}, start: 1330},
  {p0: {x: 1000, y: 666}, p1: {x: 1040, y: 666}, p2: {x: 1058, y: 838}, p3: {x: 1090, y: 838}, start: 1338},
  {p0: {x: 1000, y: 666}, p1: {x: 1040, y: 666}, p2: {x: 1058, y: 914}, p3: {x: 1090, y: 914}, start: 1346},
];

const flowPath = (f: Flow) => `M${f.p0.x} ${f.p0.y} C${f.p1.x} ${f.p1.y} ${f.p2.x} ${f.p2.y} ${f.p3.x} ${f.p3.y}`;

const Route: React.FC<{f: Flow; frame: number; accent?: boolean}> = ({f, frame, accent}) => {
  const p = progress(frame, f.start, 26);
  const period = accent ? 100 : 84;
  const dots = [0, 0.5].map((phase) => {
    if (frame < f.start + 4) return null;
    const raw = (frame - f.start - phase * period) % period;
    const t = (raw < 0 ? raw + period : raw) / period;
    if (t < 0.03 || t > 0.97) return null;
    return cubicAt(f.p0, f.p1, f.p2, f.p3, t);
  });
  return (
    <g>
      <path
        d={flowPath(f)}
        fill="none"
        stroke="rgba(31,200,190,0.16)"
        strokeWidth={accent ? 10 : 7}
        strokeLinecap="round"
        opacity={p}
      />
      <path
        d={flowPath(f)}
        fill="none"
        stroke="rgba(47,111,104,0.66)"
        strokeWidth={accent ? 2.6 : 2}
        strokeLinecap="round"
        strokeDasharray="3 8"
        strokeDashoffset={-frame * (accent ? 1.4 : 1.0)}
        opacity={p}
      />
      {dots.map((dot, i) =>
        dot ? (
          <g key={i}>
            <circle cx={dot.x} cy={dot.y} r={accent ? 11 : 9} fill="rgba(31,200,190,0.18)" />
            <circle cx={dot.x} cy={dot.y} r={accent ? 4.2 : 3.5} fill={PAL.tealDeep} />
          </g>
        ) : null,
      )}
    </g>
  );
};

const FlowLayer: React.FC<{frame: number; opacity?: number}> = ({frame, opacity = 1}) => (
  <svg
    width={1920}
    height={1080}
    viewBox="0 0 1920 1080"
    style={{position: 'absolute', inset: 0, zIndex: 11, overflow: 'visible', pointerEvents: 'none', opacity}}
    aria-hidden="true"
  >
    {[...IN_FLOWS, LORA_FLOW, ...OUT_FLOWS].map((f, i) => (
      <Route key={i} f={f} frame={frame} accent={i === 3} />
    ))}
    <rect x={488} y={616} width={64} height={20} rx={10} fill="rgba(250,243,225,0.9)" />
    <text
      x={520}
      y={630}
      textAnchor="middle"
      fontFamily="'Space Grotesk', Arial, sans-serif"
      fontSize={10}
      letterSpacing={1.6}
      fill={PAL.tealDeep}
    >
      LoRa
    </text>
    <rect x={722} y={672} width={70} height={20} rx={10} fill="rgba(250,243,225,0.9)" />
    <text
      x={757}
      y={686}
      textAnchor="middle"
      fontFamily="'Space Grotesk', Arial, sans-serif"
      fontSize={9}
      letterSpacing={1.4}
      fill={PAL.tealDeep}
    >
      UPLINK
    </text>
  </svg>
);

const GatewayIcon: React.FC<{frame: number}> = ({frame}) => {
  const pulse = 0.55 + 0.45 * Math.sin(frame * 0.12);
  return (
    <svg width={132} height={108} viewBox="0 0 132 108" style={{display: 'block', overflow: 'visible'}}>
      <rect x={54} y={58} width={22} height={42} rx={6} fill="#0B1B3A" stroke={PAL.ink} strokeWidth={2.4} />
      <rect x={28} y={28} width={74} height={44} rx={10} fill="#081A45" stroke={PAL.ink} strokeWidth={2.6} />
      <circle cx={65} cy={50} r={5} fill="#8FF6EA" opacity={pulse} />
      <rect x={42} y={44} width={14} height={4} rx={2} fill="rgba(143,246,234,0.55)" />
      <line x1={65} y1={28} x2={65} y2={8} stroke={PAL.ink} strokeWidth={3} strokeLinecap="round" />
      <circle cx={65} cy={6} r={4} fill={PAL.tealDeep} />
      <g stroke={PAL.tealDeep} strokeWidth={2.4} fill="none" strokeLinecap="round">
        <path d="M80 14 A 22 22 0 0 1 80 36" opacity={0.35 + 0.4 * Math.max(0, Math.sin(frame * 0.09))} />
        <path d="M88 6 A 34 34 0 0 1 88 44" opacity={0.3 + 0.35 * Math.max(0, Math.sin(frame * 0.09 - 1.1))} />
      </g>
    </svg>
  );
};

const CloudIcon: React.FC = () => (
  <svg width={150} height={100} viewBox="0 0 160 104" style={{display: 'block'}}>
    <path
      d="M44 88 C26 88 14 75 18 61 C21 49 34 43 46 47 C50 31 64 21 80 25 C90 11 112 13 122 27 C138 25 150 39 148 55 C147 73 132 88 112 88 Z"
      fill={PAL.card}
      stroke={PAL.ink}
      strokeWidth={2.8}
      strokeLinejoin="round"
    />
    <ellipse cx={80} cy={48} rx={15} ry={6} fill="rgba(47,111,104,0.16)" stroke={PAL.tealDeep} strokeWidth={2} />
    <path d="M65 48 v14 a15 6 0 0 0 30 0 V48" fill="none" stroke={PAL.tealDeep} strokeWidth={2.4} />
    <path d="M65 56 a15 6 0 0 0 30 0" fill="none" stroke={PAL.tealDeep} strokeWidth={1.4} opacity={0.5} />
  </svg>
);

const CellOffIcon: React.FC<{size?: number}> = ({size = 22}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={PAL.ink} strokeWidth={1.7} strokeLinecap="round" aria-hidden="true">
    <path d="M7 4 L3.5 20.5 M17 4 L20.5 20.5 M5.4 9 H18.6 M4.4 15 H19.6" />
    <path d="M3 3 L21 21" stroke={PAL.signal} strokeWidth={2.2} />
  </svg>
);

const InputRow: React.FC<{
  start: number;
  glyph: GlyphName;
  label: string;
  value: string;
  frame: number;
}> = ({start, glyph, label, value, frame}) => {
  const p = progress(frame, start, 24);
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 16,
        height: 76,
        padding: '0 18px',
        background: 'rgba(255,253,247,0.72)',
        border: `1px solid ${RULE}`,
        opacity: p,
        transform: `translateX(${(1 - p) * -18}px)`,
      }}
    >
      <div
        style={{
          width: 38,
          height: 38,
          borderRadius: 10,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'rgba(47,111,104,0.09)',
        }}
      >
        <Glyph name={glyph} size={20} />
      </div>
      <div style={{flex: 1, fontFamily: KH, fontSize: 18, color: '#4E5867'}}>{label}</div>
      <div
        style={{
          fontFamily: ARCHIVO,
          fontSize: 26,
          fontWeight: 700,
          color: PAL.ink,
          fontVariantNumeric: 'tabular-nums',
        }}
      >
        {value}
      </div>
    </div>
  );
};

const InsightRow: React.FC<{
  start: number;
  tile: (typeof OUTPUT_CARDS)[number];
  frame: number;
}> = ({start, tile, frame}) => {
  const {fps} = useVideoConfig();
  const p = springIn(frame, fps, start, SPRING_SOFT);
  const toneFill =
    tile.tone === 'signal'
      ? 'rgba(214,69,53,0.10)'
      : tile.tone === 'ochre'
        ? 'rgba(185,133,63,0.14)'
        : 'rgba(47,111,104,0.12)';
  const toneInk = tile.tone === 'signal' ? '#A93A2C' : tile.tone === 'ochre' ? '#8A5E1F' : PAL.tealDeep;

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 14,
        height: 68,
        padding: '0 18px',
        background: PAL.card,
        border: `1px solid ${RULE}`,
        borderLeft: `3px solid ${toneInk}`,
        boxShadow: '0 20px 40px -32px rgba(0,11,88,0.3)',
        opacity: Math.min(1, p),
        transform: `translateX(${(1 - p) * 30}px)`,
      }}
    >
      <div
        style={{
          width: 34,
          height: 34,
          borderRadius: 10,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'rgba(47,111,104,0.09)',
          flexShrink: 0,
        }}
      >
        <Glyph name={tile.glyph} size={17} strokeWidth={1.7} />
      </div>
      <div style={{flex: 1, minWidth: 0}}>
        <div style={{fontFamily: KH, fontSize: 11, fontWeight: 600, color: PAL.tealDeep}}>{tile.label}</div>
        <div style={{display: 'flex', alignItems: 'baseline', gap: 9, marginTop: 1}}>
          <span
            style={{
              fontFamily: ARCHIVO,
              fontSize: 20,
              fontWeight: 800,
              color: PAL.ink,
              letterSpacing: '-0.01em',
              whiteSpace: 'nowrap',
              fontVariantNumeric: 'tabular-nums',
            }}
          >
            {tile.value}
          </span>
          {tile.unit ? <span style={{fontFamily: KH, fontSize: 11, color: '#5F6673'}}>{tile.unit}</span> : null}
          <span
            style={{
              fontFamily: KH,
              fontSize: 12,
              color: '#5F6673',
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
            }}
          >
            {tile.sub}
          </span>
        </div>
      </div>
      <span
        style={{
          flexShrink: 0,
          padding: '4px 9px',
          borderRadius: 999,
          background: toneFill,
          color: toneInk,
          fontFamily: KH,
          fontSize: 10.5,
          fontWeight: 600,
          whiteSpace: 'nowrap',
        }}
      >
        {tile.chip}
      </span>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* 2D — phone CTA                                                      */
/* ------------------------------------------------------------------ */

const SKIN = '#E3B98E';

const PhoneHandBack: React.FC = () => (
  <svg
    width={560}
    height={340}
    viewBox="0 0 560 340"
    style={{position: 'absolute', left: 980, top: 750, zIndex: 9, overflow: 'visible'}}
    aria-hidden="true"
  >
    {/* sleeve cuff */}
    <path d="M398 340 C420 298 458 268 528 254 L560 292 L560 340 Z" fill={PAL.olive} stroke={PAL.ink} strokeWidth={2.6} />
    <path d="M398 340 C420 298 458 268 528 254" fill="none" stroke={PAL.ink} strokeWidth={2.4} />
    {/* forearm */}
    <path d="M300 186 C328 238 350 292 380 340 L486 340 C456 278 426 218 396 158 Z" fill={SKIN} stroke={PAL.ink} strokeWidth={2.6} />
    {/* palm cradling the phone */}
    <ellipse cx={310} cy={122} rx={140} ry={80} fill={SKIN} stroke={PAL.ink} strokeWidth={2.6} />
    {/* knuckles under the phone edge */}
    {[210, 270, 330, 390].map((x) => (
      <rect key={x} x={x - 26} y={70} width={52} height={34} rx={17} fill={SKIN} stroke={PAL.ink} strokeWidth={2.2} />
    ))}
  </svg>
);

const PhoneHandFront: React.FC = () => (
  <svg
    width={560}
    height={340}
    viewBox="0 0 560 340"
    style={{position: 'absolute', left: 980, top: 750, zIndex: 11, overflow: 'visible', pointerEvents: 'none'}}
    aria-hidden="true"
  >
    {/* thumb on the right bezel */}
    <path
      d="M432 78 C454 60 486 74 492 102 C498 132 478 158 452 160 C434 162 421 148 423 127 C425 109 428 92 432 78 Z"
      fill={SKIN}
      stroke={PAL.ink}
      strokeWidth={2.4}
    />
    <path d="M440 98 C450 92 464 96 469 106" fill="none" stroke="rgba(0,11,88,0.25)" strokeWidth={2} strokeLinecap="round" />
  </svg>
);

const LoRaGateway: React.FC<{frame: number}> = ({frame}) => {
  const pulse = 0.55 + 0.45 * Math.sin(frame * 0.1);
  const wave = Math.max(0, Math.sin(frame * 0.08));
  return (
    <svg width="100%" viewBox="0 0 220 340" style={{display: 'block', overflow: 'visible'}}>
      <ellipse cx={110} cy={330} rx={64} ry={10} fill="rgba(0,11,88,0.12)" />
      <path d="M70 320 L110 252 L150 320" fill="none" stroke={PAL.ink} strokeWidth={4} strokeLinecap="round" />
      <rect x={106} y={92} width={8} height={166} fill="#0B1B3A" stroke={PAL.ink} strokeWidth={2} />
      <path d="M110 112 L136 162 M110 112 L84 162 M110 150 L136 202 M110 150 L84 202" stroke="rgba(0,11,88,0.32)" strokeWidth={2} fill="none" />
      <rect x={106} y={38} width={8} height={56} rx={4} fill={PAL.tealDeep} stroke={PAL.ink} strokeWidth={2.2} />
      <circle cx={110} cy={34} r={6} fill="#8FF6EA" opacity={pulse} />
      <g stroke={PAL.tealDeep} fill="none" strokeWidth={2.2} strokeLinecap="round">
        <path d="M132 54 A 30 30 0 0 1 132 96" opacity={0.35 + 0.45 * wave} />
        <path d="M144 42 A 46 46 0 0 1 144 108" opacity={0.25 + 0.35 * wave} />
        <path d="M88 54 A 30 30 0 0 0 88 96" opacity={0.35 + 0.45 * wave} />
        <path d="M76 42 A 46 46 0 0 0 76 108" opacity={0.25 + 0.35 * wave} />
      </g>
      <path d="M112 220 L140 214" stroke={PAL.ink} strokeWidth={2.4} strokeLinecap="round" />
      <path d="M138 214 L196 202 L202 230 L144 242 Z" fill="#1B2A44" stroke={PAL.ink} strokeWidth={2.4} />
      <path d="M168 208 L175 236 M150 212 L156 240" stroke="rgba(143,246,234,0.35)" strokeWidth={1.4} />
      <rect x={84} y={270} width={52} height={34} rx={6} fill="#081A45" stroke={PAL.ink} strokeWidth={2.2} />
      <circle cx={110} cy={287} r={4} fill="#8FF6EA" opacity={pulse} />
    </svg>
  );
};

const PhoneGlyph: React.FC<{size?: number; color?: string}> = ({size = 14, color = PAL.cream}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
    <path d="M4.5 3h4l1.6 4.2-2.1 1.6a12 12 0 0 0 6.2 6.2l1.6-2.1L20 14.5v4a2.5 2.5 0 0 1-2.5 2.5A16.5 16.5 0 0 1 2 5.5 2.5 2.5 0 0 1 4.5 3Z" />
  </svg>
);

const PhoneCTA: React.FC<{frame: number}> = ({frame}) => {
  const {fps} = useVideoConfig();
  const p = springIn(frame, fps, 1626, {damping: 17, stiffness: 68, mass: 1});
  const bannerP = springIn(frame, fps, 1656, SPRING_SOFT);
  const rowsP = progress(frame, 1652, 14);
  const infoOpen = win(frame, 1704, 16, 1796, 14);
  const callIn = progress(frame, 1846, 18);
  const tapCall = frame >= 1836 && frame <= 1860 ? Math.sin(((frame - 1836) / 24) * Math.PI) : 0;
  const connected = frame >= 1916;
  const callSecs = Math.max(0, Math.floor((frame - 1916) / 60));

  const rows = [
    {label: 'សីតុណ្ហភាព', value: '39.8°C', note: 'ខ្ពស់', color: PAL.signal},
    {label: 'ចលនា', value: '62%', note: 'ថយ ២៨%', color: PAL.ochre},
    {label: 'ទម្ងន់', value: '208 គ.ក.', note: 'ថយ ២', color: PAL.tealDeep},
  ];

  return (
    <>
      <PhoneHandBack />
      <div
        style={{
          position: 'absolute',
          left: 1110,
          top: 140,
          width: 360,
          height: 700,
          zIndex: 10,
          background: PAL.card,
          border: `3px solid ${PAL.ink}`,
          borderRadius: 46,
          padding: '14px 14px',
          boxShadow: '0 34px 70px -30px rgba(0,11,88,0.45)',
          fontFamily: KH,
          opacity: p,
          transform: `translateY(${(1 - p) * 34}px)`,
        }}
      >
        <div style={{width: 84, height: 16, borderRadius: 999, background: PAL.ink, margin: '0 auto 6px'}} />
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 10, fontWeight: 600, color: PAL.ink}}>
          <span>9:41</span>
          <span style={{display: 'flex', alignItems: 'center', gap: 3}}>
            <span style={{width: 14, height: 8, border: `1px solid ${PAL.ink}`, borderRadius: 2, padding: 1, display: 'inline-block'}}>
              <span style={{display: 'block', width: '72%', height: '100%', background: PAL.ink, borderRadius: 1}} />
            </span>
          </span>
        </div>

        {/* app header */}
        <div style={{display: 'flex', alignItems: 'center', gap: 8, marginTop: 8}}>
          <LogoMark size={19} color={PAL.ink} />
          <span style={{fontSize: 16, fontWeight: 700, color: PAL.ink}}>សុខសត្វ</span>
          <span style={{marginLeft: 'auto', fontFamily: GROTESK, fontSize: 9, letterSpacing: '0.12em', color: PAL.tealDeep}}>
            LIVE
          </span>
          <span style={{width: 7, height: 7, borderRadius: 999, background: PAL.signal, opacity: 0.55 + 0.45 * Math.sin(frame * 0.2)}} />
        </div>

        {/* alert banner */}
        <div
          style={{
            marginTop: 10,
            background: 'rgba(214,69,53,0.08)',
            borderLeft: `3px solid ${PAL.signal}`,
            borderRadius: 8,
            padding: '9px 11px',
            opacity: Math.min(1, bannerP),
            transform: `translateY(${(1 - bannerP) * 10}px)`,
          }}
        >
          <div style={{display: 'flex', alignItems: 'center', gap: 6}}>
            <span style={{width: 6, height: 6, borderRadius: 999, background: PAL.signal, opacity: 0.55 + 0.45 * Math.sin(frame * 0.2)}} />
            <span style={{fontSize: 10.5, fontWeight: 700, color: '#A93A2C', letterSpacing: '0.02em'}}>សញ្ញាអប្រក្រតី · #KH-007</span>
          </div>
          <div style={{marginTop: 3, fontSize: 18, fontWeight: 700, color: PAL.ink}}>សីតុណ្ហភាពខ្ពស់</div>
          <div style={{fontSize: 12.5, color: '#5F6673', marginTop: 1}}>39.8°C · ចលនាថយចុះ</div>
        </div>

        {/* signal rows */}
        <div style={{marginTop: 8, opacity: rowsP}}>
          {rows.map((r) => (
            <div
              key={r.label}
              style={{
                display: 'flex',
                alignItems: 'center',
                height: 37,
                borderBottom: `1px solid rgba(0,11,88,0.08)`,
              }}
            >
              <span style={{width: 6, height: 6, borderRadius: 999, background: r.color, marginRight: 9}} />
              <span style={{fontSize: 12.5, color: '#4E5867', flex: 1}}>{r.label}</span>
              <span style={{fontFamily: ARCHIVO, fontSize: 14, fontWeight: 700, color: PAL.ink, marginRight: 8}}>{r.value}</span>
              <span style={{fontSize: 10.5, fontWeight: 600, color: r.color}}>{r.note}</span>
            </div>
          ))}
        </div>

        {/* disease insight card */}
        <div
          style={{
            marginTop: 9,
            padding: '8px 11px',
            background: 'rgba(47,111,104,0.07)',
            border: '1px solid rgba(47,111,104,0.18)',
            borderRadius: 8,
            opacity: rowsP,
          }}
        >
          <div style={{fontSize: 9.5, fontWeight: 700, letterSpacing: '0.1em', color: PAL.tealDeep}}>ព័ត៌មានជំងឺ</div>
          <div style={{fontSize: 12, color: '#4E5867', marginTop: 2}}>ហានិភ័យ៖ គ្រុនក្តៅ / ការឆ្លងមេរោគ</div>
        </div>

        {/* disease info link */}
        <div
          style={{
            marginTop: 8,
            height: 36,
            borderRadius: 8,
            background: 'rgba(47,111,104,0.1)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '0 11px',
            opacity: rowsP,
          }}
        >
          <span style={{fontSize: 12.5, fontWeight: 600, color: PAL.tealDeep}}>មើលព័ត៌មានជំងឺ</span>
          <span style={{fontFamily: GROTESK, fontSize: 14, color: PAL.tealDeep}}>›</span>
        </div>

        {/* summary prepared for the vet */}
        <div
          style={{
            marginTop: 8,
            padding: '8px 11px',
            background: 'rgba(30,122,76,0.08)',
            border: '1px solid rgba(30,122,76,0.24)',
            borderRadius: 8,
            opacity: rowsP,
          }}
        >
          <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline'}}>
            <span style={{fontSize: 9.5, fontWeight: 700, letterSpacing: '0.06em', color: '#1E6B43'}}>
              សេចក្តីសង្ខេបសម្រាប់ពេទ្យសត្វ
            </span>
            <span style={{fontSize: 9.5, fontWeight: 700, color: '#1E6B43'}}>✓ បានផ្ញើ</span>
          </div>
          <div style={{fontSize: 11.5, color: '#4E5867', marginTop: 2}}>
            39.8°C · ចលនាថយ · ទម្ងន់ 208 គ.ក.
          </div>
        </div>

        {/* temperature trend */}
        <div
          style={{
            marginTop: 8,
            padding: '7px 11px 8px',
            border: `1px solid ${RULE}`,
            borderRadius: 8,
            opacity: rowsP,
          }}
        >
          <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline'}}>
            <span style={{fontSize: 9.5, fontWeight: 700, letterSpacing: '0.08em', color: '#A93A2C'}}>
              សីតុណ្ហភាព ៧ ថ្ងៃ
            </span>
            <span style={{fontSize: 10, fontWeight: 600, color: '#A93A2C'}}>↑ 0.6°C</span>
          </div>
          <svg width="100%" height={36} viewBox="0 0 300 36" preserveAspectRatio="none" style={{display: 'block', marginTop: 2}}>
            <path
              d="M2 30 C34 28 54 24 84 26 C114 28 134 18 164 20 C194 22 222 11 254 13 L298 7"
              fill="none"
              stroke={PAL.signal}
              strokeWidth={1.8}
              strokeLinecap="round"
            />
            <circle cx={298} cy={7} r={3} fill={PAL.signal} />
          </svg>
        </div>

        {/* recommended action */}
        <div
          style={{
            marginTop: 8,
            padding: '8px 11px',
            background: 'rgba(185,133,63,0.09)',
            border: '1px solid rgba(185,133,63,0.22)',
            borderRadius: 8,
            opacity: rowsP,
          }}
        >
          <div style={{fontSize: 9.5, fontWeight: 700, letterSpacing: '0.08em', color: '#8A5E1F'}}>សកម្មភាពណែនាំ</div>
          <div style={{fontSize: 12, color: '#4E5867', marginTop: 2}}>ពិនិត្យសត្វក្នុង ២៤ ម៉ោង</div>
        </div>

        {/* app call CTA — contacts an independent vet, not a SOKSAT vet */}
        <div
          style={{
            position: 'absolute',
            left: 14,
            right: 14,
            bottom: 14,
            height: 48,
            borderRadius: 12,
            background: PAL.ink,
            color: PAL.cream,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 8,
            fontSize: 13.5,
            fontWeight: 700,
            boxShadow: '0 14px 26px -16px rgba(0,11,88,0.6)',
            opacity: progress(frame, 1668, 14),
          }}
        >
          <PhoneGlyph size={15} color={PAL.cream} />
          ហៅពេទ្យសត្វជិតខាង
        </div>

        {tapCall > 0 ? (
          <div
            style={{
              position: 'absolute',
              left: 164,
              top: 610,
              width: 34,
              height: 34,
              borderRadius: 999,
              border: '2px solid rgba(255,244,183,0.8)',
              transform: `scale(${1 + tapCall * 0.5})`,
              opacity: tapCall,
            }}
          />
        ) : null}

        {/* touch ring */}
        {/* disease info panel */}
        <div
          style={{
            position: 'absolute',
            left: 12,
            right: 12,
            top: 232,
            height: 250,
            background: PAL.card,
            border: `1px solid ${RULE}`,
            borderRadius: 16,
            boxShadow: '0 24px 48px -24px rgba(0,11,88,0.4)',
            padding: '14px 14px',
            overflow: 'hidden',
            opacity: Math.min(1, infoOpen),
            transform: `translateY(${(1 - infoOpen) * 18}px)`,
            zIndex: 6,
            pointerEvents: 'none',
          }}
        >
          <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
            <span style={{fontSize: 15, fontWeight: 700, color: PAL.ink}}>ព័ត៌មានជំងឺ</span>
            <span style={{fontSize: 18, color: '#7A8290', lineHeight: 1}}>×</span>
          </div>
          <div style={{marginTop: 6, fontSize: 11.5, fontWeight: 600, color: '#A93A2C'}}>
            ហានិភ័យ៖ គ្រុនក្តៅ / ការឆ្លងមេរោគ
          </div>
          <div style={{marginTop: 9, display: 'flex', flexDirection: 'column', gap: 7}}>
            {['សីតុណ្ហភាព ≥ 39.5°C', 'ចលនាថយចុះ ≥ 30%', 'ទម្ងន់ថយ ≥ 1 គ.ក./ថ្ងៃ'].map((t) => (
              <div key={t} style={{display: 'flex', alignItems: 'center', gap: 8, fontSize: 11.5, color: '#4E5867'}}>
                <span style={{width: 5, height: 5, borderRadius: 999, background: PAL.signal}} />
                {t}
              </div>
            ))}
          </div>
          <div style={{marginTop: 10, fontSize: 10.5, color: '#6B7280', lineHeight: 1.5}}>
            សូមពិគ្រោះពេទ្យសត្វឱ្យបានឆាប់។
          </div>
        </div>

        {/* native call screen — the farmer calls the vet themselves */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            borderRadius: 43,
            background: '#0E3B36',
            color: PAL.cream,
            zIndex: 12,
            opacity: callIn,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '54px 24px 30px',
            pointerEvents: 'none',
          }}
        >
          <div style={{textAlign: 'center', width: '100%'}}>
            <div style={{fontFamily: GROTESK, fontSize: 10.5, letterSpacing: '0.12em', opacity: 0.82}}>
              ទូរស័ព្ទចេញ
            </div>
            <div
              style={{
                width: 78,
                height: 78,
                borderRadius: 999,
                background: 'rgba(255,244,183,0.14)',
                border: '1.5px solid rgba(255,244,183,0.4)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '22px auto 0',
                fontSize: 28,
                fontWeight: 700,
              }}
            >
              ស
            </div>
            <div style={{marginTop: 14, fontSize: 19, fontWeight: 700}}>ពេទ្យសត្វ សុខ</div>
            <div style={{marginTop: 4, fontSize: 11.5, opacity: 0.7}}>ពេទ្យសត្វឯកជន · សាខា ភ្នំពេញ</div>
            <div style={{marginTop: 18, fontSize: 12.5, opacity: 0.92}}>
              {connected ? `បានភ្ជាប់ · 00:${String(callSecs).padStart(2, '0')}` : 'កំពុងហៅ…'}
            </div>
            <div style={{marginTop: 10, fontSize: 10.5, opacity: 0.62}}>សេចក្តីសង្ខេបត្រូវបានផ្ញើ</div>
          </div>

          <div style={{display: 'flex', alignItems: 'center', gap: 34}}>
            <div
              style={{
                width: 46,
                height: 46,
                borderRadius: 999,
                background: 'rgba(255,244,183,0.12)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke={PAL.cream} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 5a3 3 0 0 1 6 0v5a3 3 0 0 1-6 0Z" />
                <path d="M5 11a7 7 0 0 0 14 0" />
                <path d="M12 18v3" />
                <path d="M4 4l16 16" />
              </svg>
            </div>
            <div
              style={{
                width: 54,
                height: 54,
                borderRadius: 999,
                background: '#D64535',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <span style={{display: 'flex', transform: 'rotate(135deg)'}}>
                <PhoneGlyph size={20} color="#FFF4B7" />
              </span>
            </div>
          </div>
        </div>

      </div>
      <PhoneHandFront />
    </>
  );
};

/* ------------------------------------------------------------------ */
/* Composition                                                         */
/* ------------------------------------------------------------------ */

export const SolutionOverview: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const titleO = win(frame, 8, 22, 186, 26);
  const collarO = win(frame, 198, 24, 648, 34);
  const platformO = win(frame, 656, 22, 1110, 34);
  const insightO = win(frame, 1120, 22, 1572, 34);
  const phoneO = win(frame, 1612, 22, 2024, 30);
  const endO = progress(frame, 2048, 26);

  const cowO = win(frame, 190, 24, 1108, 30);
  const deckVis = win(frame, 656, 22, 1176, 30);
  const cowVis = win(frame, 190, 24, 1150, 30);
  const cowIn = springIn(frame, fps, 196, {damping: 18, stiffness: 68, mass: 1});
  const deckIn = springIn(frame, fps, 664, {damping: 20, stiffness: 70, mass: 1});
  const sparkDraw = progress(frame, 772, 120);
  const gatewayP = springIn(frame, fps, 1145, SPRING_SOFT);
  const cloudP = springIn(frame, fps, 1175, SPRING_SOFT);
  const mergeGlow = progress(frame, 1240, 40) * (1 - progress(frame, 1560, 40));

  const lift = interpolate(frame, [0, 2160], [0, -8]);

  return (
    <AbsoluteFill style={{background: PAL.paper, fontFamily: KH, overflow: 'hidden'}}>
      <AbsoluteFill style={{transform: `translateY(${lift}px)`}}>
        {/* warm stage light behind the cow */}
        <div
          style={{
            position: 'absolute',
            left: 760,
            top: 90,
            width: 1120,
            height: 880,
            background:
              'radial-gradient(ellipse at 56% 46%, rgba(255,253,244,0.95) 0%, rgba(255,250,235,0.55) 38%, rgba(250,243,225,0) 70%)',
            opacity: Math.max(cowVis, deckVis),
          }}
        />
        {/* technical grid, masked to the stage */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage:
              'linear-gradient(rgba(0,11,88,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(0,11,88,0.05) 1px, transparent 1px)',
            backgroundSize: '88px 88px',
            maskImage: 'radial-gradient(ellipse 46% 46% at 72% 50%, #000 0%, transparent 72%)',
            WebkitMaskImage: 'radial-gradient(ellipse 46% 46% at 72% 50%, #000 0%, transparent 72%)',
            opacity: 0.55 * Math.max(cowVis, deckVis),
          }}
        />

        {/* soft ground shadows */}
        <div
          style={{
            position: 'absolute',
            left: 1080,
            top: 706,
            width: 620,
            height: 52,
            borderRadius: '50%',
            background:
              'radial-gradient(ellipse at center, rgba(0,11,88,0.24) 0%, rgba(0,11,88,0.07) 46%, transparent 72%)',
            filter: 'blur(14px)',
            opacity: cowVis * 0.6,
          }}
        />
        <div
          style={{
            position: 'absolute',
            left: 950,
            top: 828,
            width: 880,
            height: 62,
            borderRadius: '50%',
            background:
              'radial-gradient(ellipse at center, rgba(0,11,88,0.26) 0%, rgba(0,11,88,0.08) 48%, transparent 72%)',
            filter: 'blur(18px)',
            opacity: deckVis * 0.62,
          }}
        />

        {/* watermark during the title */}
        <div
          style={{
            position: 'absolute',
            right: 56,
            top: 148,
            opacity: titleO * 0.055,
            transform: 'rotate(-8deg)',
          }}
        >
          <LogoMark size={700} color={PAL.ink} />
        </div>

        {/* weigh platform slides in under the hooves */}
        <div
          style={{
            position: 'absolute',
            left: 880,
            top: 620,
            width: 960,
            height: 320,
            zIndex: 9,
            opacity: deckVis,
            transform: `translateY(${(1 - deckIn) * 72}px)`,
          }}
        >
          <PlatformIllustration frame={frame} />
        </div>

        {/* one cow, two measurements */}
        <div
          style={{
            position: 'absolute',
            left: 990,
            top: 277,
            width: 700,
            zIndex: 10,
            opacity: cowVis,
            transform: `translateY(${(1 - cowIn) * 22}px)`,
          }}
        >
          <CowIllustration frame={frame} walking={frame < 660} live={frame < 660} />
        </div>

        <Header frame={frame} />

        {/* ---------------- title ---------------- */}
        <div style={{position: 'absolute', left: 120, top: 286, width: 940, zIndex: 20, opacity: titleO}}>
          <SpringText start={10} y={16} blur={3}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 16,
                fontFamily: GROTESK,
                fontSize: 14,
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                color: PAL.tealDeep,
              }}
            >
              <span style={{width: 40, height: 1, background: 'rgba(47,111,104,0.5)'}} />
              ដំណោះស្រាយរបស់យើង
            </div>
          </SpringText>
          <div
            style={{
              marginTop: 26,
              fontFamily: KH,
              fontSize: 116,
              fontWeight: 800,
              lineHeight: 1.35,
              color: PAL.ink,
              letterSpacing: 0,
            }}
          >
            <SpringText start={24} y={54} blur={9}>
              ពីការវាស់វែង
            </SpringText>
            <SpringText start={46} y={54} blur={9} style={{color: PAL.tealDeep, marginLeft: 104}}>
              ទៅការយល់ដឹង
            </SpringText>
          </div>
          <div style={{marginTop: 26, width: 620}}>
            <BodyText start={72}>
              ខ្សែកឆ្លាតវៃ + ស្ថានីយថ្លឹងទម្ងន់ → ការយល់ដឹងតែមួយ។
            </BodyText>
          </div>
        </div>

        {/* ---------------- scene 1: collar ---------------- */}
        <div style={{position: 'absolute', left: 120, top: 286, width: 700, zIndex: 20, opacity: collarO}}>
          <SceneKicker start={206} n="01" label="ការវាស់វែង" />
          <div
            style={{
              marginTop: 14,
              fontFamily: KH,
              fontSize: 92,
              fontWeight: 800,
              lineHeight: 1.4,
              color: PAL.ink,
              letterSpacing: 0,
            }}
          >
            <SpringText start={220} y={48} blur={8}>
              ខ្សែកឆ្លាតវៃ
            </SpringText>
          </div>
          <div style={{marginTop: 22}}>
            <BodyText start={240} width={600}>
              វាស់ចលនា និងសីតុណ្ហភាពគ្រប់ពេល — សម្រាប់សុខភាព ការលូតលាស់ និងការបង្កាត់ពូជ។
            </BodyText>
          </div>
          <div style={{marginTop: 34, display: 'flex', gap: 18, width: 664}}>
            <InstrumentTile start={272} frame={frame} label="IMU · ចលនា" value="62" unit="%" glyph="activity">
              <ActivityMeter frame={frame} value={62} />
            </InstrumentTile>
            <InstrumentTile start={286} frame={frame} label="សីតុណ្ហភាព" value="39.8" unit="°C" glyph="temp">
              <TempGauge value={39.8} />
            </InstrumentTile>
          </div>
        </div>

        {/* ---------------- scene 2: weigh station ---------------- */}
        <div style={{position: 'absolute', left: 120, top: 286, width: 720, zIndex: 20, opacity: platformO}}>
          <SceneKicker start={662} n="02" label="ការវាស់វែង" />
          <div
            style={{
              marginTop: 14,
              fontFamily: KH,
              fontSize: 86,
              fontWeight: 800,
              lineHeight: 1.4,
              color: PAL.ink,
              letterSpacing: 0,
            }}
          >
            <SpringText start={674} y={48} blur={8}>
              ស្ថានីយថ្លឹងទម្ងន់
            </SpringText>
          </div>
          <div style={{marginTop: 18}}>
            <BodyText start={692} width={600}>
              ថ្លឹងរាល់ថ្ងៃ ដើម្បីមើលការលូតលាស់ និងការផ្លាស់ប្តូរទម្ងន់។
            </BodyText>
          </div>
          <div style={{marginTop: 26, display: 'flex', alignItems: 'flex-end', gap: 16, opacity: progress(frame, 686, 14)}}>
            <span
              style={{
                fontFamily: ARCHIVO,
                fontSize: 152,
                fontWeight: 800,
                letterSpacing: '-0.055em',
                lineHeight: 0.9,
                color: PAL.ink,
                fontVariantNumeric: 'tabular-nums',
              }}
            >
              <Counter to={210} start={696} duration={78} />
            </span>
            <span style={{fontFamily: KH, fontSize: 32, color: '#5F6673', paddingBottom: 14}}>គ.ក.</span>
            <span
              style={{
                fontFamily: KH,
                fontSize: 15,
                color: PAL.tealDeep,
                marginBottom: 22,
                marginLeft: 6,
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                padding: '7px 14px',
                borderRadius: 999,
                border: '1px solid rgba(47,111,104,0.22)',
                background: 'rgba(255,253,247,0.65)',
              }}
            >
              <span
                style={{
                  width: 7,
                  height: 7,
                  borderRadius: 999,
                  background: PAL.tealDeep,
                  opacity: 0.55 + 0.45 * Math.sin(frame * 0.12),
                }}
              />
              ទម្ងន់ថ្ងៃនេះ
            </span>
          </div>
          <div style={{marginTop: 16, fontFamily: GROTESK, fontSize: 11, letterSpacing: '0.14em', textTransform: 'uppercase', color: '#7A8290'}}>
            ទម្ងន់ ៧ ថ្ងៃចុងក្រោយ
          </div>
          <div style={{marginTop: 8}}>
            <WeightChart draw={sparkDraw} />
          </div>
        </div>

        {/* ---------------- scene 3: field → gateway → cloud → insight ---------------- */}
        <div style={{position: 'absolute', inset: 0, zIndex: 20, opacity: insightO}}>
          <div
            style={{
              position: 'absolute',
              left: 720,
              top: 450,
              width: 720,
              height: 680,
              borderRadius: '50%',
              background:
                'radial-gradient(circle at center, rgba(31,200,190,0.2) 0%, rgba(31,200,190,0.05) 46%, transparent 70%)',
              filter: 'blur(6px)',
              opacity: mergeGlow,
            }}
          />
          <div style={{position: 'absolute', left: 120, top: 250, width: 820}}>
            <SceneKicker start={1124} n="03" label="ការតភ្ជាប់" />
            <div
              style={{
                marginTop: 12,
                fontFamily: KH,
                fontSize: 64,
                fontWeight: 800,
                lineHeight: 1.45,
                color: PAL.ink,
                letterSpacing: 0,
              }}
            >
              <SpringText start={1136} y={40} blur={7}>
                ពីទិន្នន័យ
              </SpringText>
              <SpringText start={1156} y={40} blur={7} style={{color: PAL.tealDeep}}>
                ទៅការយល់ដឹង
              </SpringText>
            </div>
            <SpringText start={1178} y={10} blur={3}>
              <div
                style={{
                  marginTop: 12,
                  fontFamily: KH,
                  fontSize: 20,
                  color: '#5F6673',
                }}
              >
                វាល → ច្រកទ្វារ → ក្លោដ → ការយល់ដឹង
              </div>
            </SpringText>
          </div>

          {/* field data */}
          <div
            style={{
              position: 'absolute',
              left: 120,
              top: 540,
              width: 330,
              display: 'flex',
              flexDirection: 'column',
              gap: 12,
              zIndex: 12,
            }}
          >
            {INPUT_ROWS.map((r, i) => (
              <InputRow
                key={r.label}
                start={1200 + i * 14}
                glyph={r.glyph}
                label={r.label}
                value={r.value}
                frame={frame}
              />
            ))}
          </div>

          {/* LoRa gateway — drawn as the radio mast itself */}
          <div
            style={{
              position: 'absolute',
              left: 500,
              top: 400,
              width: 220,
              height: 380,
              zIndex: 13,
              opacity: Math.min(1, gatewayP),
              transform: `translateY(${(1 - gatewayP) * 20}px)`,
            }}
          >
            <LoRaGateway frame={frame} />
            <div style={{marginTop: -8, textAlign: 'center'}}>
              <div style={{fontFamily: KH, fontSize: 18, fontWeight: 700, color: PAL.ink, lineHeight: 1.35}}>
                ច្រកទ្វារ LoRa
              </div>
              <div style={{fontFamily: GROTESK, fontSize: 9.5, letterSpacing: '0.16em', color: PAL.tealDeep, marginTop: 2}}>
                GATEWAY
              </div>
            </div>
          </div>

          {/* no-cellular badge */}
          <div
            style={{
              position: 'absolute',
              left: 440,
              top: 806,
              width: 360,
              zIndex: 14,
              opacity: Math.min(1, progress(frame, 1230, 18)),
              transform: `translateY(${(1 - progress(frame, 1230, 18)) * 12}px)`,
            }}
          >
            <div
              style={{
                background: PAL.card,
                border: `1px solid ${RULE}`,
                borderLeft: `3px solid ${PAL.tealDeep}`,
                boxShadow: '0 20px 40px -28px rgba(0,11,88,0.35)',
                padding: '14px 18px',
              }}
            >
              <div style={{display: 'flex', alignItems: 'center', gap: 10}}>
                <CellOffIcon size={24} />
                <span style={{fontFamily: KH, fontSize: 15.5, fontWeight: 700, color: PAL.ink, lineHeight: 1.4}}>
                  មិនត្រូវការអ៊ីនធឺណិតតាមទូរស័ព្ទ
                </span>
              </div>
              <div style={{marginTop: 6, fontFamily: KH, fontSize: 14, color: '#5F6673'}}>
                ដំណើរការនៅតំបន់ដាច់ស្រយាល
              </div>
            </div>
          </div>

          {/* cloud */}
          <div
            style={{
              position: 'absolute',
              left: 800,
              top: 566,
              width: 200,
              height: 190,
              zIndex: 13,
              opacity: Math.min(1, cloudP),
              transform: `translateY(${(1 - cloudP) * 20}px)`,
            }}
          >
            <div
              style={{
                width: '100%',
                height: '100%',
                background: PAL.card,
                border: `1px solid ${RULE}`,
                boxShadow: '0 26px 52px -32px rgba(0,11,88,0.4)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '10px 12px 14px',
              }}
            >
              <CloudIcon />
              <div style={{fontFamily: KH, fontSize: 21, fontWeight: 700, color: PAL.ink, lineHeight: 1.3}}>
                ក្លោដ
              </div>
              <div
                style={{
                  marginTop: 3,
                  fontFamily: GROTESK,
                  fontSize: 10,
                  letterSpacing: '0.14em',
                  color: PAL.tealDeep,
                }}
              >
                CLOUD · ANALYSIS
              </div>
            </div>
          </div>

          <FlowLayer frame={frame} opacity={progress(frame, 1198, 20)} />

          {/* insight list — text only, one line per condition */}
          <div
            style={{
              position: 'absolute',
              left: 1090,
              top: 500,
              width: 710,
              display: 'flex',
              flexDirection: 'column',
              gap: 8,
              zIndex: 12,
            }}
          >
            {OUTPUT_CARDS.map((c, i) => (
              <InsightRow key={c.label} start={1300 + i * 12} tile={c} frame={frame} />
            ))}
          </div>
        </div>

        {/* ---------------- scene 4: phone CTA ---------------- */}
        <div style={{position: 'absolute', inset: 0, zIndex: 25, opacity: phoneO}}>
          <div style={{position: 'absolute', left: 120, top: 250, width: 800}}>
            <SceneKicker start={1622} n="04" label="សកម្មភាព" />
            <div
              style={{
                marginTop: 12,
                fontFamily: KH,
                fontSize: 64,
                fontWeight: 800,
                lineHeight: 1.45,
                color: PAL.ink,
                letterSpacing: 0,
              }}
            >
              <SpringText start={1634} y={40} blur={7}>
                ដឹងទាន់ពេល
              </SpringText>
              <SpringText start={1654} y={40} blur={7} style={{color: PAL.tealDeep}}>
                ហៅពេទ្យសត្វ
              </SpringText>
            </div>
            <SpringText start={1672} y={14} blur={4}>
              <div style={{marginTop: 12, width: 620, fontFamily: KH, fontSize: 22, lineHeight: 1.7, color: '#46505F'}}>
                សញ្ញាអប្រក្រតី ព័ត៌មានជំងឺ និងសេចក្តីសង្ខេបសម្រាប់ពេទ្យសត្វ — នៅក្នុងទូរស័ព្ទតែមួយ។
              </div>
            </SpringText>

            <SpringText start={1690} y={18} blur={4}>
              <div style={{marginTop: 22, width: 620}}>
                {[
                  {n: '01', t: 'ជូនដំណឹង', d: 'សញ្ញាអប្រក្រតីដល់ទូរស័ព្ទ'},
                  {n: '02', t: 'យល់ដឹង', d: 'ព័ត៌មានជំងឺ និងហានិភ័យ'},
                  {n: '03', t: 'ហៅដោយខ្លួនឯង', d: 'ទាក់ទងពេទ្យសត្វដោយផ្ទាល់'},
                ].map((step, i) => (
                  <div
                    key={step.n}
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: 18,
                      padding: '13px 0',
                      borderTop: `1px solid ${i === 0 ? 'rgba(0,11,88,0.16)' : 'rgba(0,11,88,0.08)'}`,
                    }}
                  >
                    <span
                      style={{
                        fontFamily: GROTESK,
                        fontSize: 11,
                        letterSpacing: '0.16em',
                        color: PAL.tealDeep,
                        paddingTop: 5,
                      }}
                    >
                      {step.n}
                    </span>
                    <div>
                      <div style={{fontFamily: KH, fontSize: 21, fontWeight: 700, color: PAL.ink, lineHeight: 1.35}}>
                        {step.t}
                      </div>
                      <div style={{fontFamily: KH, fontSize: 14.5, color: '#5F6673', marginTop: 2}}>{step.d}</div>
                    </div>
                  </div>
                ))}
              </div>
            </SpringText>
          </div>

          <PhoneCTA frame={frame} />
        </div>

        {/* ---------------- end card ---------------- */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            zIndex: 30,
            opacity: endO,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 20,
          }}
        >
          <LogoMark size={112} color={PAL.ink} />
          <div
            style={{
              fontFamily: ARCHIVO,
              fontSize: 26,
              fontWeight: 800,
              letterSpacing: '0.2em',
              color: PAL.ink,
            }}
          >
            SOKSAT
          </div>
          <div style={{fontFamily: KH, fontSize: 19, fontWeight: 500, color: PAL.tealDeep}}>
            សុខភាព · ការលូតលាស់ · ការបង្កាត់ពូជ
          </div>
          <div
            style={{
              marginTop: 6,
              padding: '12px 28px',
              borderRadius: 999,
              background: PAL.ink,
              color: PAL.cream,
              fontFamily: KH,
              fontSize: 17,
              fontWeight: 600,
            }}
          >
            ចាប់ផ្តើមជាមួយ SOKSAT
          </div>
          <div style={{display: 'flex', alignItems: 'center', gap: 18, marginTop: 8}}>
            <HairRule start={2062} width={72} color="rgba(0,11,88,0.28)" />
            <span
              style={{
                fontFamily: GROTESK,
                fontSize: 14,
                letterSpacing: '0.24em',
                textTransform: 'uppercase',
                color: '#5F6673',
              }}
            >
              SOKSAT · soksat.app
            </span>
            <HairRule start={2062} width={72} color="rgba(0,11,88,0.28)" />
          </div>
        </div>

        <Footer />
      </AbsoluteFill>

      <WarmVignette strength={0.45} />
      <PaperGrain opacity={0.14} />
    </AbsoluteFill>
  );
};
