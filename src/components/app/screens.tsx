import React from 'react';
import {
  Activity,
  AlertTriangle,
  ArrowLeft,
  BatteryMedium,
  Bell,
  CheckCircle2,
  ChevronLeft,
  Download,
  HeartPulse,
  MapPin,
  PawPrint,
  Plus,
  ShieldCheck,
  SlidersHorizontal,
  Thermometer,
  Wifi,
} from 'lucide-react';
import {C, NUM, SANS} from '../../theme';
import {Chip, Counter, LineChart, Panel, ProgressBar} from '../ui';
import {progress} from '../../lib/anim';
import {
  ActivityBar,
  AlertRow,
  AppChrome,
  GhostButton,
  KpiCard,
  PageHeader,
  PrimaryButton,
  StatusChip,
  TempText,
} from './AppChrome';

const KH = {fontFamily: SANS};
const L = {fontFamily: NUM};

/* ================================================================== */
/* Dashboard                                                           */
/* ================================================================== */

const HERD_TEMP = [38.32, 38.41, 38.38, 38.45, 38.4, 38.47, 38.52];
const DAYS = ['21', '22', '23', '24', '25', '26', '27'];

export const DashboardScreen: React.FC<{frame: number; base: number}> = ({frame, base}) => (
  <AppChrome active={0} crumb="ផ្ទាំងគ្រប់គ្រង">
    <PageHeader
      title="ផ្ទាំងគ្រប់គ្រង"
      subtitle="ទិដ្ឋភាពរួមនៃហ្វូងសត្វ សុខភាព និងឧបករណ៍"
      right={
        <PrimaryButton icon={<Plus size={15} strokeWidth={2.2} />}>បន្ថែម</PrimaryButton>
      }
    />

    <div style={{display: 'flex', gap: 14, marginTop: 14, height: 108, flexShrink: 0}}>
      <div style={{flex: 1}}>
        <KpiCard
          label="សត្វសរុប"
          value={<Counter to={24} start={base + 60} khmer />}
          sub="ក្នុងហ្វូងទាំងអស់"
          tint={C.navyTint}
          fg={C.navy}
          icon={<PawPrint size={15} strokeWidth={1.9} />}
        />
      </div>
      <div style={{flex: 1}}>
        <KpiCard
          label="មានសុខភាពល្អ"
          value={<Counter to={20} start={base + 72} khmer />}
          sub="83% នៃហ្វូង"
          tint={C.successTint}
          fg={C.successText}
          icon={<CheckCircle2 size={15} strokeWidth={1.9} />}
        />
      </div>
      <div style={{flex: 1}}>
        <KpiCard
          label="ឈឺ"
          value={<Counter to={3} start={base + 84} khmer />}
          sub="ត្រូវពិនិត្យព្យាបាល"
          tint={C.warnTint}
          fg={C.warnText}
          icon={<AlertTriangle size={15} strokeWidth={1.9} />}
        />
      </div>
      <div style={{flex: 1}}>
        <KpiCard
          label="ការជូនដំណឹង"
          value={<Counter to={1} start={base + 96} khmer />}
          sub="ថ្ងៃនេះ"
          tint={C.errorTint}
          fg={C.error}
          icon={<Bell size={15} strokeWidth={1.9} />}
        />
      </div>
    </div>

    <div style={{display: 'flex', gap: 16, marginTop: 14, height: 320, flexShrink: 0}}>
      <Panel padding={18} style={{width: 748, display: 'flex', flexDirection: 'column'}}>
        <div style={{display: 'flex', alignItems: 'flex-start'}}>
          <div>
            <div style={{fontFamily: SANS, fontSize: 14.5, fontWeight: 600, color: C.ink, lineHeight: 1.5}}>
              សីតុណ្ហភាពមធ្យមហ្វូង
            </div>
            <div style={{fontFamily: SANS, fontSize: 10.5, color: C.muted, marginTop: 2, lineHeight: 1.5}}>
              7 ថ្ងៃចុងក្រោយ • បន្ទាត់ក្រហម = កម្រិត 39.5°C
            </div>
          </div>
          <div style={{marginLeft: 'auto', textAlign: 'right'}}>
            <div style={{fontFamily: SANS, fontSize: 9.5, color: C.muted}}>ថ្ងៃនេះ</div>
            <div style={{...L, fontSize: 24, fontWeight: 700, color: C.teal, lineHeight: 1.2}}>38.5°C</div>
          </div>
        </div>
        <div style={{marginTop: 8}}>
          <LineChart
            width={706}
            height={232}
            data={HERD_TEMP}
            labels={DAYS}
            draw={progress(frame, base + 90, 150)}
            threshold={39.5}
            min={37.4}
            max={40.4}
            gridLines={4}
          />
        </div>
      </Panel>

      <Panel padding={18} style={{flex: 1, display: 'flex', flexDirection: 'column'}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 8}}>
          <span style={{fontFamily: SANS, fontSize: 14.5, fontWeight: 600, color: C.ink}}>ការជូនដំណឹងថ្មីៗ</span>
          <Chip bg={C.errorTint} fg={C.errorText} style={{fontSize: 10.5, padding: '1px 8px'}}>
            6
          </Chip>
          <span style={{marginLeft: 'auto', fontFamily: SANS, fontSize: 10.5, color: C.muted}}>មើលទាំងអស់</span>
        </div>
        <div style={{marginTop: 4}}>
          <AlertRow
            tone="critical"
            title="សីតុណ្ហភាព 39.82°C ខ្ពស់ជាងកម្រិត"
            detail="#KH-006 • គោពូជក្នុងស្រុក"
            when="20 នាទីមុន"
          />
          <AlertRow
            tone="warn"
            title="ចលនាធ្លាក់ចុះ 80%"
            detail="#KH-008 • អាចកំពុងឈឺ"
            when="45 នាទីមុន"
          />
          <AlertRow
            tone="warn"
            title="ចលនាធ្លាក់ចុះ 92%"
            detail="#KH-002 • ត្រូវពិនិត្យ"
            when="1 ម៉ោងមុន"
          />
          <AlertRow
            tone="warn"
            title="សីតុណ្ហភាព 39.76°C"
            detail="#KH-004 • ខ្ពស់ជាងកម្រិត"
            when="2 ម៉ោងមុន"
          />
        </div>
        <div
          style={{
            marginTop: 'auto',
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            borderTop: `1px solid ${C.ruleSoft}`,
            paddingTop: 10,
            fontFamily: SANS,
            fontSize: 11,
            color: C.muted,
          }}
        >
          <span style={{width: 6, height: 6, borderRadius: 999, background: C.success}} />
          ការត្រួតពិនិត្យកំពុងដំណើរការ
          <span style={{marginLeft: 'auto', ...L, fontSize: 10}}>24/7</span>
        </div>
      </Panel>
    </div>

    <Panel padding={0} style={{marginTop: 14, flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden'}}>
      <div style={{height: 44, display: 'flex', alignItems: 'center', padding: '0 18px', flexShrink: 0}}>
        <span style={{fontFamily: SANS, fontSize: 14, fontWeight: 600, color: C.ink}}>សុខភាពឧបករណ៍</span>
        <span style={{marginLeft: 12, display: 'flex', alignItems: 'center', gap: 6, fontFamily: SANS, fontSize: 10.5, color: C.successText}}>
          <span style={{width: 6, height: 6, borderRadius: 999, background: C.success}} /> 9 អនឡាញ
        </span>
        <span style={{marginLeft: 'auto', fontFamily: SANS, fontSize: 10.5, color: C.teal}}>មើលទាំងអស់</span>
      </div>
      <div
        style={{
          height: 32,
          background: C.sunken,
          display: 'flex',
          alignItems: 'center',
          padding: '0 18px',
          fontFamily: SANS,
          fontSize: 10.5,
          color: C.muted,
          flexShrink: 0,
        }}
      >
        <span style={{width: 150}}>លេខស៊េរី</span>
        <span style={{width: 130}}>លេខសត្វ</span>
        <span style={{width: 190}}>ថ្ម</span>
        <span style={{width: 190}}>ម៉ោងចុងក្រោយ</span>
        <span>ស្ថានភាព</span>
      </div>
      {[
        {serial: 'CLR-1001', animal: '#KH-001', battery: 0.91, time: '28 វិនាទីមុន'},
        {serial: 'CLR-1002', animal: '#KH-002', battery: 0.78, time: '28 វិនាទីមុន'},
        {serial: 'CLR-1003', animal: '#KH-003', battery: 0.63, time: '28 វិនាទីមុន'},
        {serial: 'CLR-1004', animal: '#KH-004', battery: 0.15, time: '28 វិនាទីមុន'},
      ].map((row) => (
        <div
          key={row.serial}
          style={{
            height: 42,
            display: 'flex',
            alignItems: 'center',
            padding: '0 18px',
            borderTop: `1px solid ${C.ruleSoft}`,
            fontFamily: SANS,
            fontSize: 12,
            color: C.inkSoft,
            flexShrink: 0,
          }}
        >
          <span style={{width: 150, ...L, fontSize: 11.5}}>{row.serial}</span>
          <span style={{width: 130, ...L, fontSize: 11.5}}>{row.animal}</span>
          <span style={{width: 190, display: 'flex', alignItems: 'center', gap: 8}}>
            <BatteryMedium size={15} color={row.battery > 0.2 ? C.success : C.warn} strokeWidth={1.8} />
            <ProgressBar value={row.battery} color={row.battery > 0.2 ? C.success : C.warn} width={70} />
            <span style={{...L, fontSize: 10.5}}>{Math.round(row.battery * 100)}%</span>
          </span>
          <span style={{width: 190, fontSize: 11.5}}>{row.time}</span>
          <span>
            <Chip
              bg={row.battery > 0.2 ? C.successTint : C.warnTint}
              fg={row.battery > 0.2 ? C.successText : C.warnText}
              dot={row.battery > 0.2 ? C.success : C.warn}
              style={{fontSize: 10.5, padding: '2px 9px'}}
            >
              {row.battery > 0.2 ? 'អនឡាញ' : 'ចុះខ្សោយ'}
            </Chip>
          </span>
        </div>
      ))}
    </Panel>
  </AppChrome>
);

/* ================================================================== */
/* Herd                                                                */
/* ================================================================== */

const HERD_ROWS = [
  {id: '#KH-001', breed: 'គោពូជក្នុងស្រុក', collar: 'CLR-1001', temp: '38.4', act: 0.91, loc: 'វាលខាងជើង', status: 'good' as const},
  {id: '#KH-002', breed: 'គោពូជក្នុងស្រុក', collar: 'CLR-1002', temp: '38.6', act: 0.78, loc: 'វាលខាងជើង', status: 'good' as const},
  {id: '#KH-003', breed: 'គោពូជក្នុងស្រុក', collar: 'CLR-1003', temp: '38.5', act: 0.63, loc: 'ស្រះទឹក', status: 'good' as const},
  {id: '#KH-004', breed: 'គោពូជក្នុងស្រុក', collar: 'CLR-1004', temp: '39.7', act: 0.55, loc: 'វាលខាងត្បូង', status: 'warn' as const},
  {id: '#KH-005', breed: 'គោពូជក្នុងស្រុក', collar: 'CLR-1005', temp: '38.4', act: 0.88, loc: 'ក្រោល A', status: 'good' as const},
  {id: '#KH-006', breed: 'គោពូជក្នុងស្រុក', collar: 'CLR-1006', temp: '39.8', act: 0.38, loc: 'ក្រោល A', status: 'critical' as const},
  {id: '#KH-007', breed: 'គោពូជក្នុងស្រុក', collar: 'CLR-1007', temp: '39.8', act: 0.62, loc: 'វាលខាងជើង', status: 'critical' as const},
  {id: '#KH-008', breed: 'គោពូជក្នុងស្រុក', collar: 'CLR-1008', temp: '38.6', act: 0.81, loc: 'ក្រោល B', status: 'good' as const},
];

export const HerdScreen: React.FC<{frame: number; base: number; selectedId?: string}> = ({
  frame,
  base,
  selectedId,
}) => (
  <AppChrome active={1} crumb="គ្រប់គ្រងហ្វូងសត្វ">
    <PageHeader
      title="គ្រប់គ្រងហ្វូងសត្វ"
      subtitle="24 សត្វ • 8 កូឡា • ទិន្នន័យផ្ទាល់ពីច្រកទ្វារ 2"
      right={
        <>
          <GhostButton icon={<Download size={14} strokeWidth={2} />}>នាំចេញ</GhostButton>
          <PrimaryButton icon={<Plus size={15} strokeWidth={2.2} />}>បន្ថែមសត្វ</PrimaryButton>
        </>
      }
    />

    <div style={{display: 'flex', alignItems: 'center', gap: 10, marginTop: 14, height: 42, flexShrink: 0}}>
      <div
        style={{
          width: 300,
          height: 38,
          borderRadius: 8,
          border: `1px solid ${C.rule}`,
          background: C.white,
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          padding: '0 12px',
          fontFamily: SANS,
          fontSize: 12,
          color: C.gray400,
        }}
      >
        <SlidersHorizontal size={14} strokeWidth={1.9} />
        ស្វែងរកលេខសត្វ ឬកូឡា...
      </div>
      {[
        {label: 'ទាំងអស់ 24', active: true},
        {label: 'សុខភាពល្អ 20', active: false},
        {label: 'ឈឺ 3', active: false},
        {label: 'ត្រូវយកចិត្តទុកដាក់ 1', active: false},
      ].map((chip) => (
        <div
          key={chip.label}
          style={{
            height: 32,
            padding: '0 14px',
            borderRadius: 999,
            display: 'flex',
            alignItems: 'center',
            fontFamily: SANS,
            fontSize: 11.5,
            fontWeight: chip.active ? 600 : 400,
            background: chip.active ? C.navy : C.panel,
            color: chip.active ? C.white : C.inkSoft,
            border: `1px solid ${chip.active ? C.navy : C.rule}`,
          }}
        >
          {chip.label}
        </div>
      ))}
      <div style={{marginLeft: 'auto', fontFamily: SANS, fontSize: 11, color: C.muted}}>
        ធ្វើបច្ចុប្បន្នភាព <span style={{...L, color: C.success}}>28 វិនាទីមុន</span>
      </div>
    </div>

    <Panel padding={0} style={{marginTop: 14, flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden'}}>
      <div style={{height: 44, display: 'flex', alignItems: 'center', padding: '0 20px', flexShrink: 0}}>
        <span style={{fontFamily: SANS, fontSize: 13.5, fontWeight: 600, color: C.ink}}>បញ្ជីសត្វ</span>
        <Chip bg={C.navyTint} fg={C.navyText} style={{marginLeft: 10, fontSize: 10.5, padding: '2px 9px'}}>
          24 សត្វ
        </Chip>
        <span style={{marginLeft: 'auto', fontFamily: SANS, fontSize: 10.5, color: C.muted}}>ទំព័រ 1 នៃ 3</span>
      </div>

      <div
        style={{
          height: 36,
          background: C.sunken,
          display: 'flex',
          alignItems: 'center',
          padding: '0 20px',
          fontFamily: SANS,
          fontSize: 10.5,
          color: C.muted,
          flexShrink: 0,
        }}
      >
        <span style={{width: 110}}>លេខសត្វ</span>
        <span style={{width: 160}}>ពូជ</span>
        <span style={{width: 120}}>កូឡា</span>
        <span style={{width: 110}}>សីតុណ្ហភាព</span>
        <span style={{width: 140}}>ចលនា</span>
        <span style={{width: 176}}>ទីតាំង</span>
        <span>ស្ថានភាព</span>
      </div>

      {HERD_ROWS.map((row, i) => {
        const selected = row.id === selectedId;
        const rowAlpha = progress(frame, base + 12 + i * 4, 18);
        return (
          <div
            key={row.id}
            style={{
              height: 60,
              display: 'flex',
              alignItems: 'center',
              padding: '0 20px',
              borderTop: `1px solid ${C.ruleSoft}`,
              background: selected ? C.navyTint : row.status === 'critical' ? '#FFF8F8' : C.panel,
              boxShadow: selected ? `inset 3px 0 0 ${C.navy}` : undefined,
              fontFamily: SANS,
              fontSize: 12,
              color: C.inkSoft,
              opacity: rowAlpha,
              flexShrink: 0,
              transition: 'none',
            }}
          >
            <span style={{width: 110, ...L, fontSize: 12, fontWeight: 600, color: selected ? C.navy : C.ink}}>{row.id}</span>
            <span style={{width: 160, fontSize: 11.5}}>{row.breed}</span>
            <span style={{width: 120, ...L, fontSize: 11}}>{row.collar}</span>
            <span style={{width: 110}}>
              <TempText value={`${row.temp}°C`} bad={row.status !== 'good'} />
            </span>
            <span style={{width: 140}}>
              <ActivityBar value={row.act} />
            </span>
            <span style={{width: 176, display: 'flex', alignItems: 'center', gap: 5, fontSize: 11.5}}>
              <MapPin size={13} color={C.gray400} strokeWidth={1.9} />
              {row.loc}
            </span>
            <span style={{display: 'flex', alignItems: 'center', gap: 10}}>
              <StatusChip kind={row.status} />
              {selected ? <span style={{fontFamily: SANS, fontSize: 10.5, color: C.teal}}>មើលលម្អិត</span> : null}
            </span>
          </div>
        );
      })}

      <div
        style={{
          marginTop: 'auto',
          height: 44,
          borderTop: `1px solid ${C.ruleSoft}`,
          display: 'flex',
          alignItems: 'center',
          padding: '0 20px',
          fontFamily: SANS,
          fontSize: 10.5,
          color: C.muted,
          flexShrink: 0,
        }}
      >
        បង្ហាញ 8 ក្នុងចំណោម 24 សត្វ
        <span style={{marginLeft: 'auto', display: 'flex', gap: 6}}>
          {['1', '2', '3'].map((n) => (
            <span
              key={n}
              style={{
                width: 24,
                height: 24,
                borderRadius: 6,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: n === '1' ? C.navy : C.panel,
                color: n === '1' ? C.white : C.inkSoft,
                border: `1px solid ${n === '1' ? C.navy : C.rule}`,
                ...L,
                fontSize: 10,
              }}
            >
              {n}
            </span>
          ))}
        </span>
      </div>
    </Panel>
  </AppChrome>
);

/* ================================================================== */
/* Cattle detail                                                       */
/* ================================================================== */

// 25 points across 24h: slowly rising, crossing the 39.5 threshold late.
const DETAIL_TEMP = [
  38.2, 38.18, 38.22, 38.25, 38.31, 38.28, 38.33, 38.4, 38.52, 38.6, 38.71, 38.68, 38.74, 38.8, 38.86, 38.92,
  38.98, 39.05, 39.18, 39.34, 39.48, 39.61, 39.7, 39.76, 39.82,
];
// One label per data point; only every 4th hour is printed.
const DETAIL_LABELS = DETAIL_TEMP.map((_, i) => (i % 4 === 0 ? String(i).padStart(2, '0') : ''));

const ACTIVITY = [0.72, 0.65, 0.6, 0.58, 0.55, 0.62, 0.68, 0.74, 0.7, 0.66, 0.61, 0.57, 0.52, 0.48, 0.55, 0.6, 0.64, 0.58, 0.5, 0.44, 0.4, 0.36, 0.42, 0.38];

export const CattleScreen: React.FC<{frame: number; base: number; showToast?: boolean}> = ({
  frame,
  base,
  showToast = true,
}) => {
  const draw = progress(frame, base + 40, 150);
  const dotOpacity = progress(frame, base + 170, 20);

  return (
    <AppChrome active={1} crumb="គ្រប់គ្រងហ្វូងសត្វ / #KH-007">
      <div style={{display: 'flex', alignItems: 'center', gap: 7, height: 26, flexShrink: 0}}>
        <ArrowLeft size={14} color={C.navy} strokeWidth={2} />
        <span style={{fontFamily: SANS, fontSize: 12, fontWeight: 500, color: C.navy}}>ត្រឡប់ទៅហ្វូងសត្វ</span>
      </div>

      <div style={{display: 'flex', alignItems: 'flex-end', height: 72, flexShrink: 0, paddingTop: 6}}>
        <div style={{display: 'flex', flexDirection: 'column', gap: 6}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
            <span style={{...L, fontSize: 30, fontWeight: 700, color: C.navy, letterSpacing: '-0.02em'}}>#KH-007</span>
            <StatusChip kind="critical" />
          </div>
          <div style={{fontFamily: SANS, fontSize: 12, color: C.muted}}>
            គោពូជក្នុងស្រុក • កូឡា CLR-1007 • វាលខាងជើង
          </div>
        </div>
        <div style={{marginLeft: 'auto', display: 'flex', gap: 10}}>
          <GhostButton icon={<Bell size={14} strokeWidth={2} />}>កំណត់ការជូនដំណឹង</GhostButton>
          <PrimaryButton icon={<HeartPulse size={15} strokeWidth={2} />}>ពិនិត្យសុខភាព</PrimaryButton>
        </div>
      </div>

      <div style={{display: 'flex', gap: 12, marginTop: 12, height: 92, flexShrink: 0}}>
        {[
          {label: 'សីតុណ្ហភាព', value: '39.8°C', icon: <Thermometer size={15} />, tint: C.errorTint, fg: C.error, sub: '+0.3°C ខ្ពស់ជាងកម្រិត'},
          {label: 'ចលនា', value: '62%', icon: <Activity size={15} />, tint: C.warnTint, fg: C.warnText, sub: 'ធ្លាក់ចុះ 38%'},
          {label: 'ថ្មកូឡា', value: '78%', icon: <BatteryMedium size={15} />, tint: C.successTint, fg: C.successText, sub: 'ប្រហែល 9 ថ្ងៃ'},
          {label: 'សញ្ញាកូឡា', value: 'អនឡាញ', icon: <Wifi size={15} />, tint: C.tealTint, fg: C.tealText, sub: '28 វិនាទីមុន'},
        ].map((s) => (
          <Panel key={s.label} padding={14} style={{flex: 1, display: 'flex', flexDirection: 'column', gap: 4}}>
            <div style={{display: 'flex', alignItems: 'center', gap: 7}}>
              <span
                style={{
                  width: 24,
                  height: 24,
                  borderRadius: 7,
                  background: s.tint,
                  color: s.fg,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                {s.icon}
              </span>
              <span style={{fontFamily: SANS, fontSize: 11, color: C.muted}}>{s.label}</span>
            </div>
            <div style={{display: 'flex', alignItems: 'baseline', gap: 8}}>
              <span style={{...L, fontSize: 22, fontWeight: 700, color: s.fg, lineHeight: 1.1}}>{s.value}</span>
              <span style={{fontFamily: SANS, fontSize: 9.5, color: C.muted}}>{s.sub}</span>
            </div>
          </Panel>
        ))}
      </div>

      <div style={{display: 'flex', gap: 14, marginTop: 14, height: 386, flexShrink: 0}}>
        <Panel padding={18} style={{flex: 1, display: 'flex', flexDirection: 'column'}}>
          <div style={{display: 'flex', alignItems: 'flex-start'}}>
            <div>
              <div style={{fontFamily: SANS, fontSize: 14.5, fontWeight: 600, color: C.ink, lineHeight: 1.5}}>
                សីតុណ្ហភាព 24 ម៉ោង
              </div>
              <div style={{fontFamily: SANS, fontSize: 10.5, color: C.muted, marginTop: 2}}>
                បន្ទាត់ក្រហម = កម្រិតសុខភាព 39.5°C
              </div>
            </div>
            <Chip bg={C.errorTint} fg={C.errorText} dot={C.error} style={{marginLeft: 'auto', fontSize: 10.5}}>
              ខ្ពស់ជាងកម្រិត
            </Chip>
          </div>
          <div style={{position: 'relative', marginTop: 10}}>
            <LineChart
              width={780}
              height={290}
              data={DETAIL_TEMP}
              labels={DETAIL_LABELS}
              draw={draw}
              threshold={39.5}
              thresholdLabel="កម្រិត 39.5°C"
              min={37.4}
              max={40.4}
              gridLines={4}
              strokeWidth={3.4}
              highlight={{value: 39.82, label: '39.82°C', opacity: dotOpacity}}
            />
          </div>
        </Panel>

        <div style={{width: 300, display: 'flex', flexDirection: 'column', gap: 14}}>
          <Panel padding={16} style={{background: '#FFF8F8', borderColor: '#F6C9C9'}}>
            <div style={{display: 'flex', alignItems: 'center', gap: 8}}>
              <span
                style={{
                  width: 26,
                  height: 26,
                  borderRadius: 999,
                  background: C.errorTint,
                  color: C.error,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <AlertTriangle size={15} strokeWidth={2.1} />
              </span>
              <span style={{fontFamily: SANS, fontSize: 13, fontWeight: 600, color: C.errorText}}>ការជូនដំណឹងសកម្ម</span>
            </div>
            <div style={{fontFamily: SANS, fontSize: 12.5, fontWeight: 600, color: C.ink, marginTop: 10, lineHeight: 1.6}}>
              សីតុណ្ហភាពខ្ពស់
            </div>
            <div style={{fontFamily: SANS, fontSize: 11, color: C.muted, lineHeight: 1.6}}>
              39.82°C • ខ្ពស់ជាងកម្រិត 0.32°C
            </div>
            <div style={{display: 'flex', alignItems: 'center', marginTop: 10, gap: 8}}>
              <span style={{...L, fontSize: 9.5, color: C.gray400}}>10 នាទីមុន</span>
              <span style={{marginLeft: 'auto', fontFamily: SANS, fontSize: 11, fontWeight: 600, color: C.teal}}>
                ពិនិត្យមើល
              </span>
            </div>
          </Panel>

          <Panel padding={16} style={{flex: 1}}>
            <div style={{fontFamily: SANS, fontSize: 13, fontWeight: 600, color: C.ink, marginBottom: 8}}>ព័ត៌មានសត្វ</div>
            {[
              ['ពូជ', 'គោពូជក្នុងស្រុក'],
              ['ទម្ងន់', '210 គក'],
              ['អាយុ', '3 ឆ្នាំ'],
              ['កូឡា', 'CLR-1007'],
            ].map(([k, v]) => (
              <div
                key={k}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  padding: '6px 0',
                  borderBottom: `1px solid ${C.ruleSoft}`,
                  fontFamily: SANS,
                  fontSize: 11.5,
                }}
              >
                <span style={{color: C.muted}}>{k}</span>
                <span style={{color: C.ink, fontWeight: 500}}>{v}</span>
              </div>
            ))}
            <div style={{display: 'flex', alignItems: 'center', gap: 6, marginTop: 10, fontFamily: SANS, fontSize: 10.5, color: C.muted}}>
              <MapPin size={12} color={C.gray400} /> វាលខាងជើង • តំបន់ A3
            </div>
          </Panel>
        </div>
      </div>

      <Panel padding={16} style={{marginTop: 14, flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0}}>
        <div style={{display: 'flex', alignItems: 'center'}}>
          <span style={{fontFamily: SANS, fontSize: 13, fontWeight: 600, color: C.ink}}>ចលនាក្នុង 24 ម៉ោង</span>
          <span style={{marginLeft: 'auto', fontFamily: SANS, fontSize: 10.5, color: C.muted}}>
            មធ្យម <span style={{...L, color: C.warnText, fontWeight: 600}}>58%</span>
          </span>
        </div>
        <div style={{display: 'flex', alignItems: 'flex-end', gap: 6, height: 70, marginTop: 10}}>
          {ACTIVITY.map((v, i) => (
            <div
              key={i}
              style={{
                flex: 1,
                height: `${v * 100}%`,
                borderRadius: 3,
                background: v > 0.7 ? C.teal : v > 0.5 ? '#6FBDB8' : C.warn,
                opacity: 0.5 + progress(frame, base + 30 + i * 2, 12) * 0.5,
              }}
            />
          ))}
        </div>
      </Panel>

      {showToast ? <AlertToast frame={frame} start={base + 190} /> : null}
    </AppChrome>
  );
};

const AlertToast: React.FC<{frame: number; start: number}> = ({frame, start}) => {
  const p = progress(frame, start, 22);
  return (
    <div
      style={{
        position: 'absolute',
        top: 14,
        right: 24,
        width: 372,
        background: C.panel,
        border: `1px solid ${C.rule}`,
        borderLeft: `4px solid ${C.error}`,
        borderRadius: 10,
        boxShadow: '0 16px 40px rgba(0,0,0,0.18)',
        padding: '12px 14px',
        display: 'flex',
        gap: 11,
        opacity: p,
        transform: `translateY(${(1 - p) * -24}px)`,
        zIndex: 60,
      }}
    >
      <span
        style={{
          width: 30,
          height: 30,
          borderRadius: 999,
          flexShrink: 0,
          background: C.errorTint,
          color: C.error,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Bell size={16} strokeWidth={2.1} />
      </span>
      <div style={{display: 'flex', flexDirection: 'column', gap: 2, minWidth: 0}}>
        <span style={{fontFamily: SANS, fontSize: 12, fontWeight: 600, color: C.ink}}>ការជូនដំណឹងថ្មី</span>
        <span style={{fontFamily: SANS, fontSize: 11, color: C.muted, lineHeight: 1.5}}>
          #KH-007 សីតុណ្ហភាព 39.8°C — ខ្ពស់ជាងកម្រិត
        </span>
        <span style={{fontFamily: NUM, fontSize: 9, color: C.gray400}}>ឥឡូវនេះ</span>
      </div>
      <span style={{marginLeft: 'auto', fontFamily: SANS, fontSize: 10.5, color: C.teal, whiteSpace: 'nowrap', alignSelf: 'center'}}>
        មើល
      </span>
    </div>
  );
};

/* ================================================================== */
/* Phone                                                               */
/* ================================================================== */

export const PhoneScreen: React.FC<{frame: number; base: number}> = ({frame, base}) => (
  <div
    style={{
      width: 390,
      height: 844,
      background: C.canvas,
      fontFamily: SANS,
      color: C.ink,
      display: 'flex',
      flexDirection: 'column',
      overflow: 'hidden',
    }}
  >
    <div style={{height: 46, display: 'flex', alignItems: 'center', padding: '0 22px', justifyContent: 'space-between', flexShrink: 0}}>
      <span style={{...L, fontSize: 12, fontWeight: 600}}>9:41</span>
      <div style={{display: 'flex', alignItems: 'center', gap: 5}}>
        <Wifi size={12} />
        <span style={{...L, fontSize: 10, fontWeight: 600}}>5G</span>
        <div style={{width: 20, height: 10, border: '1px solid #171717', borderRadius: 3, padding: 1}}>
          <div style={{width: '72%', height: '100%', background: C.ink, borderRadius: 1}} />
        </div>
      </div>
    </div>

    <div style={{padding: '4px 18px 14px', display: 'flex', alignItems: 'center', gap: 10, flexShrink: 0}}>
      <div
        style={{
          width: 30,
          height: 30,
          borderRadius: 999,
          border: `1px solid ${C.rule}`,
          background: C.panel,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <ChevronLeft size={17} color={C.navy} />
      </div>
      <div style={{display: 'flex', flexDirection: 'column'}}>
        <span style={{fontFamily: SANS, fontSize: 18, fontWeight: 700, color: C.navy, lineHeight: 1.3}}>ការជូនដំណឹង</span>
        <span style={{fontFamily: SANS, fontSize: 10, color: C.muted}}>សុខសត្វ • ហ្វូងដេម៉ូ</span>
      </div>
      <div style={{marginLeft: 'auto', position: 'relative'}}>
        <Bell size={19} color={C.inkSoft} strokeWidth={1.8} />
        <span
          style={{
            position: 'absolute',
            top: -2,
            right: -2,
            width: 7,
            height: 7,
            borderRadius: 999,
            background: C.error,
            border: '1.5px solid #F8F8F8',
          }}
        />
      </div>
    </div>

    <div style={{padding: '0 16px', display: 'flex', flexDirection: 'column', gap: 12, flex: 1, minHeight: 0}}>
      <div
        style={{
          background: '#FFF6F6',
          border: `1px solid #F6C9C9`,
          borderLeft: `4px solid ${C.error}`,
          borderRadius: 12,
          padding: 14,
          boxShadow: '0 2px 12px rgba(0,0,0,0.05)',
        }}
      >
        <div style={{display: 'flex', alignItems: 'center', gap: 8}}>
          <span
            style={{
              width: 28,
              height: 28,
              borderRadius: 999,
              background: C.errorTint,
              color: C.error,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <AlertTriangle size={16} strokeWidth={2.2} />
          </span>
          <div style={{display: 'flex', flexDirection: 'column'}}>
            <span style={{fontFamily: SANS, fontSize: 13.5, fontWeight: 600, color: C.errorText}}>សីតុណ្ហភាពខ្ពស់</span>
            <span style={{fontFamily: NUM, fontSize: 9.5, color: C.gray400}}>ឥឡូវនេះ</span>
          </div>
          <span style={{marginLeft: 'auto', ...L, fontSize: 9.5, color: C.gray400}}>#KH-007</span>
        </div>
        <div style={{fontFamily: SANS, fontSize: 13, fontWeight: 600, color: C.ink, marginTop: 10, lineHeight: 1.6}}>
          សីតុណ្ហភាព 39.8°C
        </div>
        <div style={{fontFamily: SANS, fontSize: 11, color: C.muted, lineHeight: 1.6}}>
          ខ្ពស់ជាងកម្រិតសុខភាព 0.3°C • សូមពិនិត្យសត្វ
        </div>
        <div style={{display: 'flex', gap: 8, marginTop: 12}}>
          <div
            style={{
              flex: 1,
              height: 34,
              borderRadius: 8,
              background: C.navy,
              color: C.white,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontFamily: SANS,
              fontSize: 11.5,
              fontWeight: 500,
            }}
          >
            ពិនិត្យមើល
          </div>
          <div
            style={{
              width: 92,
              height: 34,
              borderRadius: 8,
              border: `1px solid ${C.rule}`,
              background: C.panel,
              color: C.inkSoft,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontFamily: SANS,
              fontSize: 11.5,
            }}
          >
            ពន្យារពេល
          </div>
        </div>
      </div>

      <div
        style={{
          background: C.panel,
          border: `1px solid ${C.rule}`,
          borderRadius: 12,
          overflow: 'hidden',
          height: 178,
          position: 'relative',
        }}
      >
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(135deg, #E8EFE4 0%, #DCE8D5 45%, #E9E4CF 100%)',
          }}
        />
        <svg width={358} height={178} style={{position: 'absolute', inset: 0}}>
          <path d="M-20 120 C 60 96, 120 140, 200 110 S 320 70, 400 96" stroke="#FFFFFF" strokeWidth={9} fill="none" opacity={0.85} />
          <path d="M-20 120 C 60 96, 120 140, 200 110 S 320 70, 400 96" stroke="#C7D2C0" strokeWidth={1.4} fill="none" />
          <path d="M90 -20 C 110 50, 80 100, 120 190" stroke="#FFFFFF" strokeWidth={6} fill="none" opacity={0.8} />
          <path d="M260 -20 C 245 60, 280 120, 250 200" stroke="#FFFFFF" strokeWidth={5} fill="none" opacity={0.7} />
          <path d="M120 150 L 168 132 L 214 96" stroke={C.teal} strokeWidth={2.2} strokeDasharray="5 4" fill="none" opacity={0.8} />
        </svg>
        <div
          style={{
            position: 'absolute',
            left: 204,
            top: 86,
            width: 16,
            height: 16,
            borderRadius: 999,
            background: C.error,
            border: `3px solid #FFFFFF`,
            boxShadow: '0 0 0 4px rgba(220,38,38,0.2)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            left: 124,
            top: 142,
            width: 10,
            height: 10,
            borderRadius: 999,
            background: C.navy,
            border: `2.5px solid #FFFFFF`,
          }}
        />
        <div
          style={{
            position: 'absolute',
            left: 12,
            top: 12,
            background: 'rgba(255,255,255,0.92)',
            borderRadius: 8,
            padding: '5px 9px',
            fontFamily: SANS,
            fontSize: 10,
            fontWeight: 600,
            color: C.navy,
            display: 'flex',
            alignItems: 'center',
            gap: 5,
          }}
        >
          <MapPin size={11} color={C.error} /> #KH-007 • វាលខាងជើង
        </div>
      </div>

      <div
        style={{
          background: C.panel,
          border: `1px solid ${C.rule}`,
          borderRadius: 12,
          padding: 12,
        }}
      >
        <div style={{display: 'flex', alignItems: 'baseline'}}>
          <span style={{fontFamily: SANS, fontSize: 11.5, fontWeight: 600, color: C.ink}}>សីតុណ្ហភាព 24 ម៉ោង</span>
          <span style={{marginLeft: 'auto', ...L, fontSize: 16, fontWeight: 700, color: C.error}}>39.8°C</span>
        </div>
        <div style={{marginTop: 4}}>
          <LineChart
            width={326}
            height={92}
            data={DETAIL_TEMP}
            draw={progress(frame, base + 40, 120)}
            threshold={39.5}
            min={37.4}
            max={40.4}
            gridLines={2}
            strokeWidth={2}
          />
        </div>
      </div>

      <div
        style={{
          background: C.panel,
          border: `1px solid ${C.rule}`,
          borderRadius: 12,
          padding: '10px 12px',
          display: 'flex',
          flexDirection: 'column',
          gap: 6,
        }}
      >
        {[
          ['ពូជ', 'គោពូជក្នុងស្រុក'],
          ['ទម្ងន់', '210 គក'],
          ['ទីតាំង', 'វាលខាងជើង'],
        ].map(([k, v]) => (
          <div key={k} style={{display: 'flex', justifyContent: 'space-between', fontFamily: SANS, fontSize: 11}}>
            <span style={{color: C.muted}}>{k}</span>
            <span style={{color: C.ink, fontWeight: 500}}>{v}</span>
          </div>
        ))}
      </div>

      <div style={{fontFamily: SANS, fontSize: 10.5, color: C.muted, textAlign: 'center', marginTop: 'auto', paddingBottom: 8}}>
        ធ្វើបច្ចុប្បន្នភាព <span style={{...L}}>28 វិនាទីមុន</span>
      </div>
    </div>

    <div
      style={{
        height: 64,
        background: C.panel,
        borderTop: `1px solid ${C.rule}`,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-around',
        padding: '0 18px',
        flexShrink: 0,
      }}
    >
      {[
        {icon: <PawPrint size={19} />, label: 'ហ្វូង', active: false},
        {icon: <Bell size={19} />, label: 'ជូនដំណឹង', active: true},
        {icon: <MapPin size={19} />, label: 'ផែនទី', active: false},
        {icon: <ShieldCheck size={19} />, label: 'សុខភាព', active: false},
      ].map((item) => (
        <div
          key={item.label}
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 3,
            color: item.active ? C.navy : C.gray400,
            fontFamily: SANS,
            fontSize: 9,
            fontWeight: item.active ? 600 : 400,
          }}
        >
          {item.icon}
          {item.label}
        </div>
      ))}
    </div>
  </div>
);
