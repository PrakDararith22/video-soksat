import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {BellRing, Thermometer} from 'lucide-react';
import {Backdrop3D} from '../components/Backdrop3D';
import {BrowserFrame, PhoneFrame} from '../components/BrowserFrame';
import {CattleScreen, DashboardScreen, HerdScreen, PhoneScreen} from '../components/app/screens';
import {LogoMark, Url} from '../components/Logo';
import {Callout, Cursor, Grain, Kicker, Reveal, StageFrame, Vignette, WordReveal} from '../components/ui';
import {C, GRAD, NUM, SANS} from '../theme';
import {progress, SPRING_SOFT, springIn} from '../lib/anim';

const win = (frame: number, inStart: number, inDur: number, outStart: number, outDur: number) =>
  Math.min(progress(frame, inStart, inDur), 1 - progress(frame, outStart, outDur));

/* ================================================================== */
/* Intro                                                               */
/* ================================================================== */

const Hero: React.FC<{frame: number}> = ({frame}) => {
  const o = win(frame, 0, 22, 210, 70);
  const lift = progress(frame, 0, 260) * -22;
  return (
    <AbsoluteFill style={{opacity: o, alignItems: 'center', justifyContent: 'center', transform: `translateY(${lift}px)`}}>
      <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 18}}>
        <Reveal start={4} y={18}>
          <Kicker style={{letterSpacing: '0.03em', fontSize: 24}}>កម្មវិធីសុខសត្វ</Kicker>
        </Reveal>
        <div style={{textAlign: 'center'}}>
          <WordReveal
            text="មើលកម្មវិធីជាក់ស្តែង"
            start={34}
            step={5}
            rise={64}
            style={{justifyContent: 'center'}}
            wordStyle={{
              fontFamily: SANS,
              fontSize: 112,
              fontWeight: 800,
              lineHeight: 1.5,
              color: C.white,
              letterSpacing: '-0.01em',
              textShadow: '0 0 60px rgba(31,200,190,0.25)',
            }}
          />
        </div>
        <Reveal start={100} y={22} blur={6}>
          <div style={{fontFamily: SANS, fontSize: 30, color: 'rgba(255,255,255,0.52)', lineHeight: 1.7, textAlign: 'center'}}>
            ពីផ្ទាំងគ្រប់គ្រង ដល់ការជូនដំណឹង — ក្នុងជំហានតែប៉ុន្មាន
          </div>
        </Reveal>
      </div>
    </AbsoluteFill>
  );
};

/* ================================================================== */
/* Lower third                                                         */
/* ================================================================== */

const LowerThird: React.FC<{
  frame: number;
  start: number;
  end: number;
  step: string;
  title: string;
  sub: string;
}> = ({frame, start, end, step, title, sub}) => {
  const {fps} = useVideoConfig();
  const p = springIn(frame, fps, start, SPRING_SOFT);
  const out = progress(frame, end - 34, 34);
  const opacity = p * (1 - out);
  if (opacity <= 0.001) return null;
  return (
    <div
      style={{
        position: 'absolute',
        left: 78,
        top: 862,
        width: 486,
        padding: '16px 22px',
        borderRadius: 14,
        background: 'rgba(4,10,40,0.78)',
        border: '1px solid rgba(121,237,228,0.20)',
        boxShadow: '0 24px 60px rgba(0,0,0,0.45)',
        backdropFilter: 'blur(16px)',
        display: 'flex',
        alignItems: 'center',
        gap: 18,
        opacity,
        transform: `translateY(${(1 - p) * 30}px) translateX(${out * -30}px)`,
        zIndex: 60,
      }}
    >
      <span style={{fontFamily: NUM, fontSize: 15, fontWeight: 700, color: C.tealBright, letterSpacing: '0.12em'}}>{step}</span>
      <span style={{width: 1, height: 48, background: 'rgba(121,237,228,0.22)'}} />
      <div style={{display: 'flex', flexDirection: 'column', gap: 2, minWidth: 0}}>
        <span style={{fontFamily: SANS, fontSize: 25, fontWeight: 700, color: C.white, lineHeight: 1.5}}>{title}</span>
        <span style={{fontFamily: SANS, fontSize: 15, color: 'rgba(255,255,255,0.5)', lineHeight: 1.6}}>{sub}</span>
      </div>
    </div>
  );
};

/* ================================================================== */
/* Scene layers                                                        */
/* ================================================================== */

const ScreenLayer: React.FC<{
  opacity: number;
  shift: number;
  children: React.ReactNode;
}> = ({opacity, shift, children}) => {
  if (opacity <= 0.001) return null;
  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        opacity,
        transform: `translateX(${shift}px)`,
      }}
    >
      {children}
    </div>
  );
};

/* ================================================================== */
/* End card                                                            */
/* ================================================================== */

const EndCard: React.FC<{frame: number}> = ({frame}) => {
  const {fps} = useVideoConfig();
  const o = win(frame, 3050, 40, 3264, 36);
  const p = springIn(frame, fps, 3070, SPRING_SOFT);
  return (
    <AbsoluteFill style={{opacity: o, alignItems: 'center', justifyContent: 'center', zIndex: 80}}>
      <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 18, transform: `scale(${0.95 + p * 0.05})`}}>
        <LogoMark size={126} color={C.white} glow={C.tealBright} />
        <div style={{fontFamily: SANS, fontSize: 112, fontWeight: 800, color: C.white, lineHeight: 1.3, letterSpacing: '-0.02em'}}>
          សុខសត្វ
        </div>
        <div style={{fontFamily: SANS, fontSize: 36, color: C.tealSoft, lineHeight: 1.7}}>
          ដឹងច្បាស់ ដឹងភ្លាម ដឹងគ្រប់ពេល
        </div>
        <div style={{display: 'flex', alignItems: 'center', gap: 14, marginTop: 4}}>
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

export const ProductWalkthrough: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const entry = springIn(frame, fps, 244, {damping: 24, stiffness: 64, mass: 1});

  const rotY = interpolate(frame, [300, 1000, 1760, 2440], [-11, -8, -10, -7], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.quad),
  });

  const zoom = interpolate(frame, [1950, 2080, 2330, 2450], [1, 1.13, 1.13, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.cubic),
  });

  const phoneShift = progress(frame, 2430, 70);

  const dashboardO = win(frame, 300, 30, 990, 40);
  const herdO = win(frame, 1010, 34, 1710, 40);
  const detailO = win(frame, 1730, 34, 2400, 44);

  const browserScale = (0.9 + entry * 0.1) * zoom * (1 - phoneShift * 0.17);
  const browserFade = 1 - progress(frame, 2990, 70);
  const url = frame < 1000 ? 'soksat.app/dashboard' : frame < 1710 ? 'soksat.app/herd' : 'soksat.app/herd/KH-007';

  return (
    <AbsoluteFill style={{background: GRAD.stageWarm, fontFamily: SANS}}>
      <Backdrop3D frame={frame} accent={C.tealBright} intensity={0.95} gridOpacity={0.3} />

      <AbsoluteFill
        style={{
          pointerEvents: 'none',
          background: 'radial-gradient(55% 50% at 55% 52%, rgba(31,200,190,0.14), transparent 72%)',
          opacity: progress(frame, 260, 100),
        }}
      />

      <Hero frame={frame} />

      {/* 2.5D browser stage */}
      <AbsoluteFill style={{zIndex: 20}}>
        <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
          <div
            style={{
              transform: `translateX(${-420 * phoneShift}px) translateY(${-8 + phoneShift * 26}px) perspective(2600px) rotateY(${rotY}deg) rotateX(${4.6 - phoneShift * 2.4}deg) scale(${browserScale})`,
              opacity: entry * browserFade * (1 - phoneShift * 0.98),
              filter: phoneShift > 0.02 ? `saturate(${1 - phoneShift * 0.25}) blur(${phoneShift * 1.2}px)` : undefined,
              transformStyle: 'preserve-3d',
            }}
          >
            <BrowserFrame width={1500} url={url}>
              <ScreenLayer opacity={dashboardO} shift={(1 - dashboardO) * -50}>
                <DashboardScreen frame={frame} base={300} />
                <Cursor
                  frame={frame}
                  keys={[
                    {at: 620, x: 1260, y: 742},
                    {at: 850, x: 118, y: 143},
                    {at: 906, x: 120, y: 146, click: true},
                    {at: 1000, x: 124, y: 150},
                  ]}
                  fade={{inAt: 590, outAt: 1002}}
                />
              </ScreenLayer>

              <ScreenLayer opacity={herdO} shift={(1 - herdO) * 70}>
                <HerdScreen frame={frame} base={1010} selectedId={frame > 1490 ? '#KH-007' : undefined} />
                <Cursor
                  frame={frame}
                  keys={[
                    {at: 1080, x: 980, y: 760},
                    {at: 1330, x: 700, y: 674},
                    {at: 1490, x: 702, y: 676, click: true},
                    {at: 1690, x: 706, y: 680},
                  ]}
                  fade={{inAt: 1060, outAt: 1702}}
                />
              </ScreenLayer>

              <ScreenLayer opacity={detailO} shift={(1 - detailO) * 70}>
                <CattleScreen frame={frame} base={1730} />
                <Cursor
                  frame={frame}
                  keys={[
                    {at: 1980, x: 940, y: 720},
                    {at: 2220, x: 1286, y: 62},
                    {at: 2306, x: 1288, y: 64, click: true},
                    {at: 2400, x: 1292, y: 66},
                  ]}
                  fade={{inAt: 1960, outAt: 2402}}
                />
              </ScreenLayer>
            </BrowserFrame>
          </div>
        </div>
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'rgba(2,5,20,0.35)',
            opacity: phoneShift,
            pointerEvents: 'none',
          }}
        />
      </AbsoluteFill>

      {/* Phone scene */}
      <PhoneScene frame={frame} phoneShift={phoneShift} />

      {/* Captions */}
      <LowerThird frame={frame} start={392} end={1000} step="01" title="ផ្ទាំងគ្រប់គ្រង" sub="មើលឃើញហ្វូងសត្វទាំងមូល" />
      <LowerThird frame={frame} start={1064} end={1706} step="02" title="ជ្រើសរើសសត្វ" sub="ស្វែងរក និងពិនិត្យសត្វមួយៗ" />
      <LowerThird frame={frame} start={1780} end={2400} step="03" title="ព័ត៌មានលម្អិត" sub="សីតុណ្ហភាព • ចលនា • ទីតាំង" />
      <LowerThird frame={frame} start={2520} end={3020} step="04" title="ការជូនដំណឹង" sub="ដឹងភ្លាមៗ គ្រប់ពេលវេលា" />

      <EndCard frame={frame} />

      <Grain opacity={0.05} />
      <Vignette strength={0.5} />
      <StageFrame color={C.tealBright} opacity={0.14} />
    </AbsoluteFill>
  );
};

/* ================================================================== */
/* Phone scene                                                         */
/* ================================================================== */

const PhoneScene: React.FC<{frame: number; phoneShift: number}> = ({frame, phoneShift}) => {
  const {fps} = useVideoConfig();
  const enter = springIn(frame, fps, 2470, {damping: 20, stiffness: 70, mass: 1});
  const o = win(frame, 2470, 44, 3020, 50);
  if (o <= 0.001) return null;

  return (
    <AbsoluteFill style={{opacity: o, zIndex: 40}}>
      <div
        style={{
          position: 'absolute',
          left: 1220,
          top: 60,
          width: 560,
          height: 760,
          background: 'radial-gradient(circle, rgba(31,200,190,0.22), transparent 68%)',
          filter: 'blur(8px)',
          opacity: enter * 0.9,
        }}
      />

      <div
        style={{
          position: 'absolute',
          left: 1290 + (1 - enter) * 220,
          top: 96,
          transform: `scale(${0.94 + enter * 0.06})`,
          transformOrigin: 'top left',
        }}
      >
        <PhoneFrame width={380}>
          <PhoneScreen frame={frame} base={2470} />
        </PhoneFrame>
      </div>

      <Cursor
        frame={frame}
        keys={[
          {at: 2560, x: 980, y: 780},
          {at: 2820, x: 1431, y: 304},
          {at: 2890, x: 1434, y: 307, click: true},
          {at: 3000, x: 1438, y: 310},
        ]}
        fade={{inAt: 2540, outAt: 3002}}
      />

      <Callout
        frame={frame}
        start={2700}
        x={1282}
        y={360}
        dir="left"
        label="ការជូនដំណឹងភ្លាមៗ"
        sub="ដឹងពេលសត្វមានបញ្ហា"
        width={300}
      />

      <div
        style={{
          position: 'absolute',
          left: 1004,
          top: 196,
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          padding: '10px 16px',
          borderRadius: 999,
          background: 'rgba(4,10,40,0.8)',
          border: '1px solid rgba(121,237,228,0.2)',
          opacity: progress(frame, 2680, 30),
          transform: `translateY(${(1 - progress(frame, 2680, 30)) * 16}px)`,
        }}
      >
        <Thermometer size={17} color={C.tealBright} />
        <span style={{fontFamily: NUM, fontSize: 15, fontWeight: 600, color: C.cream}}>39.8°C</span>
        <span style={{fontFamily: SANS, fontSize: 14, color: 'rgba(255,255,255,0.55)'}}>#KH-007</span>
      </div>

      <div
        style={{
          position: 'absolute',
          left: 1004,
          top: 600,
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          padding: '10px 16px',
          borderRadius: 999,
          background: 'rgba(4,10,40,0.8)',
          border: '1px solid rgba(121,237,228,0.2)',
          opacity: progress(frame, 2750, 30),
          transform: `translateY(${(1 - progress(frame, 2750, 30)) * 16}px)`,
        }}
      >
        <BellRing size={17} color={C.tealBright} />
        <span style={{fontFamily: SANS, fontSize: 14, color: 'rgba(255,255,255,0.7)'}}>ជូនដំណឹងក្នុង 3 នាទី</span>
      </div>
    </AbsoluteFill>
  );
};
