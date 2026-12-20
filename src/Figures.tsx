import { titleFor } from './book'
import { useState, type ReactNode } from 'react'
import {
  Archive,
  Award,
  BellRing,
  BookOpen,
  Boxes,
  BriefcaseBusiness,
  CalendarCheck,
  Camera,
  ChartNoAxesCombined,
  CircleCheck,
  Clock3,
  ClipboardCheck,
  CodeXml,
  Contact,
  Database,
  FileCheck2,
  FileKey,
  FileSearch,
  Fingerprint,
  Folder,
  Globe2,
  HardDrive,
  History,
  KeyRound,
  Layers,
  ListChecks,
  LockKeyhole,
  Mail,
  MapPin,
  MessageCircle,
  Microscope,
  Network,
  Package,
  PanelTop,
  Printer,
  RadioTower,
  ScanSearch,
  Search,
  Settings,
  ShieldCheck,
  ShieldQuestion,
  Timer,
  UserCheck,
  Users,
  Wifi,
  ZoomIn,
  ZoomOut,
} from 'lucide-react'
import diagrams from '../content/figures.json'
import './figures.css'

type Plate = { kind: string; items: string[][]; caption: string }
const plates: Record<string, Plate> = diagrams
const black = '#143451',
  ink = 'var(--title)',
  sub = 'var(--text)',
  paper = 'var(--paper)',
  fade = 'var(--hair)'
const teal = '#0ba99c',
  blue = '#4d86ef',
  orange = '#eea438',
  red = '#e36759',
  violet = '#8775dc'
const colors = [teal, blue, orange, violet, red]
const dark = '#0e2844',
  mint = '#85f6dc',
  white = '#f7fffe'
const glyphs = {
  archive: Archive,
  award: Award,
  bell: BellRing,
  book: BookOpen,
  boxes: Boxes,
  case: BriefcaseBusiness,
  calendar: CalendarCheck,
  camera: Camera,
  chart: ChartNoAxesCombined,
  check: CircleCheck,
  clock: Clock3,
  review: ClipboardCheck,
  code: CodeXml,
  badge: Contact,
  data: Database,
  report: FileCheck2,
  secret: FileKey,
  inspect: FileSearch,
  finger: Fingerprint,
  folder: Folder,
  web: Globe2,
  disk: HardDrive,
  past: History,
  key: KeyRound,
  layers: Layers,
  list: ListChecks,
  lock: LockKeyhole,
  mail: Mail,
  pin: MapPin,
  chat: MessageCircle,
  lab: Microscope,
  net: Network,
  box: Package,
  page: PanelTop,
  print: Printer,
  tower: RadioTower,
  scan: ScanSearch,
  find: Search,
  settings: Settings,
  shield: ShieldCheck,
  unknown: ShieldQuestion,
  timer: Timer,
  access: UserCheck,
  people: Users,
  wifi: Wifi,
}
function Label({
  x,
  y,
  children,
  size = 15,
  color = ink,
  weight = 620,
  align = 'middle',
}: {
  x: number
  y: number
  children: ReactNode
  size?: number
  color?: string
  weight?: number
  align?: 'start' | 'middle' | 'end'
}) {
  return (
    <text x={x} y={y} fontWeight={weight} fontSize={size} fill={color} textAnchor={align}>
      {children}
    </text>
  )
}
function Arrow({
  x,
  y,
  to,
  end = y,
  tone = teal,
  dashed = false,
}: {
  x: number
  y: number
  to: number
  end?: number
  tone?: string
  dashed?: boolean
}) {
  const angle = (Math.atan2(end - y, to - x) * 180) / Math.PI
  const width = Math.hypot(to - x, end - y)
  return (
    <g transform={`translate(${x} ${y}) rotate(${angle})`}>
      <path
        d={`M0 0H${width - 5}`}
        stroke={tone}
        strokeWidth="2.4"
        strokeDasharray={dashed ? '5 5' : undefined}
        strokeLinecap="round"
        fill="none"
      />
      <path transform={`translate(${width} 0)`} fill={tone} d="M0 0l-10 -5.6 2 5.6-2 5.6Z" />
    </g>
  )
}
function Status({ x, y, good }: { x: number; y: number; good: boolean }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r="10.5" fill={good ? '#00877e' : '#cb4b44'} stroke={paper} strokeWidth="1.6" />
      <path
        d={good ? 'M-4 0l3 3 5-6' : 'M-3-3l6 6m0-6l-6 6'}
        fill="none"
        stroke="white"
        strokeWidth="2.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
  )
}
function Workstation({ tone }: { tone: string }) {
  return (
    <>
      <path d="M38 58h20l2 12 9 4v3H27v-3l9-4z" fill="#8da9c1" />
      <path d="M38 58h20l1 8H37z" fill="#597995" />
      <path d="M27 74h42" stroke="#d3e6f8" strokeWidth="2" />
      <rect x="3" y="9" width="90" height="55" rx="5" fill="#4e6a87" />
      <rect x="3" y="7" width="90" height="55" rx="5" fill={black} />
      <rect x="7" y="11" width="82" height="44" rx="2" fill={tone} />
      <path d="M7 45l35-34h30L28 55H7z" fill={white} opacity=".13" />
      <rect x="19" y="16" width="58" height="34" rx="2" fill={white} />
      <path d="M19 18q0-2 2-2h54q2 0 2 2v5H19z" fill="#cfe5f7" />
      {[23, 27, 31].map((x) => (
        <circle key={x} cx={x} cy="19.5" r="1.1" fill={black} />
      ))}
      <Label x={34} y={44} size={21} color={black}>
        A
      </Label>
      <path d="M45 27v18" stroke={tone} strokeWidth="1.8" />
      <circle cx="48" cy="58.5" r="1.2" fill={mint} />
      <path d="M16 82h64l6 11H10z" fill="#6e89a4" />
      <path d="M16 80h64l6 11H10z" fill="#d6e7f3" />
      <path d="M18 83h61M16 86h65" stroke="#68819d" strokeDasharray="4 1.5" strokeWidth="2" />
      <path d="M36 89h24" stroke="#91a8bd" strokeWidth="2" />
    </>
  )
}
function Chip({ tone }: { tone: string }) {
  return (
    <>
      <path d="M3 44l45-25 45 25v12L48 81 3 56z" fill={dark} />
      <path d="M3 44l45-25 45 25-45 25z" fill={tone} />
      <path d="M48 69l45-25v12L48 81z" fill="#275172" />
      {[0, 1, 2, 3, 4, 5, 6].map((i) => (
        <g
          key={i}
          transform={`translate(0 ${3 * i})`}
          stroke="#f9c65e"
          strokeWidth="2.8"
          strokeLinecap="round"
        >
          <path d={`M${9 + 5.45 * i} 55l-5 3v3`} />
          <path d={`M${87 - 5.45 * i} 55l5 3v3`} />
        </g>
      ))}
      <path d="M11 36l37-20 37 20v10L48 66 11 46z" fill={black} />
      <path d="M11 36l37-20 37 20-37 21z" fill="#aed6e4" />
      <path d="M16 36l32-17 32 17-32 17z" fill="#e7f7ff" />
      <path d="M26 36l22-12 22 12-22 12z" fill={tone} />
      <g transform="matrix(.85 .46 -.85 .46 48 36)" fill="none" stroke={white} strokeWidth="1.5">
        <rect x="-10" y="-10" width="20" height="20" rx="3" />
        <path d="M-6 0h12M0-6V6" />
      </g>
    </>
  )
}
function Drive({ tone }: { tone: string }) {
  return (
    <>
      <path d="M4 49l50-32 38 17v15L42 81 4 64z" fill={dark} />
      <path d="M4 49l50-32 38 17L42 66z" fill="#426989" />
      <path d="M42 66l50-32v15L42 81z" fill="#254c6c" />
      <path d="M9 48l45-28 33 14-45 29z" fill={tone} />
      <path d="M14 46l40-25 29 13-40 26z" fill="#dcebf5" />
      <g transform="matrix(.83 -.52 .95 .43 49 41)">
        <rect x="-13" y="-11" width="26" height="22" rx="3" fill={black} />
        <path d="M-8-5h16M-8 0H4M-8 5H6" stroke={mint} strokeWidth="2" />
      </g>
      <path d="M11 58l22 10" stroke="#ffd16a" strokeWidth="4" strokeDasharray="2 1" />
      <path d="M75 52l10-6" stroke={mint} strokeWidth="2.5" strokeLinecap="round" />
    </>
  )
}
function Server({ tone }: { tone: string }) {
  return (
    <>
      {[2, 1, 0].map((i) => (
        <g key={i} transform={`translate(0 ${i * 20})`}>
          <path d="M9 24l24-16h54v20L64 44H9z" fill={dark} />
          <path d="M9 24l24-16h54L64 24z" fill="#9dc6df" />
          <path d="M9 24h55v19H9z" fill={black} />
          <path d="M64 24L87 8v19L64 43z" fill="#416580" />
          <path d="M16 33h18" stroke={tone} strokeWidth="4" strokeLinecap="round" />
          <path d="M16 38h9" stroke="#a0c2d8" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="49" cy="33" r="2" fill={mint} />
          <circle cx="56" cy="33" r="2" fill="#ffcf74" />
        </g>
      ))}
    </>
  )
}
function Router({ tone }: { tone: string }) {
  return (
    <>
      {[18, 78].map((x) => (
        <g key={x}>
          <path d={`M${x} 64V25`} stroke={black} strokeWidth="4" strokeLinecap="round" />
          <path d={`M${x} 64V48`} stroke={black} strokeWidth="6" />
        </g>
      ))}
      <Wifi x="29" y="7" width="38" height="38" color={tone} strokeWidth="2.6" />
      <path d="M4 59l19-15h52l17 15v17H4z" fill={black} />
      <path d="M4 59l19-15h52l17 15z" fill="#6087a7" />
      <path d="M4 60h88v3H4z" fill={tone} />
      {[14, 22, 30, 38].map((x) => (
        <circle key={x} cx={x} cy="69" r="1.9" fill={mint} />
      ))}
      <path d="M66 69h18" stroke="#7a9ebc" strokeWidth="5" strokeDasharray="2 2" />
    </>
  )
}
function Firewall() {
  return (
    <>
      {[0, 1, 2, 3].map((i) => (
        <g key={i} transform={`translate(5 ${23 + i * 15})`}>
          {(i % 2 ? [12, 28, 28, 12] : [28, 28, 26]).map((w, j, arr) => (
            <rect
              key={j}
              x={arr.slice(0, j).reduce((x, y) => x + y + 2, 0)}
              y="0"
              width={w}
              height="13.5"
              rx="2"
              fill={(j + i) % 3 === 0 ? '#ce5546' : '#f28a62'}
            />
          ))}
        </g>
      ))}
      <path
        d="M48 8c12 8 19 9 27 10v15q0 22-27 35Q21 55 21 33V18q15-2 27-10z"
        fill={black}
        stroke={white}
        strokeWidth="3"
      />
      <path d="M48 16v44q-20-11-20-27v-9z" fill="#337190" />
      <path
        d="M37 36l8 8 15-17"
        stroke={mint}
        strokeWidth="5"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </>
  )
}
function User({ tone }: { tone: string }) {
  return (
    <>
      <circle cx="48" cy="47" r="42" fill={tone} opacity=".12" />
      <path d="M13 76q4-23 35-23t35 23v7H13z" fill={tone} />
      <path d="M13 78q5-11 21-18L48 76l14-16q16 7 21 18v7H13z" fill={black} opacity=".3" />
      <path d="M39 43v16l9 8 9-8V43" fill="#c17a58" />
      <rect x="28" y="11" width="40" height="43" rx="19" fill="#f1b28c" />
      <path d="M28 36q-9-30 19-31t21 30q-5-3-8-16-10 9-25 8l-4 9" fill={black} />
      <path
        d="M40 33v2m16-2v2m-13 8q5 4 10 0"
        stroke={black}
        strokeWidth="2.5"
        strokeLinecap="round"
        fill="none"
      />
      <rect x="56" y="68" width="16" height="12" rx="2" fill={white} />
      <path d="M59 72h10m-10 4h6" stroke={tone} strokeWidth="2" />
    </>
  )
}
function FileArt({ tone }: { tone: string }) {
  return (
    <>
      <rect x="15" y="10" width="59" height="78" rx="6" fill={black} transform="rotate(-8 44 48)" />
      <path
        d="M26 5h36l16 16v61H26q-4 0-4-4V9q0-4 4-4Z"
        fill="#f3fbff"
        stroke="#7a9ab5"
        strokeWidth="1.5"
      />
      <path d="M62 5v16h16" fill="#97bed4" />
      <path d="M32 22h22" stroke={tone} strokeWidth="6" strokeLinecap="round" />
      <path
        d="M32 35h36M32 44h36M32 53h24"
        stroke="#7395ad"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <circle cx="71" cy="70" r="17" fill={tone} />
      <path
        d="M63 70l6 6 10-12"
        stroke={white}
        strokeWidth="3.7"
        strokeLinecap="round"
        fill="none"
      />
    </>
  )
}
function Picture({ id, tone }: { id: string; tone: string }) {
  if (id === 'pc') return <Workstation tone={tone} />
  if (id === 'cpu') return <Chip tone={tone} />
  if (id === 'ssd') return <Drive tone={tone} />
  if (id === 'server') return <Server tone={tone} />
  if (id === 'router') return <Router tone={tone} />
  if (id === 'wall') return <Firewall />
  if (id === 'user') return <User tone={tone} />
  if (id === 'file') return <FileArt tone={tone} />
  if (id === 'phone')
    return (
      <>
        <rect x="21" y="3" width="54" height="90" rx="9" fill={black} />
        <rect x="25" y="8" width="46" height="75" rx="6" fill={tone} />
        <path d="M40 10h16m-14 78h12" stroke={dark} strokeWidth="4" strokeLinecap="round" />
        <path d="M44 88h8" stroke={white} strokeWidth="1.5" />
        <ShieldCheck x="31" y="29" width="34" height="34" color={white} />
      </>
    )
  if (id === 'cloud')
    return (
      <>
        <path d="M22 76a20 20 0 0 1-1-40 28 28 0 0 1 54 4 18 18 0 0 1-1 36z" fill={black} />
        <path d="M22 71a20 20 0 0 1-1-40 28 28 0 0 1 54 4 18 18 0 0 1-1 36z" fill={tone} />
        <path
          d="M30 30q6-15 22-13"
          fill="none"
          stroke={white}
          strokeWidth="4"
          strokeLinecap="round"
          opacity=".55"
        />
        <path
          d="M36 57V36m-6 6 6-6 6 6m16-6v21m-6-6 6 6 6-6"
          stroke={white}
          strokeWidth="3.6"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </>
    )
  if (id === 'db')
    return (
      <>
        {[2, 1, 0].map((i) => (
          <g key={i} transform={`translate(0 ${i * 21})`}>
            <path d="M12 17v20a36 11 0 0 0 72 0V17" fill={black} />
            <ellipse cx="48" cy="17" rx="36" ry="11" fill={tone} />
            <path d="M16 34q9 5 22 5" stroke={mint} strokeWidth="3" strokeLinecap="round" />
            <circle cx="72" cy="35" r="2.5" fill="#ffc35a" />
          </g>
        ))}
      </>
    )
  const Icon = glyphs[id as keyof typeof glyphs]
  return (
    <g data-symbol={id}>
      <path d="M6 62l41-24 43 24v8L49 94 6 70z" fill={black} />
      <path d="M6 62l41-24 43 24-41 24z" fill={tone} />
      <path d="M18 62l29-16 31 16-29 17z" fill={white} opacity=".38" />
      <rect x="19" y="10" width="58" height="58" rx="14" fill={dark} />
      <rect
        x="22"
        y="6"
        width="56"
        height="56"
        rx="13"
        stroke={tone}
        strokeWidth="2.6"
        fill={black}
      />
      {Icon && <Icon x="31" y="15" width="38" height="38" strokeWidth="1.8" color={white} />}
      <circle cx="82" cy="14" r="3" fill={tone} />
    </g>
  )
}
function Art({
  x,
  y,
  id,
  size = 82,
  tone = teal,
}: {
  x: number
  y: number
  id: string
  size?: number
  tone?: string
}) {
  return (
    <g transform={`translate(${x - size / 2} ${y - size / 2}) scale(${size / 96})`}>
      <ellipse cx="49" cy="87" rx="42" ry="7" fill="#648ba9" opacity=".17" />
      <Picture id={id} tone={tone} />
    </g>
  )
}
function IllustrationRow({ items, compare }: { items: string[][]; compare: boolean }) {
  const half = items.length === 2
  return (
    <>
      {compare && <path d="M240 24V170" stroke={fade} strokeWidth="2" strokeDasharray="5 4" />}
      {items.map(([pic, name, desc], i) => {
        const x = half ? 120 + i * 240 : 80 + i * 160
        return (
          <g key={i}>
            {i > 0 && !compare && (
              <Arrow
                x={x - (half ? 172 : 110)}
                y={73}
                to={x - (half ? 68 : 50)}
                tone="var(--guide)"
              />
            )}
            <Art id={pic} x={x} y={69} size={half ? 103 : 90} tone={colors[i]} />
            <Label x={x} y={141} size={16}>
              {name}
            </Label>
            <Label x={x} y={162} size={14} color={sub} weight={470}>
              {desc}
            </Label>
          </g>
        )
      })}
    </>
  )
}
function Branch({ items, kind }: { items: string[][]; kind: string }) {
  const join = kind === 'join',
    policy = kind === 'policy'
  return (
    <>
      {[0, 1].map((i) => {
        const y = 54 + i * 100
        return (
          <g key={i}>
            <Arrow
              x={join ? 268 : 112}
              y={join ? y : 104}
              to={join ? 112 : 268}
              end={join ? 104 : y}
              tone={i === 0 ? teal : policy ? red : blue}
              dashed={Boolean(i && policy)}
            />
            <Art
              x={306}
              y={y}
              size={64}
              id={items[i + 1][0]}
              tone={i === 0 ? teal : policy ? red : blue}
            />
            <Label x={350} y={y - 2} size={15} align="start">
              {items[i + 1][1]}
            </Label>
            <Label x={350} y={y + 19} size={14} align="start" weight={470} color={sub}>
              {items[i + 1][2]}
            </Label>
            {policy && <Status x={233} y={i === 0 ? 66 : 142} good={i === 0} />}
          </g>
        )
      })}
      <Art id={items[0][0]} x={65} y={94} size={84} tone={blue} />
      <Label x={65} y={156}>
        {items[0][1]}
      </Label>
      <Label x={65} y={176} size={14} color={sub} weight={470}>
        {items[0][2]}
      </Label>
    </>
  )
}
function Exchange({ items }: { items: string[][] }) {
  const [left, right, ...rows] = items
  return (
    <>
      {[left, right].map(([pic, name], i) => {
        const x = i ? 414 : 66
        return (
          <g key={x}>
            <Art id={pic} x={x} y={41} size={56} tone={i ? blue : teal} />
            <Label x={x} y={89}>
              {name}
            </Label>
            <path
              d={`M${x} 98V${104 + rows.length * 43}`}
              stroke="var(--guide)"
              strokeDasharray="4 4"
              strokeWidth="1.7"
            />
          </g>
        )
      })}
      {rows.map(([direction, label], i) => {
        const f = direction === '>',
          y = 116 + i * 43
        return (
          <g key={i}>
            <Arrow x={f ? 66 : 414} y={y} to={f ? 414 : 66} end={y + 13} tone={f ? teal : blue} />
            <circle cx={f ? 66 : 414} cy={y} r="4" fill={f ? teal : blue} />
            <Label x={240} y={y - 6} size={15}>
              {label}
            </Label>
          </g>
        )
      })}
    </>
  )
}
function LayersView({ items }: { items: string[][] }) {
  return (
    <>
      {items.map(([name, desc], i) => {
        const y = 55 + 40 * i
        const tone = colors[i]
        return (
          <g key={i}>
            <path
              transform={`translate(33 ${y - 19})`}
              d="M0 13L57-15 145 8 87 36 0 13V23L87 46l58-28V8"
              fill={black}
              stroke={black}
              strokeLinejoin="round"
              strokeWidth="3"
            />
            <path transform={`translate(33 ${y - 19})`} d="M0 13L57-15 145 8 87 36z" fill={tone} />
            <path
              transform={`translate(33 ${y - 19})`}
              d="M28 10l32-14 54 14-28 14"
              stroke={white}
              strokeWidth="2"
              fill="none"
              opacity=".82"
            />
            <path d={`M170 ${y - 9}h44`} stroke={tone} strokeWidth="1.5" />
            <circle cx="214" cy={y - 9} r="3" fill={tone} />
            <Label x={226} y={y - 9} align="start">
              {name}
            </Label>
            <Label x={226} y={y + 9} align="start" size={13.5} color={sub} weight={470}>
              {desc}
            </Label>
          </g>
        )
      })}
    </>
  )
}
function Tree({ items }: { items: string[][] }) {
  return (
    <>
      <path d="M80 127V97H400V127M240 74V127" stroke="var(--guide)" strokeWidth="2" fill="none" />
      <rect x="136" y="15" width="208" height="60" rx="13" fill={black} />
      <Art id={items[0][0]} x={170} y={45} size={47} />
      <Label x={202} y={50} color={white} align="start">
        {items[0][1]}
      </Label>
      {items.slice(1).map(([pic, name], i) => (
        <g key={i}>
          <circle cx={80 + i * 160} cy="97" r="4" fill={colors[i]} />
          <Art id={pic} x={80 + i * 160} y={145} size={64} tone={colors[i]} />
          <Label x={80 + i * 160} y={199}>
            {name}
          </Label>
        </g>
      ))}
    </>
  )
}
function Timeline({ items }: { items: string[][] }) {
  return (
    <>
      {items.map(([time, label, desc], i) => {
        const y = 34 + 45 * i
        return (
          <g key={i}>
            <Label x={109} y={y + 6} align="end" size={15} color="var(--teal)">
              {time}
            </Label>
            {i < items.length - 1 && (
              <path d={`M137 ${y}v45`} stroke="var(--guide)" strokeWidth="2" />
            )}
            <circle cx="137" cy={y} r="8" fill={paper} stroke={colors[i]} strokeWidth="3" />
            <circle cx="137" cy={y} r="3" fill={colors[i]} />
            <Label x={164} y={y - 1} align="start">
              {label}
            </Label>
            <Label x={164} y={y + 17} size={13.8} weight={460} align="start" color={sub}>
              {desc}
            </Label>
          </g>
        )
      })}
    </>
  )
}
function Scope({ items }: { items: string[][] }) {
  return (
    <>
      <rect
        x="15"
        y="15"
        width="288"
        height="167"
        rx="18"
        fill={teal}
        fillOpacity=".075"
        stroke={teal}
        strokeWidth="1.8"
        strokeDasharray="6 4"
      />
      <Label x={159} y={46} color="var(--teal)">
        {items[0][0]}
      </Label>
      <Label x={389} y={46} color={sub}>
        {items[0][1]}
      </Label>
      {items.slice(1).map(([pic, name], i) => {
        const x = [89, 226, 389][i]
        return (
          <g key={i}>
            <Art x={x} y={98} id={pic} size={76} tone={colors[i]} />
            <Label x={x} y={161} size={14.6}>
              {name}
            </Label>
          </g>
        )
      })}
    </>
  )
}
function RecordCard({ items }: { items: string[][] }) {
  return (
    <>
      <rect x="19" y="16" width="212" height={44 + 42 * items.length} rx="12" fill={dark} />
      {[red, orange, teal].map((c, i) => (
        <circle key={i} cx={36 + 13 * i} cy="34" r="4" fill={c} />
      ))}
      {items.map(([label, detail], i) => {
        const y = 71 + i * 42
        return (
          <g key={i}>
            <rect x="29" y={y - 15} width="188" height="30" rx="5" fill="#243f5b" />
            <text
              x="40"
              y={y + 5}
              fill={[mint, '#b1d4ff', '#ffd883', '#d8caff'][i]}
              fontWeight="600"
              fontFamily="Consolas,monospace"
              fontSize="15.5"
            >
              {label}
            </text>
            <path d={`M211 ${y}H259`} stroke={colors[i]} strokeWidth="1.8" />
            <circle cx="211" cy={y} r="3.5" fill={colors[i]} />
            <Label x={270} y={y + 5} align="start" size={14.5}>
              {detail}
            </Label>
          </g>
        )
      })}
    </>
  )
}
function Matrix({ items }: { items: string[][] }) {
  return (
    <>
      {items[0].map((op, i) => (
        <Label key={i} x={193 + 109 * i} y={38} size={14.3}>
          {op}
        </Label>
      ))}
      {items.slice(1).map(([role, ...values], i) => (
        <g key={i}>
          <rect x="16" y={54 + 42 * i} width="448" height="38" rx="8" fill={paper} stroke={fade} />
          <Label x={31} y={78 + 42 * i} align="start" size={14}>
            {role}
          </Label>
          {values.map((v, j) => (
            <Status key={j} x={193 + 109 * j} y={73 + 42 * i} good={v === 'yes'} />
          ))}
        </g>
      ))}
    </>
  )
}
function Sequence({ items }: { items: string[][] }) {
  return (
    <>
      <path d="M78 55H402V153H78Z" fill="none" stroke={fade} strokeWidth="3" />
      <Arrow x={175} y={55} to={298} />
      <Arrow x={402} y={87} to={402} end={121} tone={blue} />
      <Arrow x={299} y={153} to={177} tone={orange} />
      <Arrow x={78} y={121} to={78} end={87} tone={violet} />
      {items.map(([pic, label], i) => {
        const x = [97, 383, 383, 97][i],
          y = i < 2 ? 55 : 153
        return (
          <g key={i}>
            <rect
              x={x - 75}
              y={y - 29}
              width="150"
              height="58"
              rx="12"
              fill={paper}
              stroke={fade}
            />
            <Art x={x - 49} y={y} size={44} id={pic} tone={colors[i]} />
            <Label x={x + 19} y={y + 5} size={14}>
              {label}
            </Label>
          </g>
        )
      })}
    </>
  )
}
function Machines() {
  return (
    <>
      {[0, 1].map((i) => (
        <g key={i} transform={`translate(${i * 222} 0)`}>
          <rect
            x="24"
            y="18"
            width="210"
            height="104"
            rx="13"
            fill={i ? blue : teal}
            fillOpacity=".10"
            stroke={i ? blue : teal}
            strokeWidth="1.6"
            strokeDasharray="5 3"
          />
          <Art id="pc" x={70} y={66} size={74} tone={i ? blue : teal} />
          <Label x={166} y={59} size={16}>
            {i ? 'VM 2' : 'VM 1'}
          </Label>
          <Label x={166} y={81} size={14} color={sub}>
            {i ? 'Linux guest' : 'Windows guest'}
          </Label>
          <path d="M129 122v22" stroke="var(--guide)" strokeWidth="2.5" />
        </g>
      ))}
      <rect x="24" y="137" width="432" height="34" rx="7" fill={black} />
      <Label x={240} y={159} color={mint}>
        Hypervisor
      </Label>
      <rect x="24" y="176" width="432" height="36" rx="7" fill="#375475" />
      <Label x={240} y={199} color={white}>
        One physical computer
      </Label>
    </>
  )
}
function Osi() {
  return (
    <>
      <Label x={119} y={28}>
        OSI
      </Label>
      <Label x={361} y={28}>
        TCP/IP
      </Label>
      {[
        'Application',
        'Presentation',
        'Session',
        'Transport',
        'Network',
        'Data link',
        'Physical',
      ].map((name, i) => {
        const color = i < 3 ? teal : i === 3 ? blue : i === 4 ? violet : orange
        return (
          <g key={name}>
            <rect
              x="20"
              y={41 + i * 29}
              width="194"
              height="26"
              rx="6"
              fill={color}
              fillOpacity=".14"
            />
            <Label x={40} y={59 + i * 29} size={14} color="var(--teal)">
              {7 - i}
            </Label>
            <Label x={66} y={59 + i * 29} align="start" size={14}>
              {name}
            </Label>
            <path
              d={`M214 ${54 + 29 * i}L266 ${[83, 83, 83, 141, 170, 214, 214][i]}`}
              stroke={color}
              strokeWidth="1.8"
            />
          </g>
        )
      })}
      {['Application', 'Transport', 'Internet', 'Link'].map((name, i) => (
        <g key={name}>
          <rect
            x="266"
            y={[41, 128, 157, 186][i]}
            width="194"
            height={[84, 26, 26, 55][i]}
            rx="6"
            fill={[teal, blue, violet, orange][i]}
            fillOpacity=".19"
          />
          <Label x={363} y={[88, 146, 175, 219][i]} size={14}>
            {name}
          </Label>
        </g>
      ))}
    </>
  )
}
function Units({ kind, items }: { kind: string; items: string[][] }) {
  const n = items.length,
    w = 436 / n
  return (
    <>
      {items.map(([top, value, meaning], i) => (
        <g key={i}>
          <Label x={22 + w * (i + 0.5)} y={47} size={15}>
            {top}
          </Label>
          <path d={`M${22 + w * (i + 0.5)} 58v18m0 46v17`} stroke={colors[i]} strokeWidth="2" />
          <rect x={24 + w * i} y="74" width={w - 4} height="50" rx="7" fill={black} />
          <rect x={24 + w * i} y="116" width={w - 4} height="6" rx="2" fill={colors[i]} />
          <Label x={22 + w * (i + 0.5)} y={101} size={15.4} color={white}>
            {value}
          </Label>
          <Label x={22 + w * (i + 0.5)} y={157} size={14} color={sub}>
            {meaning}
          </Label>
        </g>
      ))}
      {kind === 'subnet' && (
        <path
          d="M242 17h105v159H242z"
          stroke="var(--teal)"
          strokeWidth="2"
          fill={teal}
          fillOpacity=".09"
        />
      )}
    </>
  )
}
function Bits() {
  const bits = [128, 64, 32, 16, 8, 4, 2, 1]
  return (
    <>
      <Label x={240} y={33} size={17}>
        One IPv4 octet
      </Label>
      {bits.map((w, i) => (
        <g key={w}>
          <Label x={51 + i * 54} y={67} color={sub} size={15}>
            {w}
          </Label>
          <rect
            x={28 + i * 54}
            y="80"
            width="46"
            height="48"
            rx="7"
            fill={141 & w ? '#00766f' : paper}
            stroke={141 & w ? teal : fade}
          />
          <Label x={51 + i * 54} y={111} size={20} color={141 & w ? white : sub}>
            {141 & w ? 1 : 0}
          </Label>
        </g>
      ))}
      <Label x={240} y={166} size={18} color="var(--teal)">
        128 + 8 + 4 + 1 = 141
      </Label>
    </>
  )
}
function Lan({ zones }: { zones: boolean }) {
  return (
    <>
      {zones &&
        [0, 1].map((i) => (
          <rect
            key={i}
            x="14"
            y={12 + i * 101}
            width="179"
            height="90"
            rx="12"
            fill={colors[i]}
            fillOpacity=".08"
            stroke={colors[i]}
            strokeDasharray="5 4"
          />
        ))}
      <path
        d="M71 56H203L231 103 203 157H71M281 103H382"
        fill="none"
        stroke="var(--guide)"
        strokeWidth="2.4"
        strokeDasharray={zones ? undefined : '5 4'}
      />
      {[0, 1].map((i) => (
        <g key={i}>
          <Art x={58} y={i ? 156 : 55} id={i ? 'phone' : 'pc'} size={66} tone={colors[i]} />
          <rect x="104" y={i ? 143 : 42} width="77" height="26" rx="7" fill={paper} stroke={fade} />
          <Label x={142} y={i ? 161 : 60} size={14}>
            {zones ? (i ? 'Guest' : 'Staff') : i ? 'Phone' : 'PC'}
          </Label>
        </g>
      ))}
      <Art x={257} y={98} id={zones ? 'server' : 'router'} size={79} />
      <Label x={257} y={163}>
        {zones ? 'Switch' : 'Router'}
      </Label>
      <Art x={404} y={100} id={zones ? 'router' : 'cloud'} size={80} tone={blue} />
      <Label x={404} y={163}>
        {zones ? 'Trunk link' : 'Internet'}
      </Label>
    </>
  )
}
function Tunnel({ items }: { items: string[][] }) {
  return (
    <>
      <rect
        x="92"
        y="62"
        width="296"
        height="60"
        rx="30"
        fill={teal}
        stroke={teal}
        fillOpacity=".13"
        strokeWidth="2"
      />
      <path d="M105 92H375" stroke="var(--guide)" strokeDasharray="5 6" strokeWidth="2" />
      <Label x={240} y={42} color="var(--teal)" size={16}>
        {items[0][0]}
      </Label>
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <rect x={146 + i * 51} y="78" width="35" height="28" rx="4" fill={black} />
          <LockKeyhole
            x={154 + i * 51}
            y={82}
            width="19"
            height="19"
            color={mint}
            strokeWidth="2.5"
          />
        </g>
      ))}
      {items.slice(1).map(([pic, name], i) => (
        <g key={i}>
          <Art x={61 + i * 358} y={90} id={pic} size={85} tone={colors[i]} />
          <Label x={61 + i * 358} y={159}>
            {name}
          </Label>
        </g>
      ))}
    </>
  )
}
function Signal({ items }: { items: string[][] }) {
  const [label, measure, limit, values] = items
  const max = Math.max(...values.map(Number), Number(limit[0])) * 1.15
  const h = (n: string) => (Number(n) * 126) / max
  return (
    <>
      <Label x={37} y={32} size={15} align="start">
        {label[0]}
      </Label>
      <Label x={448} y={32} size={14} color={sub} align="end">
        {label[1] || measure[0]}
      </Label>
      <path d="M32 172H448" stroke="var(--guide)" strokeWidth="1.6" />
      {values.map((v, i) => (
        <g key={i}>
          <rect
            x={40 + 52 * i}
            y={172 - h(v)}
            width="35"
            height={h(v)}
            rx="4"
            fill={Number(v) >= Number(limit[0]) ? red : teal}
          />
          <Label x={57 + 52 * i} y={195} size={14} color={sub}>
            {i + 1}
          </Label>
          <Label x={57 + 52 * i} y={165 - h(v)} size={13.5}>
            {v}
          </Label>
        </g>
      ))}
      <path d={`M30 ${172 - h(limit[0])}H450`} stroke={red} strokeWidth="2" strokeDasharray="6 4" />
    </>
  )
}
function Detection() {
  return (
    <>
      {Array.from({ length: 100 }, (_, i) => (
        <rect
          key={i}
          x={25 + 17 * (i % 10)}
          y={19 + 17 * Math.floor(i / 10)}
          width="13"
          height="13"
          rx="3"
          fill={i < 8 ? teal : i < 10 ? orange : i < 18 ? red : '#96adc1'}
          opacity={i < 18 ? 1 : 0.42}
        />
      ))}
      {['8 correct alerts', '2 false alarms', '8 missed events', '82 correctly quiet'].map(
        (text, i) => (
          <g key={i}>
            <rect
              x="234"
              y={36 + 39 * i}
              width="15"
              height="15"
              rx="3"
              fill={[teal, orange, red, '#96adc1'][i]}
            />
            <Label x={264} y={49 + 39 * i} size={15} align="start">
              {text}
            </Label>
          </g>
        ),
      )}
    </>
  )
}
function RadioCells() {
  return (
    <>
      {[143, 336].map((x, i) => (
        <g key={x}>
          {[107, 78, 52].map((r) => (
            <ellipse
              key={r}
              cx={x}
              cy={99}
              rx={r + 9}
              ry={r * 0.74}
              fill={i ? blue : teal}
              fillOpacity=".07"
              stroke={i ? blue : teal}
              strokeWidth="1.15"
              strokeDasharray={i ? '5 4' : undefined}
            />
          ))}
          <Art id="router" x={x} y={94} size={71} tone={i ? blue : teal} />
          <Label x={x} y={205} size={15}>
            {i ? 'Access point B' : 'Access point A'}
          </Label>
        </g>
      ))}
      <Art id="phone" x={240} y={101} size={58} />
      <path d="M183 92h34" stroke="var(--teal)" strokeWidth="2.6" strokeLinecap="round" />
    </>
  )
}
function WebPage() {
  return (
    <>
      <rect
        x="26"
        y="22"
        width="212"
        height="157"
        rx="10"
        fill={white}
        stroke="#85a8c8"
        strokeWidth="2"
      />
      <path d="M26 45V32q0-10 10-10h192q10 0 10 10v13" fill={black} />
      {[red, orange, mint].map((c, i) => (
        <circle key={i} cx={39 + i * 11} cy="34" r="3" fill={c} />
      ))}
      <rect x="42" y="60" width="180" height="29" rx="3" fill="#d8edf4" />
      <Label x={55} y={80} color={black} align="start">
        My library
      </Label>
      <rect x="42" y="101" width="180" height="8" rx="4" fill="#b6cee1" />
      <rect x="42" y="116" width="107" height="8" rx="4" fill="#b6cee1" />
      <rect x="42" y="136" width="96" height="29" rx="5" fill="#00766f" />
      <Label x={90} y={155} size={13} color={white}>
        Read book
      </Label>
      <path d="M123 148l6 21 4-8 7-1z" fill={black} stroke={white} strokeWidth="1.3" />
      {['HTML', 'CSS', 'JavaScript'].map((name, i) => {
        const y = [66, 107, 155][i]
        return (
          <g key={name}>
            <path d={`M${[210, 210, 144][i]} ${y}H282`} stroke={colors[i]} strokeWidth="2" />
            <circle cx={[210, 210, 144][i]} cy={y} r="4" fill={colors[i]} />
            <Label x={296} y={y - 2} align="start">
              {name}
            </Label>
            <Label x={296} y={y + 15} size={13.6} weight={460} align="start" color={sub}>
              {['Adds the heading', 'Styles the page', 'Handles the click'][i]}
            </Label>
          </g>
        )
      })}
    </>
  )
}
function Sensors() {
  return (
    <>
      <path d="M239 39v42" stroke={teal} strokeWidth="2.5" strokeDasharray="4 4" />
      <Art id="scan" x={239} y={38} size={51} />
      <Label x={277} y={42} align="start">
        IDS sees a copy
      </Label>
      {[88, 178].map((y, i) => (
        <g key={y}>
          <Art x={60} y={y} size={60} id="pc" />
          <Art x={420} y={y} size={60} id="server" tone={blue} />
          <Arrow x={102} to={i ? 203 : 381} y={y} tone="var(--guide)" />
          {i === 0 ? (
            <circle cx="239" cy={y} r="5" fill={teal} />
          ) : (
            <>
              <Art id="wall" x={239} y={y} size={61} />
              <Arrow x={278} to={381} y={y} tone="var(--guide)" dashed />
              <Label x={239} y={225}>
                IPS can stop delivery
              </Label>
            </>
          )}
        </g>
      ))}
    </>
  )
}
function drawing({ kind, items }: Plate): [number, ReactNode] {
  switch (kind) {
    case 'webpage':
      return [202, <WebPage />]
    case 'cells':
      return [229, <RadioCells />]
    case 'sensors':
      return [245, <Sensors />]
    case 'path':
    case 'pair':
      return [187, <IllustrationRow items={items} compare={kind === 'pair'} />]
    case 'fork':
    case 'policy':
    case 'join':
      return [207, <Branch kind={kind} items={items} />]
    case 'sequence':
      return [114 + 43 * (items.length - 2), <Exchange items={items} />]
    case 'layers':
      return [47 + 40 * items.length, <LayersView items={items} />]
    case 'tree':
      return [220, <Tree items={items} />]
    case 'time':
      return [31 + 45 * items.length, <Timeline items={items} />]
    case 'scope':
      return [198, <Scope items={items} />]
    case 'record':
      return [78 + 42 * items.length, <RecordCard items={items} />]
    case 'matrix':
      return [70 + 42 * (items.length - 1), <Matrix items={items} />]
    case 'cycle':
      return [208, <Sequence items={items} />]
    case 'virtual':
      return [230, <Machines />]
    case 'osi':
      return [259, <Osi />]
    case 'fields':
    case 'subnet':
      return [187, <Units kind={kind} items={items} />]
    case 'bits':
      return [192, <Bits />]
    case 'lan':
    case 'vlan':
      return [214, <Lan zones={kind === 'vlan'} />]
    case 'tunnel':
      return [185, <Tunnel items={items} />]
    case 'signal':
      return [212, <Signal items={items} />]
    case 'detections':
      return [207, <Detection />]
    default:
      throw new Error('Unknown diagram ' + kind)
  }
}
export function Figure({ day, open }: { day: number; open?: (n: number) => void }) {
  const plate = plates[day]
  const [zoom, setZoom] = useState(() => !open && window.matchMedia('(max-width: 580px)').matches)
  if (!plate) return null
  const [height, image] = drawing(plate)
  const label = titleFor(day)
  const id = (open ? 'figure-' : 'enlarged-') + day
  const svg = (
    <svg
      className="drawing"
      role="img"
      aria-label={label}
      aria-describedby={id}
      viewBox={`0 0 480 ${height}`}
    >
      {image}
    </svg>
  )
  return (
    <figure className="plate" data-style={plate.kind}>
      {open ? (
        <button
          type="button"
          className="enlarge"
          aria-label={'Enlarge diagram for ' + label}
          aria-describedby={id}
          aria-haspopup="dialog"
          onClick={() => open(day)}
        >
          {svg}
          <span>
            <ZoomIn size={17} />
          </span>
        </button>
      ) : (
        <>
          <div
            className="pictureScroll"
            role="region"
            tabIndex={0}
            aria-label="Diagram"
            data-zoom={zoom}
          >
            {svg}
          </div>
          <button type="button" className="fitImage" onClick={() => setZoom(!zoom)}>
            {zoom ? (
              <>
                <ZoomOut size={18} />
                Fit diagram
              </>
            ) : (
              <>
                <ZoomIn size={18} />
                Zoom in
              </>
            )}
          </button>
        </>
      )}
      <figcaption id={id}>{plate.caption}</figcaption>
    </figure>
  )
}
