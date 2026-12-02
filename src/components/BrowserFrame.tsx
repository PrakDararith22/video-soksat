import React from 'react';
import {Lock} from 'lucide-react';
import {C, NUM, SANS} from '../theme';

export const DESIGN_W = 1440;
export const DESIGN_H = 900;
const HEADER_H = 46;

export const BrowserFrame: React.FC<{
  children: React.ReactNode;
  width?: number;
  url?: string;
  style?: React.CSSProperties;
}> = ({children, width = 1500, url = 'soksat.app/dashboard', style}) => {
  const scale = width / DESIGN_W;
  return (
    <div
      style={{
        width,
        height: (DESIGN_H + HEADER_H) * scale,
        ...style,
      }}
    >
      <div
        style={{
          width: DESIGN_W,
          height: DESIGN_H + HEADER_H,
          transform: `scale(${scale})`,
          transformOrigin: 'top left',
          borderRadius: 14,
          overflow: 'hidden',
          background: C.panel,
          boxShadow:
            '0 70px 140px rgba(0,0,0,0.55), 0 24px 60px rgba(0,0,0,0.35), 0 0 0 1px rgba(255,255,255,0.14)',
        }}
      >
        <div
          style={{
            height: HEADER_H,
            background: '#F2F2F4',
            borderBottom: `1px solid ${C.rule}`,
            display: 'flex',
            alignItems: 'center',
            padding: '0 18px',
            gap: 8,
            flexShrink: 0,
          }}
        >
          {['#FF5F57', '#FEBC2E', '#28C840'].map((dot) => (
            <span key={dot} style={{width: 11, height: 11, borderRadius: 999, background: dot}} />
          ))}
          <div
            style={{
              margin: '0 auto',
              width: 430,
              height: 28,
              borderRadius: 7,
              background: C.white,
              border: `1px solid ${C.rule}`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 7,
              fontFamily: NUM,
              fontSize: 11.5,
              color: C.inkSoft,
            }}
          >
            <Lock size={11} color={C.success} strokeWidth={2} />
            {url}
          </div>
          <div style={{width: 33}} />
        </div>
        <div style={{width: DESIGN_W, height: DESIGN_H, position: 'relative', overflow: 'hidden'}}>{children}</div>
      </div>
    </div>
  );
};

export const PhoneFrame: React.FC<{
  children: React.ReactNode;
  width?: number;
  style?: React.CSSProperties;
}> = ({children, width = 372, style}) => {
  const scale = width / 390;
  const bezel = 10;
  return (
    <div style={{width, height: 844 * scale, ...style}}>
      <div
        style={{
          width: 390,
          height: 844,
          transform: `scale(${scale})`,
          transformOrigin: 'top left',
          borderRadius: 48,
          background: '#0A0A12',
          padding: bezel,
          boxShadow:
            '0 60px 120px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,255,255,0.16), inset 0 0 0 2px #23232E',
          position: 'relative',
        }}
      >
        <div style={{width: 370, height: 824, borderRadius: 40, overflow: 'hidden', background: C.canvas}}>
          {children}
        </div>
        <div
          style={{
            position: 'absolute',
            top: 10,
            left: '50%',
            transform: 'translateX(-50%)',
            width: 96,
            height: 24,
            background: '#0A0A12',
            borderRadius: 999,
            zIndex: 10,
          }}
        />
      </div>
    </div>
  );
};

export const FrameLabel: React.FC<{
  children: React.ReactNode;
  style?: React.CSSProperties;
}> = ({children, style}) => (
  <div
    style={{
      fontFamily: SANS,
      fontSize: 20,
      fontWeight: 500,
      color: 'rgba(255,255,255,0.5)',
      ...style,
    }}
  >
    {children}
  </div>
);
