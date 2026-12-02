import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {Bell, MapPin, Home, Activity, User, Check, PhoneCall, Stethoscope} from 'lucide-react';
import {LogoMark} from '../components/Logo';
import {Counter} from '../components/ui';
import {khmerNum, progress, springIn, SPRING_POP, SPRING_SNAPPY, SPRING_SOFT} from '../lib/anim';
import {ARCHIVO, GROTESK, HairRule, KH, PAL, PaperGrain, SpringText, WarmVignette} from '../lib/paper';

/**
 * How It Works — 2D journey explainer (deck companion to SolutionOverview).
 * One continuous horizontal world; the camera pans station to station while
 * the dotted data path draws ahead of it:
 *
 *   cow + collar  →  LoRa gateway  →  platform (chart crosses threshold)  →
 *   phone alert  →  end card
 *
 * 30 s, silent, 1920×1080/60. Paper editorial palette, flat vector only.
 */

/* ------------------------------------------------------------------ */
/* World coordinates                                                    */
/* ------------------------------------------------------------------ */

/** world x → CSS x inside the 5440px-wide world container */
const OX = 520;
const at = (x: number) => x + OX;
const GROUND = 760;

const win = (frame: number, inStart: number, inDur: number, outStart: number, outDur: number) =>
  Math.min(progress(frame, inStart, inDur), 1 - progress(frame, outStart, outDur));

const smoothstep = (t: number) => t * t * (3 - 2 * t);

/** Piecewise keyframe track with eased glides between holds. */
const piecewise = (frame: number, keys: Array<[number, number]>) => {
  if (frame <= keys[0][0]) return keys[0][1];
  for (let i = 0; i < keys.length - 1; i++) {
    const [f0, v0] = keys[i];
    const [f1, v1] = keys[i + 1];
    if (frame >= f0 && frame <= f1) {
      const t = (frame - f0) / Math.max(1, f1 - f0);
      return v0 + (v1 - v0) * smoothstep(t);
    }
  }
  return keys[keys.length - 1][1];
};

/** Camera: viewport centre in world x. Stations hold, glides take 110f. */
const CAM: Array<[number, number]> = [
  [0, 480],
  [340, 480],
  [450, 1660],
  [800, 1660],
  [910, 2840],
  [1270, 2840],
  [1380, 3960],
  [1800, 3960],
];

/** Journey-path reveal cutoff in CSS x (matches the camera schedule). */
const REVEAL: Array<[number, number]> = [
  [0, at(772)],
  [340, at(772)],
  [450, at(1710)],
  [800, at(1710)],
  [910, at(2740)],
  [1270, at(2740)],
  [1380, at(4000)],
  [1800, at(4000)],
];

type Pt = {x: number; y: number};
const qbez = (p0: Pt, p1: Pt, p2: Pt, t: number): Pt => {
  const u = 1 - t;
  return {
    x: u * u * p0.x + 2 * u * t * p1.x + t * t * p2.x,
    y: u * u * p0.y + 2 * u * t * p1.y + t * t * p2.y,
  };
};

/* Key anchors (CSS space) for the journey path and the travelling packets. */
const COLLAR: Pt = {x: at(772), y: 597};
const TIP: Pt = {x: at(1710), y: 362};
const CLOUD_C: Pt = {x: at(2740), y: 240};
const PHONE_C: Pt = {x: at(4000), y: 230};

const PATH_D = [
  `M${COLLAR.x} ${COLLAR.y}`,
  `C ${at(1000)} 330, ${at(1460)} 200, ${TIP.x} ${TIP.y}`,
  `C ${at(1930)} 180, ${at(2480)} 140, ${CLOUD_C.x} ${CLOUD_C.y}`,
  `C ${at(3080)} 300, ${at(3760)} 260, ${PHONE_C.x} ${PHONE_C.y}`,
].join(' ');

/* ------------------------------------------------------------------ */
/* Scenery                                                              */
/* ------------------------------------------------------------------ */

const Tufts: React.FC = () => {
  const items = Array.from({length: 46}, (_, i) => ({
    x: 40 + ((i * 233) % 5360),
    y: GROUND + 14 + ((i * 97) % 110),
    s: 0.7 + ((i * 53) % 60) / 100,
    o: 0.3 + ((i * 29) % 40) / 100,
  }));
  return (
    <>
      {items.map((t, i) => (
        <svg
          key={i}
          width={14 * t.s}
          height={12 * t.s}
          viewBox="0 0 14 12"
          style={{position: 'absolute', left: t.x, top: t.y, opacity: t.o, overflow: 'visible'}}
        >
          <path
            d="M2 11 L3.4 1 M6 11 L6 -1 M10 11 L8.6 1"
            stroke={PAL.ink}
            strokeWidth={1.5 * t.s}
            strokeLinecap="round"
            fill="none"
          />
        </svg>
      ))}
    </>
  );
};

const Palm: React.FC<{x: number; scale?: number; opacity?: number}> = ({x, scale = 1, opacity = 0.55}) => (
  <svg
    width={140 * scale}
    height={340 * scale}
    viewBox="0 0 140 340"
    style={{position: 'absolute', left: at(x) - 70 * scale, top: GROUND - 336 * scale, opacity, overflow: 'visible'}}
  >
    <path
      d="M70 330 C66 250 60 168 76 96"
      stroke={PAL.ink}
      strokeWidth={7}
      strokeLinecap="round"
      fill="none"
    />
    <g stroke={PAL.ink} strokeWidth={5} strokeLinecap="round" fill="none">
      <path d="M76 96 C52 84 32 88 16 104" />
      <path d="M76 96 C56 66 32 56 12 62" />
      <path d="M76 96 C92 60 116 50 136 56" />
      <path d="M76 96 C100 82 120 84 134 98" />
      <path d="M76 96 C72 72 76 48 90 36" />
      <path d="M76 96 C84 74 102 62 120 50" />
    </g>
    <circle cx={76} cy={96} r={7} fill={PAL.ink} />
  </svg>
);

const SkyCloud: React.FC<{x: number; y: number; s?: number; drift?: number}> = ({x, y, s = 1, drift = 0}) => (
  <svg
    width={360 * s}
    height={200 * s}
    viewBox="0 0 360 200"
    style={{
      position: 'absolute',
      left: at(x) + drift - 180 * s,
      top: y - 100 * s,
      opacity: 0.5,
      overflow: 'visible',
    }}
  >
    <path
      d="M84 148 C46 148 34 116 56 102 C46 70 76 48 106 58 C118 26 164 18 186 44 C210 24 252 32 258 64 C292 60 314 84 306 110 C326 118 322 146 296 148 Z"
      fill={PAL.bone}
      stroke="rgba(0,11,88,0.30)"
      strokeWidth={2.4}
    />
  </svg>
);

const Ground: React.FC = () => (
  <>
    <div style={{position: 'absolute', left: 0, top: GROUND, width: 5440, height: 320, background: '#EFE5CC'}} />
    <div style={{position: 'absolute', left: 0, top: GROUND + 170, width: 5440, height: 150, background: 'rgba(0,11,88,0.045)'}} />
    <svg width={5440} height={20} viewBox="0 0 5440 20" preserveAspectRatio="none"
      style={{position: 'absolute', left: 0, top: GROUND - 10, overflow: 'visible'}}>
      <path
        d="M0 10 C 480 6 960 14 1440 10 C 1920 6 2400 14 2880 10 C 3360 6 3840 14 4320 10 C 4800 6 5200 12 5440 10"
        stroke="rgba(0,11,88,0.28)"
        strokeWidth={1.6}
        fill="none"
      />
    </svg>
  </>
);

/* ------------------------------------------------------------------ */
/* Station 1 — cow with smart collar                                     */
/* ------------------------------------------------------------------ */

const Cow: React.FC<{frame: number; bg?: boolean; flip?: boolean}> = ({frame, bg, flip}) => {
  const tailA = Math.sin(frame * 0.05) * 7;
  const led = 0.45 + 0.55 * Math.max(0, Math.sin(frame * 0.22));
  const spots = bg ? 'rgba(47,111,104,0.45)' : PAL.teal;
  const stroke = bg ? 'rgba(0,11,88,0.55)' : PAL.ink;
  const bodyFill = bg ? '#F5EDD8' : PAL.paper2;
  const snoutFill = bg ? '#F0E6CC' : PAL.bone;
  return (
    <svg width={520} height={360} viewBox="0 0 520 360" style={{overflow: 'visible', display: 'block'}}>
      <g>
        {/* legs */}
        <rect x={98} y={252} width={26} height={80} rx={12} fill="#E7DFC9" stroke={stroke} strokeWidth={2.4} />
        <rect x={152} y={252} width={26} height={80} rx={12} fill={bodyFill} stroke={stroke} strokeWidth={2.4} />
        <rect x={318} y={252} width={26} height={80} rx={12} fill="#E7DFC9" stroke={stroke} strokeWidth={2.4} />
        <rect x={372} y={252} width={26} height={80} rx={12} fill={bodyFill} stroke={stroke} strokeWidth={2.4} />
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
        {/* ear + horn */}
        <path d="M404 96 C382 82 364 86 356 102 C370 110 392 108 404 96 Z" fill={snoutFill} stroke={stroke} strokeWidth={2.4} />
        <path d="M436 78 C434 58 442 46 458 42 C454 58 452 68 450 78 Z" fill="#C9C2A8" stroke={stroke} strokeWidth={2.2} />
        {/* head */}
        <circle cx={452} cy={128} r={54} fill={bodyFill} stroke={stroke} strokeWidth={2.8} />
        <circle cx={466} cy={108} r={5.5} fill={PAL.ink} />
        {/* snout */}
        <rect x={466} y={138} width={60} height={44} rx={22} fill={snoutFill} stroke={stroke} strokeWidth={2.4} />
        <circle cx={486} cy={160} r={3.2} fill={PAL.ink} opacity={0.75} />
        <circle cx={506} cy={160} r={3.2} fill={PAL.ink} opacity={0.75} />
        {/* collar */}
        <rect
          x={400}
          y={112}
          width={64}
          height={26}
          rx={13}
          fill={PAL.tealDeep}
          stroke={stroke}
          strokeWidth={2.4}
          transform="rotate(-20 432 125)"
        />
        {/* device box */}
        <rect x={414} y={150} width={38} height={36} rx={9} fill={PAL.ink} stroke={PAL.ink} strokeWidth={2} />
        <circle cx={433} cy={168} r={4.5} fill="#8FF6EA" opacity={led} />
        {!bg ? (
          <g stroke="#1FC8BE" strokeWidth={3} strokeLinecap="round" fill="none">
            <path d="M455 154 A 30 30 0 0 1 473 184" opacity={0.75 * Math.max(0, Math.sin(frame * 0.09))} />
            <path d="M466 148 A 48 48 0 0 1 492 196" opacity={0.6 * Math.max(0, Math.sin(frame * 0.09 - 1.1))} />
            <path d="M477 142 A 66 66 0 0 1 512 208" opacity={0.45 * Math.max(0, Math.sin(frame * 0.09 - 2.2))} />
          </g>
        ) : null}
      </g>
    </svg>
  );
};

const ChipCard: React.FC<{
  label: string;
  value: React.ReactNode;
  start: number;
  left: number;
  top: number;
  /** Frame at which the chip fades off as the camera leaves station 1. */
  outStart?: number;
}> = ({label, value, start, left, top, outStart = 462}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const p = springIn(frame, fps, start, SPRING_SNAPPY);
  const out = 1 - progress(frame, outStart, 60);
  return (
    <div
      style={{
        position: 'absolute',
        left: at(left),
        top,
        background: PAL.card,
        border: '1px solid rgba(0,11,88,0.16)',
        borderRadius: 10,
        padding: '10px 18px',
        boxShadow: '0 10px 24px rgba(0,11,88,0.10)',
        opacity: p * out,
        transform: `translateY(${(1 - p) * 16}px)`,
        display: 'flex',
        alignItems: 'baseline',
        gap: 14,
      }}
    >
      <span style={{fontFamily: KH, fontSize: 15, color: '#6A6F72'}}>{label}</span>
      <span style={{fontFamily: ARCHIVO, fontSize: 25, fontWeight: 700, color: PAL.ink, letterSpacing: '-0.01em'}}>
        {value}
      </span>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* Station 2 — LoRa gateway                                             */
/* ------------------------------------------------------------------ */

const Gateway: React.FC<{frame: number}> = ({frame}) => {
  const arrivals = [445, 520, 595, 670, 745];
  let m = 0;
  for (const a of arrivals) {
    if (frame >= a && frame <= a + 30) m = Math.max(m, 1 - (frame - a) / 30);
  }
  const env = progress(frame, 430, 24) * (1 - progress(frame, 800, 40));
  const arc = (i: number) => Math.max(0, Math.sin(frame * 0.09 - i * 1.1)) * env;
  const rungs = [130, 175, 220, 265, 310];
  return (
    <svg width={300} height={420} viewBox="0 0 300 420" style={{overflow: 'visible', display: 'block'}}>
      <ellipse cx={150} cy={404} rx={110} ry={12} fill="rgba(0,11,88,0.10)" />
      {/* rails */}
      <path d="M120 400 L150 70 M180 400 L150 70" stroke={PAL.ink} strokeWidth={5} strokeLinecap="round" />
      {rungs.map((y, i) => {
        const w = 52 - (y - 130) * 0.05;
        return <line key={i} x1={150 - w} x2={150 + w} y1={y} y2={y} stroke={PAL.ink} strokeWidth={3.4} strokeLinecap="round" />;
      })}
      <line x1={150} y1={70} x2={150} y2={26} stroke={PAL.ink} strokeWidth={4.6} strokeLinecap="round" />
      <circle cx={150} cy={22} r={6} fill="#8FF6EA" stroke={PAL.ink} strokeWidth={2.4} />
      {/* rx arcs */}
      <g stroke={PAL.tealDeep} strokeWidth={3.2} strokeLinecap="round" fill="none">
        <path d="M165 4 A26 26 0 0 1 165 40" opacity={0.25 + 0.75 * Math.max(arc(0), m)} />
        <path d="M177 -10 A42 42 0 0 1 177 54" opacity={0.2 + 0.8 * Math.max(arc(1), m * 0.8)} />
        <path d="M189 -24 A58 58 0 0 1 189 68" opacity={0.15 + 0.85 * Math.max(arc(2), m * 0.6)} />
      </g>
      {/* cabinet */}
      <rect x={96} y={356} width={108} height={44} rx={10} fill={PAL.ink} />
      <circle cx={118} cy={378} r={5} fill="#8FF6EA" opacity={0.3 + 0.7 * m} />
      <circle cx={140} cy={378} r={5} fill="rgba(143,246,234,0.4)" />
      <line x1={160} y1={372} x2={192} y2={372} stroke="rgba(255,255,255,0.35)" strokeWidth={2.4} strokeLinecap="round" />
      <line x1={160} y1={382} x2={182} y2={382} stroke="rgba(255,255,255,0.2)" strokeWidth={2.4} strokeLinecap="round" />
    </svg>
  );
};

/* ------------------------------------------------------------------ */
/* Station 3 — platform card with fever chart                            */
/* ------------------------------------------------------------------ */

const CHART_DATA = [38.6, 38.7, 38.6, 38.8, 38.9, 39.0, 38.9, 39.1, 39.3, 39.2, 39.5, 39.6, 39.7, 39.8];
const X_LABELS = ['06:00', '', '', '09:00', '', '', '12:00', '', '', '15:00', '', '', '18:00'];

const FeverChart: React.FC<{frame: number}> = ({frame}) => {
  const w = 580;
  const h = 250;
  const pad = {l: 62, r: 26, t: 30, b: 42};
  const innerW = w - pad.l - pad.r;
  const innerH = h - pad.t - pad.b;
  const lo = 38.2;
  const hi = 40.2;
  const px = (i: number) => pad.l + (i / (CHART_DATA.length - 1)) * innerW;
  const py = (v: number) => pad.t + innerH - ((v - lo) / (hi - lo)) * innerH;

  const points = CHART_DATA.map((v, i) => [px(i), py(v)] as const);
  const path = points.map(([x, y], i) => `${i === 0 ? 'M' : 'L'}${x.toFixed(1)} ${y.toFixed(1)}`).join(' ');
  const area = `${path} L ${px(CHART_DATA.length - 1).toFixed(1)} ${pad.t + innerH} L ${pad.l} ${pad.t + innerH} Z`;

  let length = 0;
  for (let i = 1; i < points.length; i++) {
    length += Math.hypot(points[i][0] - points[i - 1][0], points[i][1] - points[i - 1][1]);
  }

  const draw = progress(frame, 1000, 160);
  const hot = progress(frame, 1165, 24);
  const lastX = px(CHART_DATA.length - 1);
  const lastY = py(CHART_DATA[CHART_DATA.length - 1]);

  return (
    <svg width={w} height={h} style={{display: 'block', overflow: 'visible'}}>
      {[38.5, 39.0, 39.5, 40.0].map((v) => (
        <g key={v}>
          <line x1={pad.l} x2={w - pad.r} y1={py(v)} y2={py(v)} stroke="rgba(0,11,88,0.09)" strokeWidth={1} />
          <text x={pad.l - 10} y={py(v) + 4} textAnchor="end" fontFamily={GROTESK} fontSize={12} fill="#8A8D80">
            {v.toFixed(1)}
          </text>
        </g>
      ))}
      {X_LABELS.map((label, i) =>
        label ? (
          <text key={i} x={px(i)} y={h - 10} textAnchor="middle" fontFamily={GROTESK} fontSize={11.5} fill="#8A8D80">
            {label}
          </text>
        ) : null,
      )}
      {/* alert threshold */}
      <g opacity={progress(frame, 985, 30)}>
        <line
          x1={pad.l}
          x2={w - pad.r}
          y1={py(39.2)}
          y2={py(39.2)}
          stroke={PAL.signal}
          strokeWidth={1.6}
          strokeDasharray="7 6"
          opacity={0.9}
        />
        <text x={pad.l + 8} y={py(39.2) - 8} fontFamily={KH} fontSize={13} fill={PAL.signal} fontWeight={600}>
          កម្រិតព្រមាន 39.2°C
        </text>
      </g>
      <path d={area} fill={PAL.tealDeep} opacity={0.1 * draw} />
      <path
        d={path}
        fill="none"
        stroke={PAL.tealDeep}
        strokeWidth={2.4}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray={`${length} ${length}`}
        strokeDashoffset={length * (1 - draw)}
      />
      {/* crossing point + value badge */}
      {hot > 0 ? (
        <g opacity={hot}>
          <circle cx={lastX} cy={lastY} r={14} fill="none" stroke={PAL.signal} strokeWidth={1.6} opacity={0.5} />
          <circle cx={lastX} cy={lastY} r={8} fill={PAL.signal} />
          <rect x={lastX - 128} y={lastY - 44} width={112} height={34} rx={8} fill={PAL.signal} />
          <text
            x={lastX - 72}
            y={lastY - 21}
            textAnchor="middle"
            fontFamily={ARCHIVO}
            fontSize={16}
            fontWeight={700}
            fill="#FFFDF7"
          >
            39.8°C
          </text>
        </g>
      ) : null}
    </svg>
  );
};

const ChartCard: React.FC<{frame: number}> = ({frame}) => {
  const {fps} = useVideoConfig();
  const p = springIn(frame, fps, 940, SPRING_SOFT);
  const alertP = springIn(frame, fps, 1205, SPRING_SNAPPY);
  // Fade with the camera departure so no card sliver lingers into station 4.
  const out = 1 - progress(frame, 1270, 70);
  return (
    <div
      style={{
        position: 'absolute',
        left: at(2380),
        top: 400,
        width: 620,
        background: PAL.card,
        border: '1px solid rgba(0,11,88,0.15)',
        borderRadius: 14,
        padding: '20px 20px 18px',
        boxShadow: '0 18px 40px rgba(0,11,88,0.10)',
        opacity: p * out,
        transform: `translateY(${(1 - p) * 30}px)`,
      }}
    >
      <div style={{display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6}}>
        <span
          style={{
            width: 9,
            height: 9,
            borderRadius: 999,
            background: PAL.tealDeep,
            boxShadow: `0 0 10px ${PAL.tealDeep}`,
            opacity: 0.55 + 0.45 * Math.max(0, Math.sin(frame * 0.15)),
          }}
        />
        <span style={{fontFamily: KH, fontSize: 17, fontWeight: 700, color: PAL.ink}}>សីតុណ្ហភាព · #KH-007</span>
        <span
          style={{
            marginLeft: 'auto',
            fontFamily: GROTESK,
            fontSize: 10.5,
            letterSpacing: '0.14em',
            color: '#8A8D80',
          }}
        >
          LIVE
        </span>
      </div>
      <FeverChart frame={frame} />
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          marginTop: 2,
          opacity: alertP,
          transform: `translateY(${(1 - alertP) * 10}px)`,
        }}
      >
        <span
          style={{
            width: 10,
            height: 10,
            borderRadius: 999,
            background: PAL.signal,
            boxShadow: `0 0 12px ${PAL.signal}`,
            opacity: 0.6 + 0.4 * Math.max(0, Math.sin(frame * 0.2)),
            flexShrink: 0,
          }}
        />
        <span style={{fontFamily: KH, fontSize: 15.5, fontWeight: 600, color: PAL.signal}}>
          ខ្ពស់ជាងកម្រិត — ផ្ញើការជូនដំណឹង
        </span>
      </div>
    </div>
  );
};

const PlatformCloud: React.FC<{frame: number}> = ({frame}) => {
  const {fps} = useVideoConfig();
  const p = springIn(frame, fps, 920, SPRING_SOFT);
  const out = 1 - progress(frame, 1270, 70);
  return (
    <svg
      width={360}
      height={200}
      viewBox="0 0 360 200"
      style={{
        position: 'absolute',
        left: at(2560),
        top: 140,
        opacity: p * out,
        transform: `translateY(${(1 - p) * -22}px)`,
        overflow: 'visible',
      }}
    >
      <path
        d="M84 148 C46 148 34 116 56 102 C46 70 76 48 106 58 C118 26 164 18 186 44 C210 24 252 32 258 64 C292 60 314 84 306 110 C326 118 322 146 296 148 Z"
        fill={PAL.bone}
        stroke={PAL.ink}
        strokeWidth={2.8}
      />
      <text x={180} y={118} textAnchor="middle" fontFamily={GROTESK} fontSize={13} letterSpacing="0.2em" fill="rgba(0,11,88,0.55)">
        SOKSAT
      </text>
      <circle cx={110} cy={160} r={4} fill={PAL.tealDeep} opacity={0.7} />
      <circle cx={180} cy={164} r={4} fill={PAL.tealDeep} opacity={0.7} />
      <circle cx={250} cy={160} r={4} fill={PAL.tealDeep} opacity={0.7} />
    </svg>
  );
};

/* ------------------------------------------------------------------ */
/* Station 4 — farmer + phone alert                                     */
/* ------------------------------------------------------------------ */

const Farmer: React.FC<{frame: number}> = ({frame}) => {
  const {fps} = useVideoConfig();
  const p = springIn(frame, fps, 1330, SPRING_SOFT);
  const bob = Math.sin(frame * 0.045) * 2;
  return (
    <svg
      width={240}
      height={380}
      viewBox="0 0 240 380"
      style={{
        position: 'absolute',
        left: at(3620),
        top: GROUND - 374,
        opacity: p,
        transform: `translateY(${(1 - p) * 24}px)`,
        overflow: 'visible',
      }}
    >
      <g transform={`translate(0 ${bob})`}>
        {/* sarong */}
        <path d="M78 272 L162 272 L172 366 L68 366 Z" fill={PAL.olive} stroke={PAL.ink} strokeWidth={2.6} />
        <path d="M96 272 L92 366 M126 272 L126 366 M146 272 L152 366" stroke="rgba(0,11,88,0.35)" strokeWidth={1.8} fill="none" />
        {/* shirt */}
        <path d="M84 148 C74 190 70 232 72 274 L168 274 C170 232 166 190 156 148 C134 160 106 160 84 148 Z" fill={PAL.paper2} stroke={PAL.ink} strokeWidth={2.8} />
        {/* krama scarf */}
        <path d="M96 122 L144 122 L150 142 L90 142 Z" fill={PAL.ochre} stroke={PAL.ink} strokeWidth={2.4} />
        <path d="M132 142 C138 172 132 194 124 214 L108 212 C114 188 118 164 114 144 Z" fill={PAL.ochre} stroke={PAL.ink} strokeWidth={2.4} />
        <path d="M100 130 L104 138 M112 126 L116 134 M124 124 L128 132" stroke="rgba(0,11,88,0.45)" strokeWidth={1.6} />
        {/* arms — right arm raised toward the phone */}
        <path d="M152 166 C178 156 198 140 212 120" stroke={PAL.ink} strokeWidth={13} strokeLinecap="round" fill="none" />
        <circle cx={214} cy={118} r={9} fill={PAL.paper2} stroke={PAL.ink} strokeWidth={2.4} />
        <path d="M92 160 C82 190 78 218 80 244" stroke={PAL.ink} strokeWidth={13} strokeLinecap="round" fill="none" />
        {/* head */}
        <circle cx={120} cy={100} r={22} fill={PAL.paper2} stroke={PAL.ink} strokeWidth={2.8} />
        <circle cx={112} cy={98} r={2.6} fill={PAL.ink} />
        <circle cx={128} cy={98} r={2.6} fill={PAL.ink} />
        <path d="M112 110 Q120 116 128 110" stroke={PAL.ink} strokeWidth={2} fill="none" strokeLinecap="round" />
        {/* conical hat */}
        <path d="M34 84 L120 36 L206 84 C156 72 84 72 34 84 Z" fill="#E7DFC9" stroke={PAL.ink} strokeWidth={2.6} strokeLinejoin="round" />
        <path d="M34 84 C84 74 156 74 206 84" stroke="rgba(0,11,88,0.4)" strokeWidth={1.6} fill="none" />
      </g>
    </svg>
  );
};

const PhoneAlert: React.FC<{frame: number}> = ({frame}) => {
  const {fps} = useVideoConfig();
  const p = springIn(frame, fps, 1340, SPRING_SOFT);
  const notif = springIn(frame, fps, 1410, SPRING_SNAPPY);
  const buzzEnv = frame >= 1400 && frame <= 1446 ? Math.sin(((frame - 1400) / 46) * Math.PI) : 0;
  const dx = Math.sin(frame * 2.9) * 4 * buzzEnv;
  const rot = Math.sin(frame * 2.3) * 1.5 * buzzEnv;
  const badge = springIn(frame, fps, 1418, SPRING_POP);
  const pulse = 0.6 + 0.4 * Math.max(0, Math.sin(frame * 0.18));

  // Story phases inside the phone: notification → call the vet → cow saved.
  const aO = 1 - progress(frame, 1588, 45);
  const bO = win(frame, 1612, 46, 1786, 44);
  const cO = progress(frame, 1812, 46);
  const cta = springIn(frame, fps, 1500, SPRING_SNAPPY);
  const tapEnv = frame >= 1552 && frame <= 1600 ? Math.sin(((frame - 1552) / 48) * Math.PI) : 0;
  const connected = frame >= 1698;
  const callClock = `00:${String(Math.max(0, Math.floor((frame - 1698) / 30))).padStart(2, '0')}`;

  return (
    <div
      style={{
        position: 'absolute',
        left: at(3860),
        top: 200,
        width: 280,
        height: 560,
        background: '#FFFDF7',
        border: `3px solid ${PAL.ink}`,
        borderRadius: 44,
        padding: '18px 16px',
        fontFamily: KH,
        opacity: p,
        transform: `translate(${dx}px, ${(1 - p) * 40}px) rotate(${rot}deg)`,
        boxShadow: '0 24px 48px rgba(0,11,88,0.18)',
      }}
    >
      {/* badge */}
      <div
        style={{
          position: 'absolute',
          right: 22,
          top: -14,
          width: 36,
          height: 36,
          borderRadius: 999,
          background: PAL.signal,
          border: `3px solid ${PAL.paper}`,
          color: '#FFFDF7',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: 17,
          fontWeight: 700,
          opacity: badge * (1 - progress(frame, 1640, 30)),
          transform: `scale(${0.6 + badge * 0.4 + (badge > 0 ? pulse * 0.05 : 0)})`,
          boxShadow: `0 0 ${18 * pulse}px rgba(214,69,53,0.55)`,
        }}
      >
        {khmerNum(1)}
      </div>
      {/* notch + status */}
      <div style={{width: 92, height: 20, borderRadius: 999, background: PAL.ink, margin: '0 auto 10px'}} />
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14}}>
        <span style={{fontFamily: GROTESK, fontSize: 12, fontWeight: 600, color: PAL.ink}}>9:41</span>
        <div style={{display: 'flex', alignItems: 'center', gap: 4}}>
          <span style={{width: 18, height: 10, border: `1.5px solid ${PAL.ink}`, borderRadius: 3, padding: 1}}>
            <span style={{display: 'block', width: '70%', height: '100%', background: PAL.ink, borderRadius: 1}} />
          </span>
        </div>
      </div>
      {/* app header */}
      <div style={{display: 'flex', alignItems: 'center', gap: 8, padding: '2px 6px 10px'}}>
        <LogoMark size={22} color={PAL.ink} />
        <span style={{fontSize: 15, fontWeight: 700, color: PAL.ink}}>សុខសត្វ</span>
      </div>
      <div style={{position: 'relative', height: 424, marginTop: 2}}>
        {/* A — alert */}
        <div style={{position: 'absolute', inset: 0, opacity: aO}}>
      {/* notification card */}
      <div
        style={{
          background: PAL.card,
          border: '1px solid rgba(0,11,88,0.14)',
          borderRadius: 16,
          padding: '12px 14px',
          display: 'flex',
          gap: 11,
          opacity: notif,
          transform: `translateY(${(1 - notif) * -26}px)`,
          boxShadow: '0 10px 22px rgba(0,11,88,0.10)',
        }}
      >
        <span
          style={{
            width: 34,
            height: 34,
            borderRadius: 999,
            flexShrink: 0,
            background: '#FBE4DC',
            color: PAL.signal,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Bell size={17} strokeWidth={2.1} />
        </span>
        <div style={{display: 'flex', flexDirection: 'column', gap: 3, minWidth: 0}}>
          <span style={{fontSize: 13.5, fontWeight: 700, color: PAL.ink}}>ការជូនដំណឹងថ្មី</span>
          <span style={{fontSize: 12, color: '#5A5F63', lineHeight: 1.6}}>
            #KH-007 សីតុណ្ហភាព 39.8°C — ខ្ពស់ជាងកម្រិត
          </span>
          <span style={{fontFamily: GROTESK, fontSize: 9.5, color: '#9A9D90'}}>ឥឡូវនេះ</span>
        </div>
      </div>
      {/* location row */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 6,
          marginTop: 12,
          padding: '0 6px',
          opacity: notif,
        }}
      >
        <MapPin size={13} color={PAL.signal} />
        <span style={{fontSize: 12, color: '#5A5F63'}}>
          #KH-007 • <span style={{color: PAL.ink, fontWeight: 600}}>វាលខាងជើង</span>
        </span>
      </div>
      {/* live readings */}
      <div
        style={{
          display: 'flex',
          gap: 8,
          marginTop: 14,
          opacity: notif,
          transform: `translateY(${(1 - notif) * -10}px)`,
        }}
      >
        {[
          {label: 'សីតុណ្ហភាព', value: '39.8°C', hot: true},
          {label: 'ចលនា', value: '62%', hot: false},
        ].map((r) => (
          <div
            key={r.label}
            style={{
              flex: 1,
              background: PAL.card,
              border: '1px solid rgba(0,11,88,0.12)',
              borderRadius: 12,
              padding: '9px 10px',
            }}
          >
            <div style={{fontSize: 10.5, color: '#8A8D80'}}>{r.label}</div>
            <div
              style={{
                fontFamily: GROTESK,
                fontSize: 18,
                fontWeight: 700,
                marginTop: 2,
                color: r.hot ? PAL.signal : PAL.ink,
              }}
            >
              {r.value}
            </div>
          </div>
        ))}
      </div>
      {/* herd peek */}
      <div style={{marginTop: 16, opacity: notif}}>
        <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 6px 8px'}}>
          <span style={{fontSize: 12, fontWeight: 700, color: PAL.ink}}>ហ្វូងសត្វ</span>
          <span style={{fontFamily: GROTESK, fontSize: 9.5, letterSpacing: '0.12em', color: '#9A9D90'}}>LIVE</span>
        </div>
        {[
          {id: '#KH-007', temp: '39.8°C', hot: true},
          {id: '#KH-012', temp: '38.4°C', hot: false},
        ].map((row) => (
          <div
            key={row.id}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              background: row.hot ? '#FBEBE4' : PAL.card,
              border: '1px solid rgba(0,11,88,0.10)',
              borderRadius: 10,
              padding: '8px 10px',
              marginBottom: 6,
            }}
          >
            <span
              style={{
                width: 7,
                height: 7,
                borderRadius: 999,
                flexShrink: 0,
                background: row.hot ? PAL.signal : PAL.tealDeep,
              }}
            />
            <span style={{fontFamily: GROTESK, fontSize: 11.5, fontWeight: 600, color: PAL.ink}}>{row.id}</span>
            <span
              style={{
                marginLeft: 'auto',
                fontFamily: GROTESK,
                fontSize: 11.5,
                fontWeight: 700,
                color: row.hot ? PAL.signal : PAL.ink,
              }}
            >
              {row.temp}
            </span>
          </div>
        ))}
      </div>
      {/* call the vet */}
      <div
        style={{
          position: 'relative',
          marginTop: 14,
          padding: '11px 0',
          borderRadius: 12,
          background: PAL.ink,
          color: '#FFFDF7',
          textAlign: 'center',
          fontSize: 13,
          fontWeight: 700,
          fontFamily: KH,
          opacity: cta,
          transform: `translateY(${(1 - cta) * 8}px)`,
        }}
      >
        <PhoneCall size={14} style={{verticalAlign: '-2px', marginRight: 7}} />
        ហៅពេទ្យសត្វ
        {tapEnv > 0 ? (
          <span
            style={{
              position: 'absolute',
              inset: -4,
              borderRadius: 16,
              border: '2px solid rgba(255,253,247,0.95)',
              opacity: 0.55 * tapEnv,
              transform: `scale(${1 + 0.1 * tapEnv})`,
            }}
          />
        ) : null}
      </div>
        </div>
        {/* B — vet call */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            opacity: bO,
            transform: `translateY(${(1 - bO) * 14}px)`,
          }}
        >
          <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: 4}}>
            <div style={{position: 'relative', width: 88, height: 88}}>
              <span
                style={{
                  position: 'absolute',
                  inset: 0,
                  borderRadius: 999,
                  border: '1.5px solid rgba(47,111,104,0.4)',
                  transform: `scale(${1 + 0.18 * pulse})`,
                  opacity: 0.55,
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  inset: 9,
                  borderRadius: 999,
                  background: PAL.tealDeep,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Stethoscope size={30} color="#FFFDF7" strokeWidth={1.7} />
              </div>
            </div>
            <div style={{marginTop: 12, fontSize: 10, letterSpacing: '0.16em', color: '#8A8D80'}}>ពេទ្យសត្វ</div>
            <div style={{marginTop: 4, fontSize: 16, fontWeight: 700, color: PAL.ink}}>លោក សុភាព</div>
            <div style={{marginTop: 3, fontFamily: GROTESK, fontSize: 10.5, color: '#7A7C76'}}>
              កំពង់ឆ្នាំង · 12 គ.ម.
            </div>
            <div style={{display: 'flex', alignItems: 'center', gap: 6, marginTop: 16}}>
              <span
                style={{
                  width: 7,
                  height: 7,
                  borderRadius: 999,
                  background: connected ? PAL.tealDeep : PAL.ochre,
                  opacity: 0.55 + 0.45 * pulse,
                }}
              />
              <span style={{fontSize: 12, fontWeight: 600, color: PAL.ink}}>
                {connected ? 'បានភ្ជាប់' : 'កំពុងហៅ…'}
              </span>
              {connected ? (
                <span style={{fontFamily: GROTESK, fontSize: 11.5, color: '#6A6F72'}}>{callClock}</span>
              ) : null}
            </div>
            <div
              style={{
                marginTop: 16,
                width: '100%',
                background: PAL.card,
                border: '1px solid rgba(0,11,88,0.12)',
                borderRadius: 12,
                padding: '10px 12px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <span style={{fontSize: 11.5, color: '#5A5F63'}}>#KH-007 · សីតុណ្ហភាព</span>
              <span style={{fontFamily: GROTESK, fontSize: 14, fontWeight: 700, color: PAL.signal}}>39.8°C</span>
            </div>
            <div
              style={{
                marginTop: 8,
                width: '100%',
                background: PAL.card,
                border: '1px solid rgba(0,11,88,0.12)',
                borderRadius: 12,
                padding: '10px 12px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <span style={{fontSize: 11.5, color: '#5A5F63'}}>ទីតាំង</span>
              <span style={{fontSize: 11.5, fontWeight: 600, color: PAL.ink}}>វាលខាងជើង</span>
            </div>
          </div>
        </div>
        {/* C — cow saved */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            opacity: cO,
            transform: `translateY(${(1 - cO) * 14}px)`,
          }}
        >
          <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: 2}}>
            <div style={{position: 'relative', width: 180, height: 124}}>
              <div style={{transform: 'scale(0.34)', transformOrigin: 'top left', width: 520, height: 360}}>
                <Cow frame={frame} />
              </div>
                <span
                  style={{
                    position: 'absolute',
                    right: -12,
                    top: 0,
                    width: 34,
                    height: 34,
                    borderRadius: 999,
                    background: PAL.tealDeep,
                    border: '3px solid #FFFDF7',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    transform: `scale(${0.7 + 0.3 * cO})`,
                    boxShadow: '0 6px 14px rgba(0,11,88,0.18)',
                  }}
                >
                <Check size={18} color="#FFFDF7" strokeWidth={3} />
              </span>
            </div>
            <div
              style={{
                marginTop: 8,
                fontSize: 15.5,
                fontWeight: 800,
                color: PAL.ink,
                textAlign: 'center',
                lineHeight: 1.6,
              }}
            >
              គោ #KH-007 បានសង្គ្រោះ
            </div>
            <div
              style={{
                marginTop: 4,
                fontSize: 11,
                color: '#5A5F63',
                textAlign: 'center',
                lineHeight: 1.7,
                width: '92%',
              }}
            >
              ពេទ្យសត្វបានពិនិត្យ និងព្យាបាលទាន់ពេល
            </div>
            <div
              style={{
                marginTop: 14,
                width: '100%',
                background: PAL.card,
                border: '1px solid rgba(0,11,88,0.12)',
                borderRadius: 12,
                padding: '10px 12px',
              }}
            >
              <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
                <span style={{fontSize: 11.5, color: '#5A5F63'}}>សីតុណ្ហភាព · ឥឡូវ</span>
                <span style={{fontFamily: GROTESK, fontSize: 14, fontWeight: 700, color: PAL.tealDeep}}>
                  <Counter from={39.8} to={38.9} decimals={1} start={1832} duration={110} suffix="°C" />
                </span>
              </div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 6,
                  marginTop: 7,
                  opacity: springIn(frame, fps, 1940, SPRING_SNAPPY),
                }}
              >
                <span style={{width: 6, height: 6, borderRadius: 999, background: PAL.tealDeep}} />
                <span style={{fontSize: 11, fontWeight: 600, color: PAL.tealDeep}}>ធម្មតា</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* tab bar */}
      <div
        style={{
          position: 'absolute',
          left: 16,
          right: 16,
          bottom: 12,
          display: 'flex',
          justifyContent: 'space-around',
          alignItems: 'center',
          borderTop: '1px solid rgba(0,11,88,0.10)',
          paddingTop: 11,
          opacity: notif,
        }}
      >
        <Home size={17} color={frame >= 1790 ? PAL.ink : '#B3AD9C'} strokeWidth={2} />
        <Activity size={17} color="#B3AD9C" strokeWidth={2} />
        <Bell size={17} color={frame >= 1790 ? '#B3AD9C' : PAL.signal} strokeWidth={2.2} />
        <User size={17} color="#B3AD9C" strokeWidth={2} />
      </div>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* Travelling packets                                                   */
/* ------------------------------------------------------------------ */

const Packet: React.FC<{x: number; y: number; o: number; r?: number; color?: string}> = ({x, y, o, r = 13, color}) => (
  <div
    style={{
      position: 'absolute',
      left: x - r,
      top: y - r,
      width: r * 2,
      height: r * 2,
      borderRadius: 999,
      background: color ?? PAL.tealDeep,
      opacity: o,
      boxShadow: color ? `0 0 16px ${color}` : `0 0 14px rgba(47,111,104,0.55)`,
    }}
  />
);

const SEG1: [Pt, Pt, Pt] = [COLLAR, {x: at(1220), y: 250}, TIP];
const SEG3: [Pt, Pt, Pt] = [CLOUD_C, {x: at(3400), y: 290}, PHONE_C];

const Packets: React.FC<{frame: number}> = ({frame}) => {
  const starts = [350, 425, 500, 575, 650];
  return (
    <>
      {starts.map((s, i) => {
        const t = (frame - s) / 95;
        if (t < 0 || t > 1) return null;
        const pt = qbez(SEG1[0], SEG1[1], SEG1[2], t);
        const fade = Math.min(1, t * 6, (1 - t) * 6);
        return <Packet key={`p1-${i}`} x={pt.x} y={pt.y} o={0.9 * fade} />;
      })}
      {[1250, 1330].map((s, i) => {
        const t = (frame - s) / 130;
        if (t < 0 || t > 1) return null;
        const pt = qbez(SEG3[0], SEG3[1], SEG3[2], t);
        const fade = Math.min(1, t * 5, (1 - t) * 5);
        return <Packet key={`p3-${i}`} x={pt.x} y={pt.y} o={0.95 * fade} r={14} color={PAL.signal} />;
      })}
    </>
  );
};

/* ------------------------------------------------------------------ */
/* Station text blocks + journey path                                   */
/* ------------------------------------------------------------------ */

const StationText: React.FC<{
  kicker: string;
  heading: string;
  sub?: string;
  start: number;
  left: number;
  top: number;
  width?: number;
  headingSize?: number;
  /** Frame at which the whole block fades out as the camera departs. */
  outStart?: number;
}> = ({kicker, heading, sub, start, left, top, width = 420, headingSize = 46, outStart}) => {
  const frame = useCurrentFrame();
  const out = outStart === undefined ? 1 : 1 - progress(frame, outStart, 70);
  return (
    <div style={{position: 'absolute', left: at(left), top, width, opacity: out}}>
    <SpringText start={start} y={18} blur={4}>
      <div style={{fontFamily: GROTESK, fontSize: 13.5, letterSpacing: '0.18em', color: PAL.tealDeep}}>
        {kicker}
      </div>
    </SpringText>
    <SpringText start={start + 14} y={30} blur={6}>
      <div style={{marginTop: 10, fontFamily: KH, fontSize: headingSize, fontWeight: 800, color: PAL.ink, lineHeight: 1.45}}>
        {heading}
      </div>
    </SpringText>
    {sub ? (
      <SpringText start={start + 30} y={16} blur={3}>
        <div style={{marginTop: 10, fontFamily: KH, fontSize: 18, color: '#5A6270', lineHeight: 1.85, width: width - 40}}>
          {sub}
        </div>
      </SpringText>
    ) : null}
    </div>
  );
};

const JourneyPath: React.FC<{frame: number}> = ({frame}) => {
  const revealX = piecewise(frame, REVEAL);
  return (
    <svg
      width={5440}
      height={1080}
      viewBox="0 0 5440 1080"
      style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', pointerEvents: 'none'}}
    >
      <defs>
        <clipPath id="jk-reveal">
          <rect x={0} y={0} width={Math.max(0, revealX)} height={1080} />
        </clipPath>
      </defs>
      {/* untravelled path, faint */}
      <path
        d={PATH_D}
        fill="none"
        stroke="rgba(0,11,88,0.13)"
        strokeWidth={2.6}
        strokeDasharray="2.5 17"
        strokeLinecap="round"
      />
      {/* travelled path, flowing */}
      <g clipPath="url(#jk-reveal)">
        <path
          d={PATH_D}
          fill="none"
          stroke={PAL.tealDeep}
          strokeWidth={3}
          strokeDasharray="2.5 17"
          strokeLinecap="round"
          strokeDashoffset={-frame * 1.35}
        />
      </g>
    </svg>
  );
};

/* ------------------------------------------------------------------ */
/* Viewport chrome                                                      */
/* ------------------------------------------------------------------ */

const STEPS = [
  {n: '01', label: 'ការវាស់វែង', at: 0},
  {n: '02', label: 'បញ្ជូនទិន្នន័យ', at: 340},
  {n: '03', label: 'ការវិភាគ', at: 800},
  {n: '04', label: 'ការជូនដំណឹង', at: 1270},
  {n: '05', label: 'ការសង្គ្រោះ', at: 1560},
];

const StepTracker: React.FC<{frame: number}> = ({frame}) => {
  const {fps} = useVideoConfig();
  const activeIdx = frame < 340 ? 0 : frame < 800 ? 1 : frame < 1270 ? 2 : frame < 1560 ? 3 : 4;
  return (
    <div
      style={{
        position: 'absolute',
        left: 0,
        right: 0,
        bottom: 96,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 18,
        zIndex: 12,
      }}
    >
      {STEPS.map((s, i) => {
        const revealed = frame >= s.at - 6;
        const p = revealed ? springIn(frame, fps, s.at, SPRING_SNAPPY) : 0;
        const active = i === activeIdx;
        const done = i < activeIdx;
        return (
          <React.Fragment key={s.n}>
            {i > 0 ? (
              <div
                style={{
                  width: 84,
                  height: 1.5,
                  background: done || active ? 'rgba(0,11,88,0.4)' : 'rgba(0,11,88,0.14)',
                  transform: `scaleX(${revealed ? 1 : 0})`,
                  transformOrigin: 'left center',
                  opacity: p,
                }}
              />
            ) : null}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                opacity: p * (active ? 1 : done ? 0.5 : 0.32),
              }}
            >
              {active ? (
                <span
                  style={{
                    width: 8,
                    height: 8,
                    borderRadius: 999,
                    background: PAL.tealDeep,
                    boxShadow: `0 0 10px rgba(47,111,104,0.6)`,
                    opacity: 0.6 + 0.4 * Math.max(0, Math.sin(frame * 0.15)),
                  }}
                />
              ) : null}
              <span style={{fontFamily: GROTESK, fontSize: 12, fontWeight: 600, letterSpacing: '0.1em', color: PAL.ink}}>
                {s.n}
              </span>
              <span style={{fontFamily: KH, fontSize: 15, fontWeight: 600, color: PAL.ink}}>{s.label}</span>
            </div>
          </React.Fragment>
        );
      })}
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* Composition                                                          */
/* ------------------------------------------------------------------ */

export const HowItWorks: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const cam = piecewise(frame, CAM);
  const titleO = win(frame, 8, 24, 300, 40);
  const endO = progress(frame, 2145, 55);

  const cowP = springIn(frame, fps, 16, SPRING_SOFT);

  return (
    <AbsoluteFill style={{background: PAL.paper, fontFamily: KH, overflow: 'hidden'}}>
      {/* ------------------------------ world ------------------------------ */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: 5440,
          height: 1080,
          transform: `translateX(${440 - cam}px)`,
          willChange: 'transform',
        }}
      >
        <Ground />

        {/* sky */}
        <SkyCloud x={180} y={160} s={0.55} drift={frame * 0.03} />
        <SkyCloud x={1050} y={150} s={0.4} drift={frame * 0.02} />
        <SkyCloud x={2350} y={150} s={0.45} drift={frame * 0.025} />
        <SkyCloud x={3550} y={150} s={0.5} drift={frame * 0.02} />

        <Palm x={1120} scale={0.9} opacity={0.5} />
        <Palm x={2210} scale={0.6} opacity={0.32} />

        <Tufts />

        {/* background herd cow — stands behind the hero cow, never in a station */}
        <div style={{position: 'absolute', left: at(-180), top: GROUND - 190, transform: 'scaleX(-1)', opacity: 0.85}}>
          <Cow frame={frame} bg />
        </div>

        <JourneyPath frame={frame} />

        {/* station 1 — cow */}
        <div
          style={{
            position: 'absolute',
            left: at(340),
            top: GROUND - 330,
            opacity: cowP,
            transform: `translateY(${(1 - cowP) * 46}px)`,
          }}
        >
          <Cow frame={frame} />
        </div>
        <div style={{position: 'absolute', left: at(340), top: GROUND + 34, display: 'flex', alignItems: 'center', gap: 8}}>
          <span style={{width: 26, height: 2, background: PAL.tealDeep, opacity: 0.8}} />
          <span style={{fontFamily: KH, fontSize: 16, color: '#5A6270'}}>កូឡាឆ្លាតវៃ</span>
        </div>
        <ChipCard
          label="សីតុណ្ហភាព"
          value={<Counter to={39.8} from={38.6} decimals={1} start={190} duration={140} suffix="°C" />}
          start={190}
          left={880}
          top={468}
        />
        <ChipCard
          label="ចលនា"
          value={<Counter to={62} start={240} duration={70} suffix="%" />}
          start={240}
          left={880}
          top={556}
        />

        {/* station 2 — gateway */}
        <div style={{position: 'absolute', left: at(1560), top: GROUND - 420}}>
          <Gateway frame={frame} />
        </div>
        <StationText
          kicker="បញ្ជូនទិន្នន័យ · 02"
          heading="ហ្គេតវ៉េ LoRa"
          sub="ទទួលស៊ីញ៉ាលពីកូឡា — ផ្ញើទៅវេទិកា"
          start={470}
          left={1930}
          top={420}
          width={420}
          outStart={800}
        />

        {/* station 3 — platform */}
        <PlatformCloud frame={frame} />
        <ChartCard frame={frame} />
        <StationText
          kicker="ការវិភាគ · 03"
          heading="វេទិកាសុខសត្វ"
          sub="ប្រៀបធៀបទិន្នន័យថ្មី នឹងកម្រិតព្រមាន"
          start={950}
          left={3060}
          top={430}
          width={450}
          headingSize={42}
          outStart={1270}
        />

        {/* station 4 — farmer + phone */}
        <Farmer frame={frame} />
        <PhoneAlert frame={frame} />
        <StationText
          kicker="ដល់ដៃកសិករ · 04"
          heading="ដឹងភ្លាមៗ"
          sub="គ្រប់ទីកន្លែង គ្រប់ពេល"
          start={1400}
          left={4210}
          top={430}
          width={480}
          headingSize={52}
          outStart={1560}
        />
        <StationText
          kicker="ការសង្គ្រោះ · 05"
          heading="ហៅពេទ្យសត្វ"
          sub="ព្យាបាលទាន់ពេល — គោបានសង្គ្រោះ"
          start={1630}
          left={4210}
          top={430}
          width={480}
          headingSize={48}
        />
      </div>

      {/* --------------------------- viewport chrome --------------------------- */}
      {/* faint mark behind the title */}
      <div style={{position: 'absolute', right: -60, top: 40, opacity: titleO * 0.06, transform: 'rotate(-9deg)'}}>
        <LogoMark size={520} color={PAL.ink} />
      </div>

      {/* brand line */}
      <div style={{position: 'absolute', left: 92, top: 64, display: 'flex', alignItems: 'center', gap: 12, zIndex: 10}}>
        <LogoMark size={30} color={PAL.ink} />
        <span style={{fontFamily: ARCHIVO, fontSize: 19, fontWeight: 800, letterSpacing: '0.16em', color: PAL.ink}}>
          SOKSAT
        </span>
        <span
          style={{
            fontFamily: GROTESK,
            fontSize: 10.5,
            letterSpacing: '0.15em',
            color: '#7A8290',
            marginLeft: 8,
            textTransform: 'uppercase',
          }}
        >
          តើវាដំណើរការដូចម្តេច · How it works
        </span>
      </div>

      {/* title (station 1 only) */}
      <div style={{position: 'absolute', left: 120, top: 168, width: 700, zIndex: 10, opacity: titleO}}>
        <SpringText start={10} y={24} blur={5}>
          <div style={{fontFamily: GROTESK, fontSize: 14.5, letterSpacing: '0.2em', textTransform: 'uppercase', color: PAL.tealDeep}}>
            ដំណោះស្រាយរបស់យើង
          </div>
        </SpringText>
        <div style={{marginTop: 18, fontFamily: KH, fontSize: 92, fontWeight: 800, lineHeight: 1.42, color: PAL.ink, letterSpacing: '-0.01em'}}>
          <SpringText start={24} y={54} blur={8}>ពីវាល</SpringText>
          <SpringText start={46} y={54} blur={8} style={{color: PAL.tealDeep}}>ដល់ដៃអ្នក</SpringText>
        </div>
        <SpringText start={66} y={18} blur={4}>
          <div style={{marginTop: 16, fontFamily: KH, fontSize: 21, color: '#5A6270', lineHeight: 1.8, width: 560}}>
            ដំណើរទិន្នន័យទាំងមូល — ក្នុងប៉ុន្មានវិនាទី
          </div>
        </SpringText>
      </div>

      <StepTracker frame={frame} />

      {/* footer */}
      <div
        style={{
          position: 'absolute',
          left: 92,
          right: 92,
          bottom: 56,
          display: 'flex',
          justifyContent: 'space-between',
          fontFamily: GROTESK,
          fontSize: 11,
          letterSpacing: '0.12em',
          textTransform: 'uppercase',
          color: '#7A7C76',
          zIndex: 10,
        }}
      >
        <span>សុខសត្វ · ដំណោះស្រាយ</span>
        <span>SOKSAT / 07B</span>
      </div>

      {/* ------------------------------ end card ------------------------------ */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: 20,
          opacity: endO,
          background: PAL.paper,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 24,
        }}
      >
        <LogoMark size={120} color={PAL.ink} />
        <div style={{fontFamily: KH, fontSize: 56, fontWeight: 700, color: PAL.ink, lineHeight: 1.6, textAlign: 'center', maxWidth: 1200}}>
          ដឹងមុនពេលយឺតពេល
        </div>
        <div style={{display: 'flex', alignItems: 'center', gap: 16, marginTop: 6}}>
          <HairRule start={2170} width={70} color="rgba(0,11,88,0.28)" />
          <span style={{fontFamily: GROTESK, fontSize: 15, letterSpacing: '0.24em', textTransform: 'uppercase', color: '#6A6F72'}}>
            SOKSAT · soksat.app
          </span>
          <HairRule start={2170} width={70} color="rgba(0,11,88,0.28)" />
        </div>
      </div>

      <WarmVignette strength={0.45} />
      <PaperGrain opacity={0.16} />
    </AbsoluteFill>
  );
};