import React from 'react';
import {AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {BrowserFrame} from '../components/BrowserFrame';
import {LogoLockup, LogoMark} from '../components/Logo';
import {Callout, Cursor, Grain, Reveal, Vignette, WordReveal} from '../components/ui';
import {C, GRAD, NUM, SANS} from '../theme';
import {CursorKey, easeInOut, progress, springIn, SPRING_SOFT, clamp01} from '../lib/anim';
import {FONT_ARCHIVO} from '../lib/fonts';

/**
 * SoftwareDemo — 60s tour of the real Soksat management app.
 *
 * Every screen is a real 1440px capture of the shipped UI captured from the running
 * app at ~/pramanak/soksat-app. The camera, cursor, callouts and side rail are the only synthetic
 * layers; nothing inside the browser is redrawn.
 */

const DUR = 3600;
const BW = 1500;
const BX = 56;
const BY = 46;
const DESIGN_W = 1440;
const DESIGN_H = 900;

type CalloutSpec = {
  at: number;
  x: number;
  y: number;
  label: string;
  sub: string;
  dir?: 'left' | 'right';
  width?: number;
};

type Beat = {
  id: string;
  from: number;
  to: number;
  url: string;
  image: string;
  imgH: number;
  title: string;
  sub: string;
  bullets: string[];
  z0: number;
  z1: number;
  focus: [number, number];
  cursor?: CursorKey[];
  callouts: CalloutSpec[];
};

const BEATS: Beat[] = [
  {
    id: 'dashboard',
    from: 270,
    to: 800,
    url: 'soksat.app/dashboard',
    image: 'software-demo/dashboard.png',
    imgH: 1320,
    title: 'ថ្ងៃនេះ',
    sub: 'សង្ខេបសុខភាពហ្វូង និងការងារត្រូវធ្វើ ក្នុងមួយផ្ទាំង',
    bullets: ['សត្វត្រូវពិនិត្យ', 'ការងារត្រូវធ្វើ', 'ស្ថានភាពឧបករណ៍'],
    z0: 1.0,
    z1: 1.0,
    focus: [920, 480],
    cursor: [
      {at: 30, x: 980, y: 800},
      {at: 260, x: 1200, y: 640},
    ],
    callouts: [],
  },
  {
    id: 'alerts',
    from: 800,
    to: 1300,
    url: 'soksat.app/alerts',
    image: 'software-demo/alerts.png',
    imgH: 900,
    title: 'ការជូនដំណឹង',
    sub: '1 ការជូនដំណឹងធ្ងន់ធ្ងរ ក្នុងចំណោម 33',
    bullets: ['33 ការជូនដំណឹង', '1 ធ្ងន់ធ្ងរ', 'តម្រងតាមកម្រិត'],
    z0: 1.0,
    z1: 1.0,
    focus: [720, 450],
    cursor: [
      {at: 40, x: 920, y: 700},
      {at: 300, x: 1270, y: 480, click: true},
    ],
    callouts: [
      {
        at: 90,
        x: 700,
        y: 600,
        label: '1 ធ្ងន់ធ្ងរ · #KH-004',
        sub: '40.3°C · ពិនិត្យភ្លាមៗ',
        dir: 'right',
        width: 280,
      },
    ],
  },
  {
    id: 'review',
    from: 1300,
    to: 1840,
    url: 'soksat.app/alerts/#KH-004',
    image: 'software-demo/alert-review.png',
    imgH: 1937,
    title: 'ពិនិត្យការជូនដំណឹង',
    sub: 'សីតុណ្ហភាព 40.3°C ខ្ពស់ជាងកម្រិត 39.5°C',
    bullets: ['40.3°C · កម្រិត 39.5°C', 'ទិន្នន័យឧបករណ៍ CLR-1004', 'ការវិនិច្ឆ័យ'],
    z0: 1.0,
    z1: 1.0,
    focus: [720, 330],
    cursor: [
      {at: 40, x: 900, y: 660},
      {at: 260, x: 527, y: 505, click: true},
    ],
    callouts: [
      {
        at: 100,
        x: 1200,
        y: 320,
        label: '40.3°C',
        sub: 'ខ្ពស់ជាងកម្រិត 39.5°C',
        dir: 'left',
        width: 270,
      },
    ],
  },
  {
    id: 'tasks',
    from: 1840,
    to: 2200,
    url: 'soksat.app/tasks',
    image: 'software-demo/tasks.png',
    imgH: 1205,
    title: 'កិច្ចការ',
    sub: 'ការងារដែលបានចាត់តាំងឱ្យកសិករ',
    bullets: ['អ្នកទទួលបន្ទុក', 'កាលបរិច្ឆេទកំណត់', 'លទ្ធផលការងារ'],
    z0: 1.0,
    z1: 1.0,
    focus: [800, 500],
    cursor: [
      {at: 30, x: 950, y: 820},
      {at: 180, x: 1050, y: 736, click: true},
    ],
    callouts: [
      {
        at: 60,
        x: 760,
        y: 800,
        label: 'KH-004 · បានបញ្ចប់',
        sub: 'លទ្ធផលធម្មតា',
        dir: 'right',
        width: 270,
      },
    ],
  },
  {
    id: 'followups',
    from: 2200,
    to: 2530,
    url: 'soksat.app/follow-ups',
    image: 'software-demo/follow-ups.png',
    imgH: 900,
    title: 'ការតាមដានត្រូវតាម',
    sub: 'តាមដានរាល់ការផ្លាស់ប្តូរសុខភាព',
    bullets: ['កាលបរិច្ឆេទ', 'អ្នកទទួលបន្ទុក', 'ប្រភពការជូនដំណឹង'],
    z0: 1.0,
    z1: 1.0,
    focus: [760, 500],
    cursor: [
      {at: 30, x: 1050, y: 700},
      {at: 170, x: 1000, y: 443},
    ],
    callouts: [
      {
        at: 50,
        x: 700,
        y: 520,
        label: 'ការតាមដានបន្ត',
        sub: 'KH-004 · ការព្យាបាល',
        dir: 'right',
        width: 260,
      },
    ],
  },
  {
    id: 'monitoring',
    from: 2530,
    to: 3010,
    url: 'soksat.app/monitoring',
    image: 'software-demo/monitoring.png',
    imgH: 1307,
    title: 'ការតាមដាន',
    sub: 'ទិន្នន័យផ្ទាល់ពីឧបករណ៍ និងសុខភាពសត្វ',
    bullets: ['សីតុណ្ហភាព', 'សកម្មភាព', 'ទម្ងន់ និងការលូតលាស់'],
    z0: 1.0,
    z1: 1.0,
    focus: [720, 450],
    cursor: [
      {at: 40, x: 1000, y: 700},
      {at: 240, x: 900, y: 650},
    ],
    callouts: [
      {
        at: 60,
        x: 1050,
        y: 560,
        label: 'សីតុណ្ហភាព 7 ថ្ងៃ',
        sub: 'ខ្ពស់ជាងកម្រិត 39.5°C',
        dir: 'left',
        width: 270,
      },
    ],
  },
];

const PHONE_BEAT = {
  from: 3010,
  to: 3400,
  title: 'នៅក្នុងដៃកសិករ',
  sub: 'ការជូនដំណឹងដល់ទូរស័ព្ទភ្លាមៗ',
  bullets: ['ការជូនដំណឹង', 'សីតុណ្ហភាព', 'ពិនិត្យភ្លាមៗ'],
  image: 'software-demo/phone.png',
  imgH: 2658,
};

/* ------------------------------------------------------------------ */
/* Stage                                                               */
/* ------------------------------------------------------------------ */

const LightStage: React.FC = () => (
  <AbsoluteFill
    style={{
      background: [
        'radial-gradient(60% 50% at 18% 12%, rgba(0,106,103,0.10) 0%, rgba(0,106,103,0) 60%)',
        'radial-gradient(55% 60% at 92% 88%, rgba(0,11,88,0.10) 0%, rgba(0,11,88,0) 62%)',
        'linear-gradient(180deg, #EEEFF3 0%, #E8EAEF 100%)',
      ].join(','),
    }}
  >
    <AbsoluteFill
      style={{
        backgroundImage: 'radial-gradient(rgba(0,11,88,0.10) 1px, transparent 1px)',
        backgroundSize: '28px 28px',
        opacity: 0.5,
      }}
    />
  </AbsoluteFill>
);

const Rail: React.FC<{beat: Beat | typeof PHONE_BEAT; index: number; globalFrame: number; local: number; total: number}> = ({
  beat,
  index,
  globalFrame,
  local,
  total,
}) => {
  const lead = springIn(globalFrame, 60, beat.from + 6, SPRING_SOFT);
  const fill = progress(local, 0, 40);
  const steps = 7;
  return (
    <div style={{position: 'absolute', left: 1590, top: 68, width: 274}}>
      <div
        style={{
          position: 'absolute',
          left: -22,
          top: 2,
          width: 1,
          height: 940,
          background: 'rgba(0,11,88,0.09)',
        }}
      />
      <div
        style={{
          fontFamily: `"${FONT_ARCHIVO}", sans-serif`,
          fontSize: 128,
          fontWeight: 700,
          lineHeight: 0.92,
          letterSpacing: '-0.05em',
          color: 'rgba(0,11,88,0.07)',
          transform: `translateY(${(1 - lead) * 18}px)`,
        }}
      >
        {String(index + 1).padStart(2, '0')}
      </div>
      <Reveal start={beat.from + 8} y={16} blur={4}>
        <div
          style={{
            fontFamily: SANS,
            fontSize: 18,
            fontWeight: 600,
            letterSpacing: '0.1em',
            color: C.teal,
            marginTop: 2,
          }}
        >
          ជំហាន {String(index + 1).padStart(2, '0')}
        </div>
      </Reveal>
      <Reveal start={beat.from + 16} y={22} blur={5}>
        <div
          style={{
            fontFamily: SANS,
            fontSize: 37,
            fontWeight: 700,
            lineHeight: 1.45,
            color: C.navy,
            marginTop: 12,
            letterSpacing: '-0.005em',
          }}
        >
          {beat.title}
        </div>
      </Reveal>
      <Reveal start={beat.from + 30} y={18} blur={4}>
        <div style={{fontFamily: SANS, fontSize: 19, lineHeight: 1.72, color: '#525252', marginTop: 8}}>
          {beat.sub}
        </div>
      </Reveal>
      <div style={{marginTop: 26, display: 'flex', flexDirection: 'column', gap: 12}}>
        {beat.bullets.map((bullet, i) => (
          <Reveal key={bullet} start={beat.from + 46 + i * 12} y={14} blur={3}>
            <div style={{display: 'flex', alignItems: 'flex-start', gap: 11}}>
              <span
                style={{
                  width: 6,
                  height: 6,
                  borderRadius: 999,
                  background: C.teal,
                  marginTop: 10,
                  flexShrink: 0,
                }}
              />
              <span style={{fontFamily: SANS, fontSize: 17, lineHeight: 1.6, color: '#404040'}}>{bullet}</span>
            </div>
          </Reveal>
        ))}
      </div>
      <div style={{position: 'absolute', top: 902, left: 0, display: 'flex', gap: 6, width: 274}}>
        {Array.from({length: steps}).map((_, i) => (
          <div key={i} style={{flex: 1, height: 4, borderRadius: 999, background: 'rgba(0,11,88,0.12)', overflow: 'hidden'}}>
            <div
              style={{
                height: '100%',
                background: i === index ? C.teal : C.navy,
                transformOrigin: 'left center',
                transform: `scaleX(${i < index ? 1 : i === index ? fill : 0})`,
                opacity: i === index ? 1 : 0.55,
              }}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* Screen                                                              */
/* ------------------------------------------------------------------ */

const Screen: React.FC<{beat: Beat; local: number; globalFrame: number}> = ({beat, local, globalFrame}) => {
  const dur = beat.to - beat.from;
  const p = easeInOut(clamp01(local / dur));
  const z = beat.z0 + (beat.z1 - beat.z0) * p;
  const [fx, fy] = beat.focus;

  let tx = (DESIGN_W / 2 - fx) * (z - 1);
  let ty = (DESIGN_H / 2 - fy) * (z - 1);
  tx = Math.min(0, Math.max(DESIGN_W * (1 - z), tx));
  ty = Math.min(0, Math.max(DESIGN_H - beat.imgH * z, ty));

  return (
    <div style={{position: 'absolute', inset: 0, overflow: 'hidden', background: '#F8F8F8'}}>
      <div
        style={{
          position: 'absolute',
          left: 0,
          top: 0,
          width: DESIGN_W,
          height: beat.imgH,
          transform: `translate(${tx}px, ${ty}px) scale(${z})`,
          transformOrigin: '50% 50%',
        }}
      >
        <Img src={staticFile(beat.image)} style={{width: DESIGN_W, display: 'block'}} />
        {beat.callouts.map((c) => (
          <Callout
            key={`${c.label}-${c.at}`}
            frame={globalFrame}
            start={beat.from + c.at}
            x={c.x}
            y={c.y}
            label={c.label}
            sub={c.sub}
            dir={c.dir}
            width={c.width}
            tone="light"
            accent={C.teal}
          />
        ))}
        {beat.cursor ? (
          <Cursor
            frame={local}
            keys={beat.cursor}
            fade={{inAt: 16, outAt: dur - 10}}
            color="#0B1220"
            tint={C.teal}
          />
        ) : null}
      </div>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* Phone beat                                                          */
/* ------------------------------------------------------------------ */

const PhoneBeat: React.FC<{local: number; globalFrame: number; index: number}> = ({local, globalFrame, index}) => {
  const dur = PHONE_BEAT.to - PHONE_BEAT.from;
  const p = easeInOut(clamp01(local / dur));
  const pan = interpolate(p, [0, 1], [0, 770]);
  const S = 1.06;
  return (
    <AbsoluteFill>
      <div
        style={{
          position: 'absolute',
          left: 300,
          top: 40,
          width: 390 * S,
          height: 844 * S,
          borderRadius: 52 * S,
          overflow: 'hidden',
          boxShadow: '0 60px 120px rgba(0,11,88,0.30), 0 18px 40px rgba(0,11,88,0.18), 0 0 0 10px #0A0A12',
          border: '1px solid rgba(255,255,255,0.2)',
        }}
      >
        <div style={{position: 'absolute', inset: 0, overflow: 'hidden'}}>
          <Img
            src={staticFile(PHONE_BEAT.image)}
            style={{
              width: 390,
              display: 'block',
              transform: `scale(${S}) translateY(${-pan}px)`,
              transformOrigin: 'top left',
            }}
          />
        </div>
      </div>
      <Rail beat={PHONE_BEAT} index={index} globalFrame={globalFrame} local={local} total={dur} />
    </AbsoluteFill>
  );
};

/* ------------------------------------------------------------------ */
/* Intro / end                                                         */
/* ------------------------------------------------------------------ */

const Intro: React.FC<{frame: number}> = ({frame}) => {
  const out = progress(frame, 205, 70);
  const {fps} = useVideoConfig();
  const lift = springIn(frame, fps, 0, SPRING_SOFT);
  return (
    <AbsoluteFill
      style={{
        background: GRAD.stage,
        alignItems: 'center',
        justifyContent: 'center',
        opacity: 1 - out,
        transform: `scale(${1 + out * 0.04})`,
      }}
    >
      <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 26}}>
        <div style={{transform: `translateY(${(1 - lift) * 26}px)`, opacity: lift}}>
          <LogoMark size={92} color={C.white} glow="rgba(31,200,190,0.45)" />
        </div>
        <WordReveal
          text="សុខសត្វ"
          start={18}
          step={5}
          rise={54}
          style={{justifyContent: 'center'}}
          wordStyle={{
            fontFamily: SANS,
            fontSize: 104,
            fontWeight: 800,
            lineHeight: 1.35,
            color: C.white,
            letterSpacing: '0.01em',
          }}
        />
        <Reveal start={64} y={20} blur={6}>
          <div
            style={{
              fontFamily: SANS,
              fontSize: 32,
              lineHeight: 1.7,
              color: 'rgba(255,255,255,0.66)',
              textAlign: 'center',
            }}
          >
            គ្រប់គ្រងសុខភាពហ្វូងគោ ពីទិន្នន័យ ដល់សកម្មភាព
          </div>
        </Reveal>
        <Reveal start={98} y={16} blur={4}>
          <div
            style={{
              marginTop: 6,
              padding: '8px 18px',
              borderRadius: 999,
              border: '1px solid rgba(121,237,228,0.32)',
              fontFamily: SANS,
              fontSize: 18,
              fontWeight: 500,
              letterSpacing: '0.14em',
              color: C.tealSoft,
            }}
          >
            ការបង្ហាញកម្មវិធី
          </div>
        </Reveal>
      </div>
    </AbsoluteFill>
  );
};

const EndCard: React.FC<{frame: number}> = ({frame}) => {
  const o = progress(frame, 3350, 60);
  return (
    <AbsoluteFill
      style={{
        background: GRAD.stage,
        alignItems: 'center',
        justifyContent: 'center',
        opacity: o,
      }}
    >
      <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 42}}>
        <Reveal start={3372} y={26} blur={6}>
          <LogoLockup size={116} color={C.white} wordColor={C.white} subtitle="SOKSAT" subtitleColor={C.tealSoft} gap={28} />
        </Reveal>
        <Reveal start={3400} y={22} blur={5}>
          <div
            style={{
              fontFamily: SANS,
              fontSize: 68,
              fontWeight: 700,
              color: C.cream,
              lineHeight: 1.5,
              textAlign: 'center',
            }}
          >
            ដឹងមុនពេលយឺតពេល
          </div>
        </Reveal>
        <Reveal start={3428} y={16} blur={4}>
          <div
            style={{
              fontFamily: NUM,
              fontSize: 36,
              letterSpacing: '0.04em',
              color: 'rgba(255,255,255,0.62)',
            }}
          >
            soksat.app
          </div>
        </Reveal>
      </div>
    </AbsoluteFill>
  );
};

/* ------------------------------------------------------------------ */
/* Composition                                                         */
/* ------------------------------------------------------------------ */

const FADE = 12;

const beatWindow = (frame: number, from: number, to: number) =>
  Math.min(progress(frame, from, FADE), 1 - progress(frame, to - FADE, FADE));

export const SoftwareDemo: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{background: '#E9EBF0'}}>
      <LightStage />

      {BEATS.map((beat, i) => {
        const o = beatWindow(frame, beat.from, beat.to);
        if (o <= 0) return null;
        const local = frame - beat.from;
        return (
          <AbsoluteFill key={beat.id} style={{opacity: o}}>
            <div style={{position: 'absolute', left: BX, top: BY}}>
              <BrowserFrame width={BW} url={beat.url}>
                <Screen beat={beat} local={local} globalFrame={frame} />
              </BrowserFrame>
            </div>
            <Rail beat={beat} index={i} globalFrame={frame} local={local} total={beat.to - beat.from} />
          </AbsoluteFill>
        );
      })}

      {frame >= PHONE_BEAT.from - 16 && frame <= PHONE_BEAT.to + 16 ? (
        <AbsoluteFill
          style={{opacity: beatWindow(frame, PHONE_BEAT.from, PHONE_BEAT.to)}}
        >
          <PhoneBeat local={frame - PHONE_BEAT.from} globalFrame={frame} index={BEATS.length} />
        </AbsoluteFill>
      ) : null}

      <Intro frame={frame} />
      <EndCard frame={frame} />

      <Vignette strength={0.18} />
      <Grain opacity={0.03} />
    </AbsoluteFill>
  );
};

export const SOFTWARE_DEMO_FRAMES = DUR;
