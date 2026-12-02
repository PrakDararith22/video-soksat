import React from 'react';
import {
  BarChart3,
  Bell,
  ChevronDown,
  LayoutDashboard,
  PawPrint,
  Radio,
  Search,
  Settings,
} from 'lucide-react';
import {C, NUM, SANS} from '../../theme';
import {Chip, Panel} from '../ui';
import {LogoLockup} from '../Logo';

export const SCREEN_W = 1440;
export const SCREEN_H = 900;
export const SIDEBAR_W = 236;
export const TOPBAR_H = 60;

export const NAV = [
  {label: 'ផ្ទាំងគ្រប់គ្រង', icon: LayoutDashboard},
  {label: 'គ្រប់គ្រងហ្វូងសត្វ', icon: PawPrint},
  {label: 'ការជូនដំណឹង', icon: Bell},
  {label: 'ឧបករណ៍', icon: Radio},
  {label: 'របាយការណ៍', icon: BarChart3},
  {label: 'ការកំណត់', icon: Settings},
];

const Sidebar: React.FC<{active: number}> = ({active}) => (
  <div
    style={{
      width: SIDEBAR_W,
      flexShrink: 0,
      background: C.panel,
      borderRight: `1px solid ${C.rule}`,
      display: 'flex',
      flexDirection: 'column',
      height: '100%',
    }}
  >
    <div style={{padding: '18px 18px 22px'}}>
      <LogoLockup size={34} subtitle="ការថែទាំគ្រប់ហ្វូងសត្វ" gap={10} subtitleColor={C.muted} />
    </div>

    <div style={{display: 'flex', flexDirection: 'column', gap: 2, padding: '0 12px'}}>
      {NAV.map((item, i) => {
        const Icon = item.icon;
        const isActive = i === active;
        return (
          <div
            key={item.label}
            style={{
              position: 'relative',
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              height: 46,
              padding: '0 12px',
              borderRadius: 8,
              background: isActive ? C.navyTint : 'transparent',
              color: isActive ? C.navy : C.inkSoft,
              fontFamily: SANS,
              fontSize: 14.5,
              fontWeight: isActive ? 600 : 400,
              lineHeight: 1,
            }}
          >
            {isActive ? (
              <span
                style={{
                  position: 'absolute',
                  left: -12,
                  top: 10,
                  bottom: 10,
                  width: 3,
                  borderRadius: 3,
                  background: C.navy,
                }}
              />
            ) : null}
            <Icon size={19} strokeWidth={1.8} />
            {item.label}
          </div>
        );
      })}
    </div>

    <div style={{marginTop: 'auto', padding: 16, borderTop: `1px solid ${C.ruleSoft}`, display: 'flex', alignItems: 'center', gap: 10}}>
      <div
        style={{
          width: 34,
          height: 34,
          borderRadius: 999,
          background: C.navy,
          color: C.white,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: NUM,
          fontSize: 12,
          fontWeight: 600,
        }}
      >
        fs
      </div>
      <div style={{display: 'flex', flexDirection: 'column', lineHeight: 1.35}}>
        <span style={{fontFamily: SANS, fontSize: 13.5, fontWeight: 600, color: C.ink}}>សុខ សុភា</span>
        <span style={{fontFamily: NUM, fontSize: 11, color: C.muted}}>farmer@soksat.app</span>
      </div>
    </div>
  </div>
);

const TopBar: React.FC<{crumb: string}> = ({crumb}) => (
  <div
    style={{
      height: TOPBAR_H,
      flexShrink: 0,
      background: C.panel,
      borderBottom: `1px solid ${C.rule}`,
      display: 'flex',
      alignItems: 'center',
      padding: '0 26px',
      gap: 20,
    }}
  >
    <div style={{display: 'flex', alignItems: 'center', gap: 8, fontFamily: SANS, fontSize: 13.5, color: C.muted}}>
      <span style={{color: C.inkSoft, fontWeight: 500}}>សុខសត្វ</span>
      <span style={{opacity: 0.5}}>/</span>
      <span style={{color: C.navy, fontWeight: 500}}>{crumb}</span>
    </div>

    <div style={{marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 12}}>
      <div
        style={{
          width: 292,
          height: 34,
          borderRadius: 8,
          border: `1px solid ${C.rule}`,
          background: C.white,
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          padding: '0 10px',
          color: C.gray400,
          fontFamily: SANS,
          fontSize: 12.5,
        }}
      >
        <Search size={15} strokeWidth={1.8} />
        ស្វែងរក...
      </div>
      <div
        style={{
          height: 30,
          padding: '0 10px',
          borderRadius: 7,
          border: `1px solid ${C.rule}`,
          display: 'flex',
          alignItems: 'center',
          gap: 5,
          fontFamily: NUM,
          fontSize: 11.5,
          fontWeight: 600,
          color: C.inkSoft,
        }}
      >
        ខ្មែរ <ChevronDown size={12} />
      </div>
      <div style={{position: 'relative', color: C.inkSoft, display: 'flex'}}>
        <Bell size={19} strokeWidth={1.8} />
        <span
          style={{
            position: 'absolute',
            top: -2,
            right: -2,
            width: 7,
            height: 7,
            borderRadius: 999,
            background: C.error,
            border: `1.5px solid ${C.white}`,
          }}
        />
      </div>
      <div
        style={{
          width: 30,
          height: 30,
          borderRadius: 999,
          border: `1px solid ${C.rule}`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: NUM,
          fontSize: 11,
          fontWeight: 600,
          color: C.navy,
        }}
      >
        fs
      </div>
    </div>
  </div>
);

export const AppChrome: React.FC<{
  active: number;
  crumb: string;
  children: React.ReactNode;
  dim?: boolean;
}> = ({active, crumb, children, dim}) => (
  <div
    style={{
      width: SCREEN_W,
      height: SCREEN_H,
      display: 'flex',
      background: C.canvas,
      fontFamily: SANS,
      color: C.ink,
      overflow: 'hidden',
      filter: dim ? 'saturate(0.65) brightness(0.72)' : undefined,
    }}
  >
    <Sidebar active={active} />
    <div style={{flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column'}}>
      <TopBar crumb={crumb} />
      <div style={{flex: 1, minHeight: 0, padding: '22px 30px 24px', display: 'flex', flexDirection: 'column'}}>
        {children}
      </div>
    </div>
  </div>
);

/* ----- shared app pieces ----- */

export const PageHeader: React.FC<{
  title: string;
  subtitle: string;
  right?: React.ReactNode;
}> = ({title, subtitle, right}) => (
  <div style={{display: 'flex', alignItems: 'flex-end', gap: 20, height: 52, flexShrink: 0}}>
    <div style={{display: 'flex', flexDirection: 'column', gap: 4}}>
      <div style={{fontFamily: SANS, fontSize: 26, fontWeight: 700, color: C.navy, lineHeight: 1.35}}>{title}</div>
      <div style={{fontFamily: SANS, fontSize: 12.5, color: C.muted, lineHeight: 1.5}}>{subtitle}</div>
    </div>
    {right ? <div style={{marginLeft: 'auto', display: 'flex', gap: 10, paddingBottom: 2}}>{right}</div> : null}
  </div>
);

export const PrimaryButton: React.FC<{children: React.ReactNode; icon?: React.ReactNode}> = ({children, icon}) => (
  <div
    style={{
      height: 38,
      padding: '0 16px',
      borderRadius: 8,
      background: C.navy,
      color: C.white,
      display: 'flex',
      alignItems: 'center',
      gap: 7,
      fontFamily: SANS,
      fontSize: 13,
      fontWeight: 500,
      lineHeight: 1,
    }}
  >
    {icon}
    {children}
  </div>
);

export const GhostButton: React.FC<{children: React.ReactNode; icon?: React.ReactNode}> = ({children, icon}) => (
  <div
    style={{
      height: 38,
      padding: '0 14px',
      borderRadius: 8,
      background: C.panel,
      border: `1px solid ${C.rule}`,
      color: C.inkSoft,
      display: 'flex',
      alignItems: 'center',
      gap: 7,
      fontFamily: SANS,
      fontSize: 13,
      fontWeight: 500,
      lineHeight: 1,
    }}
  >
    {icon}
    {children}
  </div>
);

export const KpiCard: React.FC<{
  label: string;
  value: React.ReactNode;
  sub: string;
  tint: string;
  fg: string;
  icon: React.ReactNode;
}> = ({label, value, sub, tint, fg, icon}) => (
  <Panel padding={16} style={{height: 108, display: 'flex', flexDirection: 'column', justifyContent: 'space-between'}}>
    <div style={{display: 'flex', alignItems: 'center', gap: 8}}>
      <span
        style={{
          width: 26,
          height: 26,
          borderRadius: 8,
          background: tint,
          color: fg,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {icon}
      </span>
      <span style={{fontFamily: SANS, fontSize: 13, fontWeight: 500, color: C.inkSoft}}>{label}</span>
    </div>
    <div style={{display: 'flex', alignItems: 'flex-end', gap: 10}}>
      <span style={{fontFamily: NUM, fontSize: 32, fontWeight: 700, color: fg, lineHeight: 1, letterSpacing: '-0.02em'}}>
        {value}
      </span>
      <span style={{fontFamily: SANS, fontSize: 11, color: C.muted, lineHeight: 1.6}}>{sub}</span>
    </div>
  </Panel>
);

export const AlertRow: React.FC<{
  tone: 'warn' | 'critical';
  title: string;
  detail: string;
  when: string;
}> = ({tone, title, detail, when}) => {
  const crit = tone === 'critical';
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'flex-start',
        gap: 10,
        padding: '11px 0',
        borderBottom: `1px solid ${C.ruleSoft}`,
      }}
    >
      <span
        style={{
          width: 24,
          height: 24,
          borderRadius: 999,
          flexShrink: 0,
          marginTop: 1,
          background: crit ? C.errorTint : C.warnTint,
          color: crit ? C.error : C.warnText,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: NUM,
          fontSize: 13,
          fontWeight: 700,
        }}
      >
        !
      </span>
      <div style={{minWidth: 0, display: 'flex', flexDirection: 'column', gap: 1}}>
        <span style={{fontFamily: SANS, fontSize: 12.5, fontWeight: 600, color: C.ink, lineHeight: 1.5}}>{title}</span>
        <span style={{fontFamily: SANS, fontSize: 11, color: C.muted, lineHeight: 1.5}}>{detail}</span>
      </div>
      <div style={{marginLeft: 'auto', display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 2}}>
        <span style={{fontFamily: NUM, fontSize: 9.5, color: C.gray400, whiteSpace: 'nowrap'}}>{when}</span>
        <span style={{fontFamily: SANS, fontSize: 10.5, color: C.teal, fontWeight: 500, whiteSpace: 'nowrap'}}>
          ពិនិត្យមើល
        </span>
      </div>
    </div>
  );
};

export const StatusChip: React.FC<{kind: 'good' | 'warn' | 'critical' | 'collar' | 'none'}> = ({kind}) => {
  const map = {
    good: {bg: C.successTint, fg: C.successText, dot: C.success, label: 'សុខភាពល្អ'},
    warn: {bg: C.warnTint, fg: C.warnText, dot: C.warn, label: 'ត្រូវយកចិត្តទុកដាក់'},
    critical: {bg: C.errorTint, fg: C.errorText, dot: C.error, label: 'ឈឺ'},
    collar: {bg: C.tealTint, fg: C.tealText, dot: C.teal, label: 'អនឡាញ'},
    none: {bg: C.sunken, fg: C.inkSoft, dot: C.gray400, label: 'គ្មានទិន្នន័យ'},
  }[kind];
  return (
    <Chip bg={map.bg} fg={map.fg} dot={map.dot} style={{fontSize: 11.5, padding: '3px 10px'}}>
      {map.label}
    </Chip>
  );
};

export const TempText: React.FC<{value: string; bad?: boolean; size?: number}> = ({value, bad, size = 12.5}) => (
  <span style={{fontFamily: NUM, fontSize: size, fontWeight: 600, color: bad ? C.error : C.ink, letterSpacing: '-0.01em'}}>
    {value}
  </span>
);

export const ActivityBar: React.FC<{value: number; width?: number}> = ({value, width = 66}) => {
  const color = value > 0.7 ? C.success : value > 0.4 ? C.warn : C.error;
  return (
    <div style={{display: 'flex', alignItems: 'center', gap: 8}}>
      <div style={{width, height: 5, borderRadius: 999, background: C.sunken, overflow: 'hidden'}}>
        <div style={{width: `${value * 100}%`, height: 5, background: color, borderRadius: 999}} />
      </div>
      <span style={{fontFamily: NUM, fontSize: 10.5, color: C.muted, width: 30}}>{Math.round(value * 100)}%</span>
    </div>
  );
};
