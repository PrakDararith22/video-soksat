import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {
  Activity,
  ArrowRight,
  BellRing,
  Check,
  Clock,
  EyeOff,
  Files,
  MapPin,
  Radio,
} from 'lucide-react';
import {Backdrop3D} from '../components/Backdrop3D';
import {LogoMark, Url} from '../components/Logo';
import {Grain, Kicker, Reveal, StageFrame, Vignette, WordReveal} from '../components/ui';
import {C, GRAD, NUM, SANS} from '../theme';
import {progress, rand, SPRING_SNAPPY, SPRING_SOFT, springIn} from '../lib/anim';

/* Util: opacity window [inStart..inStart+inDur] then out. */
const win = (frame: number, inStart: number, inDur: number, outStart: number, outDur: number) =>
  Math.min(progress(frame, inStart, inDur), 1 - progress(frame, outStart, outDur));

/* ================================================================== */
/* Scene 1 — cold open                                                 */
/* ================================================================== */

const SceneIntro: React.FC<{frame: number}> = ({frame}) => {
  const o = win(frame, 0, 24, 210, 90);
  const drift = progress(frame, 0, 300) * -26;
  return (
    <AbsoluteFill
      style={{
        opacity: o,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        transform: `translateY(${drift}px)`,
      }}
    >
      <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6}}>
        <Reveal start={4} y={50} blur={14}>
          <div
            style={{
              fontFamily: SANS,
              fontSize: 92,
              fontWeight: 600,
              color: 'rgba(255,244,183,0.92)',
              lineHeight: 1.55,
              textAlign: 'center',
              letterSpacing: '0.005em',
            }}
          >
            ហ្វូងសត្វរបស់អ្នក
          </div>
        </Reveal>

        <div style={{position: 'relative'}}>
          <div
            style={{
              position: 'absolute',
              inset: '-80px -120px',
              background: 'radial-gradient(50% 55% at 50% 50%, rgba(220,38,38,0.28), transparent 70%)',
              opacity: progress(frame, 90, 90),
              filter: 'blur(10px)',
            }}
          />
          <WordReveal
            text="កំពុងលាក់បញ្ហា"
            start={78}
            step={7}
            rise={70}
            blur={16}
            style={{justifyContent: 'center'}}
            wordStyle={{
              fontFamily: SANS,
              fontSize: 146,
              fontWeight: 800,
              lineHeight: 1.45,
              background: 'linear-gradient(100deg, #FFFFFF 10%, #79EDE4 62%, #1FC8BE 100%)',
              WebkitBackgroundClip: 'text',
              backgroundClip: 'text',
              color: 'transparent',
              filter: 'drop-shadow(0 0 46px rgba(31,200,190,0.35))',
            }}
          />
        </div>
      </div>

      <Reveal start={176} y={20} blur={6} style={{marginTop: 34}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
          <span style={{height: 1, width: 56, background: 'rgba(255,255,255,0.25)'}} />
          <span style={{fontFamily: SANS, fontSize: 24, color: 'rgba(255,255,255,0.5)', letterSpacing: '0.12em'}}>
            ថ្លៃណាស់ បើដឹងយឺត
          </span>
          <span style={{height: 1, width: 56, background: 'rgba(255,255,255,0.25)'}} />
        </div>
      </Reveal>
    </AbsoluteFill>
  );
};

/* ================================================================== */
/* Scene 2 — pain point cards                                          */
/* ================================================================== */

const PAIN = [
  {
    icon: EyeOff,
    title: 'មិនដឹងស្ថានភាព',
    sub: 'សត្វឈឺ តែអ្នកមិនដឹងខ្លួន',
  },
  {
    icon: Clock,
    title: 'រកឃើញយឺត',
    sub: 'ជំងឺរាតត្បាត មុនពេលដឹង',
  },
  {
    icon: Files,
    title: 'ទិន្នន័យរាយប៉ាយ',
    sub: 'សៀវភៅ • Excel • ការចងចាំ',
  },
];

const PainCard: React.FC<{index: number; frame: number}> = ({index, frame}) => {
  const {fps} = useVideoConfig();
  const entry = springIn(frame, fps, 366 + index * 54, SPRING_SNAPPY);
  const out = progress(frame, 700, 90);
  const item = PAIN[index];
  const Icon = item.icon;
  const dir = index - 1;
  const shake = frame > 680 && frame < 760 ? Math.sin(frame * 1.9 + index) * 6 * (1 - progress(frame, 700, 60)) : 0;

  return (
    <div
      style={{
        position: 'absolute',
        left: 960 + dir * 492 - 230,
        top: 392,
        width: 460,
        height: 306,
        borderRadius: 18,
        background: 'linear-gradient(158deg, rgba(17,24,66,0.92) 0%, rgba(6,10,32,0.88) 100%)',
        border: '1px solid rgba(220,38,38,0.30)',
        boxShadow: '0 30px 70px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.06)',
        backdropFilter: 'blur(12px)',
        opacity: (1 - out) * Math.min(1, entry * 1.6),
        transform: `translateY(${(1 - entry) * 90 + shake}px) translateX(${dir * out * 180}px) rotate(${(1 - entry) * dir * 2.5 - dir * out * 8}deg) scale(${1 + out * 0.12})`,
        filter: out > 0 ? `blur(${out * 10}px)` : undefined,
      }}
    >
      <div style={{padding: '28px 30px', height: '100%', display: 'flex', flexDirection: 'column'}}>
        <div style={{display: 'flex', alignItems: 'flex-start'}}>
          <span
            style={{
              width: 58,
              height: 58,
              borderRadius: 16,
              background: 'rgba(220,38,38,0.13)',
              border: '1px solid rgba(220,38,38,0.28)',
              color: '#FF7A7A',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Icon size={27} strokeWidth={1.7} />
          </span>
          <span
            style={{
              marginLeft: 'auto',
              fontFamily: NUM,
              fontSize: 50,
              fontWeight: 700,
              color: 'rgba(255,255,255,0.055)',
              lineHeight: 1,
            }}
          >
            0{index + 1}
          </span>
        </div>

        <div style={{marginTop: 'auto'}}>
          <div style={{fontFamily: SANS, fontSize: 34, fontWeight: 700, color: C.white, lineHeight: 1.55}}>
            {item.title}
          </div>
          <div
            style={{
              fontFamily: SANS,
              fontSize: 20,
              fontWeight: 400,
              color: 'rgba(255,255,255,0.5)',
              lineHeight: 1.7,
              marginTop: 6,
              minHeight: 68,
            }}
          >
            {item.sub}
          </div>
          <div style={{display: 'flex', alignItems: 'center', gap: 8, marginTop: 12}}>
            <span style={{width: 6, height: 6, borderRadius: 999, background: C.error}} />
            <span style={{fontFamily: SANS, fontSize: 16, color: 'rgba(255,160,160,0.85)', letterSpacing: '0.04em'}}>
              ហានិភ័យប្រចាំថ្ងៃ
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

const SHARDS = Array.from({length: 63}, (_, i) => {
  const origin = i % 3;
  const angle = rand(i * 2 + 1) * Math.PI * 2;
  const speed = 380 + rand(i * 2 + 2) * 900;
  return {
    origin,
    angle,
    speed,
    size: 10 + rand(i * 3 + 1) * 54,
    rot: (rand(i * 3 + 2) - 0.5) * 720,
    color: ['#FF8A8A', '#1FC8BE', '#FFF4B7', '#FFFFFF'][i % 4],
  };
});

const ShatterFX: React.FC<{frame: number}> = ({frame}) => {
  const p = progress(frame, 692, 300);
  if (p <= 0) return null;
  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      {SHARDS.map((s, i) => {
        const ox = 960 + (s.origin - 1) * 492;
        const oy = 545;
        const dx = Math.cos(s.angle) * s.speed * p;
        const dy = Math.sin(s.angle) * s.speed * p + 460 * p * p;
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: ox,
              top: oy,
              width: s.size,
              height: s.size * (0.35 + rand(i + 9) * 0.5),
              background: s.color,
              opacity: (1 - p) * 0.75,
              transform: `translate(${dx}px, ${dy}px) rotate(${s.rot * p}deg)`,
              borderRadius: 2,
              boxShadow: `0 0 18px ${s.color}`,
            }}
          />
        );
      })}
      <AbsoluteFill
        style={{
          background: 'radial-gradient(38% 34% at 50% 52%, rgba(255,255,255,0.9), rgba(121,237,228,0.25) 45%, transparent 72%)',
          opacity: Math.sin(Math.min(1, p * 2.6) * Math.PI) * 0.65,
        }}
      />
    </AbsoluteFill>
  );
};

const ScenePain: React.FC<{frame: number}> = ({frame}) => {
  const o = win(frame, 250, 30, 690, 110);
  const shake =
    frame > 676 && frame < 760
      ? Math.sin(frame * 2.4) * 10 * (1 - progress(frame, 676, 84))
      : 0;
  return (
    <AbsoluteFill style={{opacity: o, transform: `translate(${shake}px, ${shake * 0.5}px)`}}>
      <div style={{position: 'absolute', top: 92, width: '100%', display: 'flex', justifyContent: 'center'}}>
        <Reveal start={268} y={24}>
          <Kicker style={{letterSpacing: '0.02em', fontSize: 24}}>បញ្ហានៃការថែទាំបែបចាស់</Kicker>
        </Reveal>
      </div>

      <div
        style={{
          position: 'absolute',
          top: 158,
          width: '100%',
          textAlign: 'center',
          fontFamily: SANS,
          fontSize: 94,
          fontWeight: 800,
          color: C.white,
          lineHeight: 1.45,
          letterSpacing: '-0.01em',
        }}
      >
        <WordReveal text="ការងារដោយដៃ" start={286} step={4} style={{justifyContent: 'center'}} rise={54} />
      </div>

      <Reveal start={330} y={18} blur={5}>
        <div
          style={{
            position: 'absolute',
            top: 290,
            width: '100%',
            textAlign: 'center',
            fontFamily: SANS,
            fontSize: 25,
            color: 'rgba(255,255,255,0.48)',
            lineHeight: 1.7,
          }}
        >
          ពេលវេលា និងសត្វ មិនរង់ចាំអ្នកទេ
        </div>
      </Reveal>

      {PAIN.map((_, i) => (
        <PainCard key={i} index={i} frame={frame} />
      ))}
    </AbsoluteFill>
  );
};

/* ================================================================== */
/* Scene 3 — solution reveal                                           */
/* ================================================================== */

const SceneReveal: React.FC<{frame: number}> = ({frame}) => {
  const {fps} = useVideoConfig();
  const o = win(frame, 878, 46, 1168, 60);
  const mark = springIn(frame, fps, 906, {damping: 14, stiffness: 90, mass: 0.8});
  const pulse = 0.5 + 0.5 * Math.sin(frame * 0.06);
  const beam = progress(frame, 900, 240);

  return (
    <AbsoluteFill style={{opacity: o, alignItems: 'center', justifyContent: 'center'}}>
      <div
        style={{
          position: 'absolute',
          width: 760,
          height: 760,
          borderRadius: 999,
          background: 'radial-gradient(circle, rgba(31,200,190,0.20) 0%, rgba(31,200,190,0.05) 45%, transparent 68%)',
          transform: `scale(${0.7 + beam * 0.4})`,
          opacity: 0.7 + pulse * 0.3,
        }}
      />
      <div
        style={{
          position: 'absolute',
          width: 430,
          height: 1.5,
          background: 'linear-gradient(90deg, transparent, rgba(121,237,228,0.8), transparent)',
          top: 292,
          transform: `scaleX(${beam})`,
        }}
      />

      <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 22, marginTop: -30}}>
        <Reveal start={894} y={20}>
          <Kicker style={{letterSpacing: '0.02em', fontSize: 24}}>ដំណោះស្រាយ</Kicker>
        </Reveal>

        <div style={{display: 'flex', alignItems: 'center', gap: 30, transform: `scale(${0.86 + mark * 0.14})`}}>
          <LogoMark size={158} color={C.white} glow={C.tealBright} />
          <div
            style={{
              fontFamily: SANS,
              fontSize: 156,
              fontWeight: 800,
              color: C.white,
              lineHeight: 1.2,
              letterSpacing: '-0.02em',
              textShadow: '0 0 70px rgba(31,200,190,0.35)',
            }}
          >
            សុខសត្វ
          </div>
        </div>

        <Reveal start={960} y={26} blur={8}>
          <div
            style={{
              fontFamily: SANS,
              fontSize: 40,
              fontWeight: 500,
              color: C.tealSoft,
              lineHeight: 1.7,
              textAlign: 'center',
              letterSpacing: '0.01em',
            }}
          >
            ដឹងសុខភាពហ្វូងសត្វ គ្រប់វិនាទី
          </div>
        </Reveal>
      </div>
    </AbsoluteFill>
  );
};

/* ================================================================== */
/* Scene 4 — before / after metrics                                    */
/* ================================================================== */

type Row = {oldLabel: string; oldValue: string; newLabel: string; newValue: string; num?: boolean};

const ROWS: Row[] = [
  {oldLabel: 'ពិនិត្យដោយដៃ', oldValue: '3 ម៉ោង / ថ្ងៃ', newLabel: 'ទិន្នន័យផ្ទាល់', newValue: '24/7', num: true},
  {oldLabel: 'រកឃើញជំងឺ', oldValue: 'យឺត 48 ម៉ោង', newLabel: 'ការជូនដំណឹង', newValue: '< 5 នាទី'},
  {oldLabel: 'ទិន្នន័យ', oldValue: 'រាយប៉ាយ 3 កន្លែង', newLabel: 'ផ្ទាំងតែមួយ', newValue: 'គ្រប់ហ្វូង'},
];

const CompareRow: React.FC<{row: Row; index: number; frame: number}> = ({row, index, frame}) => {
  const {fps} = useVideoConfig();
  const start = 1262 + index * 96;
  const p = springIn(frame, fps, start, SPRING_SOFT);
  const strike = progress(frame, start + 34, 30);
  const glow = progress(frame, start + 30, 40);

  return (
    <div
      style={{
        position: 'absolute',
        left: 240,
        top: 286 + index * 174,
        width: 1440,
        height: 152,
        borderRadius: 16,
        background: 'rgba(6,12,40,0.58)',
        border: '1px solid rgba(121,237,228,0.14)',
        boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.05), 0 24px 60px rgba(0,0,0,0.3)',
        backdropFilter: 'blur(14px)',
        display: 'flex',
        alignItems: 'center',
        padding: '0 40px',
        gap: 30,
        opacity: p,
        transform: `translateY(${(1 - p) * 46}px)`,
      }}
    >
      <div style={{flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', alignItems: 'flex-end'}}>
        <div style={{fontFamily: SANS, fontSize: 20, color: 'rgba(255,255,255,0.42)', lineHeight: 1.6}}>
          {row.oldLabel}
        </div>
        <div
          style={{
            position: 'relative',
            display: 'inline-block',
            marginTop: 2,
            fontFamily: row.num ? NUM : SANS,
            fontSize: 52,
            fontWeight: 700,
            color: 'rgba(255,255,255,0.34)',
            lineHeight: 1.5,
            letterSpacing: row.num ? '-0.03em' : '0.01em',
          }}
        >
          {row.oldValue}
          <span
            style={{
              position: 'absolute',
              left: 0,
              top: '52%',
              height: 3,
              width: `${strike * 100}%`,
              background: 'rgba(255,120,120,0.75)',
              borderRadius: 3,
            }}
          />
        </div>
      </div>

      <div
        style={{
          width: 54,
          height: 54,
          borderRadius: 999,
          flexShrink: 0,
          border: '1px solid rgba(121,237,228,0.35)',
          background: 'rgba(31,200,190,0.10)',
          color: C.tealBright,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transform: `translateX(${(1 - p) * -14}px)`,
        }}
      >
        <ArrowRight size={22} strokeWidth={2} />
      </div>

      <div style={{flex: 1.15, minWidth: 0, display: 'flex', alignItems: 'center', gap: 22}}>
        <div
          style={{
            width: 54,
            height: 54,
            borderRadius: 999,
            flexShrink: 0,
            background: `rgba(31,200,190,${0.16 + glow * 0.1})`,
            color: C.tealBright,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: `0 0 ${glow * 30}px rgba(31,200,190,0.45)`,
            opacity: progress(frame, start + 24, 20),
            transform: `scale(${progress(frame, start + 24, 20)})`,
          }}
        >
          <Check size={24} strokeWidth={2.4} />
        </div>
        <div>
          <div style={{fontFamily: SANS, fontSize: 20, color: C.tealSoft, lineHeight: 1.6}}>{row.newLabel}</div>
          <div
            style={{
              fontFamily: row.num ? NUM : SANS,
              fontSize: row.num ? 62 : 52,
              fontWeight: 800,
              color: C.white,
              lineHeight: 1.4,
              letterSpacing: row.num ? '-0.03em' : '0.01em',
              textShadow: `0 0 ${28 * glow}px rgba(121,237,228,${0.45 * glow})`,
              opacity: progress(frame, start + 18, 26),
            }}
          >
            {row.newValue}
          </div>
        </div>
      </div>
    </div>
  );
};

const SceneCompare: React.FC<{frame: number}> = ({frame}) => {
  const o = win(frame, 1206, 40, 2136, 64);
  const strip = progress(frame, 1750, 40);
  return (
    <AbsoluteFill style={{opacity: o}}>
      <div style={{position: 'absolute', top: 78, width: '100%', display: 'flex', justifyContent: 'center'}}>
        <Reveal start={1220} y={22}>
          <Kicker style={{letterSpacing: '0.06em'}}>មុន និង ក្រោយ</Kicker>
        </Reveal>
      </div>
      <div
        style={{
          position: 'absolute',
          top: 130,
          width: '100%',
          textAlign: 'center',
          fontFamily: SANS,
          fontSize: 60,
          fontWeight: 700,
          color: C.white,
          lineHeight: 1.45,
        }}
      >
        <WordReveal text="ភាពខុសគ្នាដែលអ្នកមើលឃើញ" start={1236} step={3} style={{justifyContent: 'center'}} rise={40} />
      </div>

      {ROWS.map((row, i) => (
        <CompareRow key={i} row={row} index={i} frame={frame} />
      ))}

      <div
        style={{
          position: 'absolute',
          top: 810,
          width: '100%',
          display: 'flex',
          justifyContent: 'center',
          gap: 18,
          opacity: strip,
          transform: `translateY(${(1 - strip) * 20}px)`,
        }}
      >
        {['ឆ្លាតជាង', 'លឿនជាង', 'សុខភាពប្រសើរជាង'].map((label) => (
          <div
            key={label}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 9,
              padding: '10px 20px',
              borderRadius: 999,
              border: '1px solid rgba(121,237,228,0.25)',
              background: 'rgba(31,200,190,0.08)',
              fontFamily: SANS,
              fontSize: 20,
              color: C.tealSoft,
              lineHeight: 1.6,
            }}
          >
            <Check size={17} color={C.tealBright} strokeWidth={2.4} />
            {label}
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};

/* ================================================================== */
/* Scene 5 — feature tiles                                             */
/* ================================================================== */

const FEATURES = [
  {icon: Radio, title: 'កូឡាឆ្លាតវៃ', sub: 'វាស់សីតុណ្ហភាព និងចលនា គ្រប់ពេល'},
  {icon: Activity, title: 'ទិន្នន័យផ្ទាល់', sub: 'ធ្វើបច្ចុប្បន្នភាពឥតឈប់ឈរ'},
  {icon: BellRing, title: 'ការជូនដំណឹងភ្លាមៗ', sub: 'ដឹងមុនពេលយឺតពេល'},
  {icon: MapPin, title: 'ផែនទីហ្វូងសត្វ', sub: 'ឃើញទីតាំងសត្វមួយៗ'},
];

const tileWave = (seed: number) =>
  Array.from({length: 34}, (_, k) => {
    const x = k * 10;
    const y = 45 + Math.sin(k * 0.55 + seed * 1.9) * 16 + Math.sin(k * 0.21 + seed) * 7;
    return `${k === 0 ? 'M' : 'L'}${x} ${y.toFixed(1)}`;
  }).join(' ');

const SceneFeatures: React.FC<{frame: number}> = ({frame}) => {
  const {fps} = useVideoConfig();
  const o = win(frame, 2200, 44, 2748, 56);
  return (
    <AbsoluteFill style={{opacity: o}}>
      <div style={{position: 'absolute', top: 84, width: '100%', display: 'flex', justifyContent: 'center'}}>
        <Reveal start={2214} y={22}>
          <Kicker style={{letterSpacing: '0.04em'}}>សមត្ថភាពស្នូល</Kicker>
        </Reveal>
      </div>
      <div
        style={{
          position: 'absolute',
          top: 138,
          width: '100%',
          textAlign: 'center',
          fontFamily: SANS,
          fontSize: 62,
          fontWeight: 700,
          color: C.white,
          lineHeight: 1.45,
        }}
      >
        <WordReveal text="អ្វីដែលអ្នកទទួលបាន" start={2230} step={4} style={{justifyContent: 'center'}} rise={44} />
      </div>

      {FEATURES.map((f, i) => {
        const p = springIn(frame, fps, 2290 + i * 58, SPRING_SNAPPY);
        const Icon = f.icon;
        const float = Math.sin(frame * 0.028 + i * 1.7) * 4;
        return (
          <div
            key={f.title}
            style={{
              position: 'absolute',
              left: 140 + i * 416,
              top: 344 + float,
              width: 392,
              height: 378,
              borderRadius: 18,
              background: 'linear-gradient(165deg, rgba(14,21,60,0.85), rgba(5,9,30,0.9))',
              border: '1px solid rgba(121,237,228,0.16)',
              boxShadow: '0 30px 60px rgba(0,0,0,0.4)',
              backdropFilter: 'blur(12px)',
              padding: '30px 28px',
              display: 'flex',
              flexDirection: 'column',
              opacity: p,
              transform: `translateY(${(1 - p) * 70}px)`,
            }}
          >
            <div style={{display: 'flex', alignItems: 'flex-start'}}>
              <span
                style={{
                  width: 62,
                  height: 62,
                  borderRadius: 18,
                  background: 'rgba(31,200,190,0.10)',
                  border: '1px solid rgba(31,200,190,0.25)',
                  color: C.tealBright,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 0 30px rgba(31,200,190,0.12)',
                }}
              >
                <Icon size={28} strokeWidth={1.7} />
              </span>
              <span style={{marginLeft: 'auto', fontFamily: NUM, fontSize: 16, color: 'rgba(255,255,255,0.25)', letterSpacing: '0.1em'}}>
                0{i + 1}
              </span>
            </div>

            <svg
              width={336}
              height={90}
              style={{position: 'absolute', left: 28, top: 148, opacity: 0.5, pointerEvents: 'none'}}
            >
              <path d={tileWave(i + 1)} stroke={C.tealBright} strokeWidth={1.3} fill="none" opacity={0.6} />
            </svg>

            <div style={{marginTop: 'auto'}}>
              <div style={{fontFamily: SANS, fontSize: 30, fontWeight: 700, color: C.white, lineHeight: 1.6}}>
                {f.title}
              </div>
              <div style={{fontFamily: SANS, fontSize: 19, color: 'rgba(255,255,255,0.45)', lineHeight: 1.75, marginTop: 6, minHeight: 66}}>
                {f.sub}
              </div>
              <div style={{height: 2, width: 46 + i * 8, background: 'linear-gradient(90deg, #1FC8BE, transparent)', marginTop: 14}} />
            </div>
          </div>
        );
      })}

      <div style={{position: 'absolute', top: 820, width: '100%', textAlign: 'center'}}>
        <Reveal start={2620} y={18}>
          <div style={{fontFamily: SANS, fontSize: 24, color: 'rgba(255,255,255,0.42)', lineHeight: 1.7}}>
            គ្រប់ឧបករណ៍ គ្រប់សត្វ — នៅក្នុងកម្មវិធីតែមួយ
          </div>
        </Reveal>
      </div>
    </AbsoluteFill>
  );
};

/* ================================================================== */
/* Scene 6 — end card                                                  */
/* ================================================================== */

const SceneEnd: React.FC<{frame: number}> = ({frame}) => {
  const {fps} = useVideoConfig();
  const o = win(frame, 2800, 46, 3238, 62);
  const p = springIn(frame, fps, 2820, SPRING_SOFT);
  return (
    <AbsoluteFill style={{opacity: o, alignItems: 'center', justifyContent: 'center'}}>
      <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 20, transform: `scale(${0.94 + p * 0.06})`}}>
        <LogoMark size={132} color={C.white} glow={C.tealBright} />
        <div style={{fontFamily: SANS, fontSize: 118, fontWeight: 800, color: C.white, lineHeight: 1.3, letterSpacing: '-0.02em'}}>
          សុខសត្វ
        </div>
        <div style={{fontFamily: SANS, fontSize: 38, color: C.tealSoft, lineHeight: 1.7, textAlign: 'center'}}>
          ថែទាំហ្វូងសត្វ យ៉ាងឆ្លាតវៃ
        </div>
        <div style={{display: 'flex', alignItems: 'center', gap: 14, marginTop: 6}}>
          <span style={{height: 1, width: 62, background: 'rgba(255,255,255,0.22)'}} />
          <Url size={26} color="rgba(255,244,183,0.75)" />
          <span style={{height: 1, width: 62, background: 'rgba(255,255,255,0.22)'}} />
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ================================================================== */
/* Composition                                                         */
/* ================================================================== */

export const ProblemToSolution: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{background: GRAD.stage, fontFamily: SANS}}>
      <Backdrop3D frame={frame} accent={C.tealBright} intensity={1} />

      {/* ambient colour shifts per act */}
      <AbsoluteFill
        style={{
          pointerEvents: 'none',
          background: 'radial-gradient(62% 52% at 50% 58%, rgba(220,38,38,0.16), transparent 72%)',
          opacity: progress(frame, 330, 90) * (1 - progress(frame, 690, 120)),
        }}
      />
      <AbsoluteFill
        style={{
          pointerEvents: 'none',
          background: 'radial-gradient(58% 52% at 50% 48%, rgba(31,200,190,0.16), transparent 72%)',
          opacity: progress(frame, 860, 120) * (1 - progress(frame, 2160, 140)),
        }}
      />

      <SceneIntro frame={frame} />
      <ScenePain frame={frame} />
      <ShatterFX frame={frame} />
      <SceneReveal frame={frame} />
      <SceneCompare frame={frame} />
      <SceneFeatures frame={frame} />
      <SceneEnd frame={frame} />

      <Grain opacity={0.055} />
      <Vignette strength={0.55} />
      <StageFrame color={C.tealBright} opacity={0.14} />
    </AbsoluteFill>
  );
};
