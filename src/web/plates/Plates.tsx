/**
 * The lesson plates: each lesson's object photographed as evidence. One grammar for all eight:
 * a 3px ink keyline, flat palette fills, a faint photo grid, a scale ruler bottom left, and one
 * numbered evidence marker on the detail that matters. Fills come from CSS classes (plates.css),
 * so the plates follow the color scheme and forced colors without inline styles.
 */
import type { ReactNode } from 'react';
import type { Plate } from '../../course/types.ts';
import './plates.css';

const W = 320;
const H = 220;

function Grid() {
  const lines: ReactNode[] = [];
  for (let x = 20; x < W; x += 20) lines.push(<line key={`x${x}`} x1={x} y1={0} x2={x} y2={H} />);
  for (let y = 20; y < H; y += 20) lines.push(<line key={`y${y}`} x1={0} y1={y} x2={W} y2={y} />);
  return <g className="pl-grid">{lines}</g>;
}

/** The black-and-white photo scale every evidence photograph carries. */
function Ruler() {
  return (
    <g className="pl-ruler" transform="translate(16 206)">
      {Array.from({ length: 8 }, (_, i) => (
        <rect key={i} x={i * 12} y={0} width={12} height={8} className={i % 2 ? 'pl-paper' : 'pl-inkfill'} />
      ))}
      <rect x={0} y={0} width={96} height={8} className="pl-outline" />
    </g>
  );
}

/** A numbered evidence-marker tent standing at (x, y): its base sits on y. */
function Marker({ x, y, n }: { x: number; y: number; n: number }) {
  return (
    <g className="pl-marker" transform={`translate(${x} ${y})`}>
      <path d="M-15 0 L-10 -26 L10 -26 L15 0 Z" className="pl-markerfill" />
      <text x={0} y={-8} textAnchor="middle" className="pl-markertext">{n}</text>
    </g>
  );
}

function Frame({ label, children }: { label: string; children: ReactNode }) {
  return (
    <svg className="plate" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={label} focusable="false">
      <rect width={W} height={H} className="pl-ground" />
      <Grid />
      <g className="pl-ink">{children}</g>
      <Ruler />
    </svg>
  );
}

const PLATES: Record<Plate, { label: string; draw: () => ReactNode }> = {
  hook: {
    label: 'A fishing hook caught through the lanyard of a staff ID badge.',
    draw: () => (
      <>
        <path d="M196 0 V58" className="pl-line" />
        <path d="M196 58 V92 a18 18 0 1 1 -36 0 v-8 l-8 10" className="pl-line pl-thick" />
        <path d="M118 40 L160 96 L202 40" className="pl-line" />
        <rect x={116} y={96} width={88} height={108} rx={8} className="pl-paper" />
        <rect x={130} y={110} width={30} height={34} className="pl-kraft" />
        <path d="M168 116 h22 M168 128 h18 M130 158 h60 M130 170 h44 M130 182 h52" className="pl-line pl-thin" />
        <rect x={150} y={92} width={20} height={10} rx={2} className="pl-inkfill" />
        <Marker x={236} y={112} n={1} />
      </>
    ),
  },
  envelope: {
    label: 'An envelope with a fishing hook through its open flap.',
    draw: () => (
      <>
        <rect x={62} y={76} width={196} height={124} rx={4} className="pl-paper" />
        <path d="M62 80 L160 146 L258 80" className="pl-line" />
        <path d="M62 196 L132 136 M258 196 L188 136" className="pl-line pl-thin" />
        <rect x={214} y={90} width={30} height={36} className="pl-tape" />
        <path d="M160 0 V96 a14 14 0 1 1 -28 0 v-6 l-7 8" className="pl-line pl-thick" />
        <Marker x={98} y={70} n={1} />
      </>
    ),
  },
  link: {
    label: 'A chain whose middle link is a fake, with a tag reading example.com.',
    draw: () => (
      <>
        <rect x={30} y={88} width={92} height={44} rx={22} className="pl-hollow pl-line pl-thick" />
        <rect x={112} y={88} width={92} height={44} rx={22} className="pl-hollow pl-tapeline pl-thick pl-dashed" />
        <rect x={194} y={88} width={92} height={44} rx={22} className="pl-hollow pl-line pl-thick" />
        <path d="M158 132 L170 152" className="pl-line" />
        <rect x={150} y={152} width={92} height={30} rx={4} className="pl-paper" />
        <circle cx={160} cy={167} r={4} className="pl-hollow pl-line pl-thin" />
        <text x={172} y={172} className="pl-label">example.com</text>
        <Marker x={158} y={80} n={1} />
      </>
    ),
  },
  phone: {
    label: 'A phone showing a text asking for gift cards, with a gift card beside it.',
    draw: () => (
      <>
        <rect x={196} y={118} width={84} height={54} rx={6} className="pl-kraft" />
        <path d="M206 134 h40 M206 146 h26" className="pl-line pl-thin" />
        <text x={262} y={162} textAnchor="end" className="pl-label">$100</text>
        <rect x={102} y={22} width={104} height={182} rx={16} className="pl-paper" />
        <rect x={112} y={40} width={84} height={146} rx={4} className="pl-hollow pl-line pl-thin" />
        <rect x={120} y={52} width={62} height={28} rx={10} className="pl-sunk" />
        <rect x={120} y={88} width={70} height={40} rx={10} className="pl-sunk" />
        <path d="M128 100 h48 M128 112 h36" className="pl-line pl-thin" />
        <circle cx={154} cy={196} r={4} className="pl-inkfill" />
        <Marker x={72} y={112} n={1} />
      </>
    ),
  },
  passphrase: {
    label: 'A key on a ring with four word tags: river, lamp, orbit, fern.',
    draw: () => (
      <>
        <circle cx={70} cy={110} r={30} className="pl-hollow pl-line pl-thick" />
        <circle cx={70} cy={110} r={10} className="pl-hollow pl-line" />
        <path d="M100 110 H198 M170 110 v18 M184 110 v12" className="pl-line pl-thick" />
        {['river', 'lamp', 'orbit', 'fern'].map((word, i) => (
          <g key={word} transform={`translate(${206 + (i % 2) * 52} ${62 + Math.floor(i / 2) * 62})`}>
            <path d={`M${-10 - (i % 2) * 52 + 2} ${48 - Math.floor(i / 2) * 62} L0 14`} className="pl-line pl-thin" />
            <rect x={0} y={0} width={48} height={28} rx={4} className={i === 0 ? 'pl-markerfill' : 'pl-paper'} />
            <text x={24} y={18} textAnchor="middle" className="pl-label">{word}</text>
          </g>
        ))}
        <Marker x={290} y={60} n={1} />
      </>
    ),
  },
  prompt: {
    label: 'A phone showing a sign-in prompt, with the Deny button pressed.',
    draw: () => (
      <>
        <rect x={108} y={18} width={104} height={186} rx={16} className="pl-paper" />
        <rect x={118} y={58} width={84} height={96} rx={8} className="pl-hollow pl-line" />
        <path d="M134 76 h52 M140 90 h40" className="pl-line pl-thin" />
        <rect x={126} y={116} width={32} height={24} rx={4} className="pl-tape" />
        <text x={142} y={132} textAnchor="middle" className="pl-label pl-onTape">Deny</text>
        <rect x={164} y={116} width={30} height={24} rx={4} className="pl-hollow pl-line pl-thin" />
        <path d="M160 168 a10 10 0 1 0 0.1 0" className="pl-line pl-thin" />
        <Marker x={74} y={132} n={1} />
      </>
    ),
  },
  laptop: {
    label: 'An open laptop with a padlock on its screen, under a public Wi-Fi signal.',
    draw: () => (
      <>
        <path d="M118 44 a60 60 0 0 1 84 0 M130 58 a42 42 0 0 1 60 0 M142 72 a24 24 0 0 1 36 0" className="pl-line" />
        <circle cx={160} cy={84} r={4} className="pl-inkfill" />
        <rect x={86} y={96} width={148} height={88} rx={6} className="pl-paper" />
        <path d="M60 190 H260 L246 204 H74 Z" className="pl-kraft" />
        <rect x={142} y={132} width={36} height={30} rx={4} className="pl-markerfill" />
        <path d="M148 132 v-8 a12 12 0 0 1 24 0 v8" className="pl-line" />
        <circle cx={160} cy={146} r={3} className="pl-inkfill" />
        <Marker x={270} y={120} n={1} />
      </>
    ),
  },
  flag: {
    label: 'A red report flag planted beside a numbered evidence marker.',
    draw: () => (
      <>
        <path d="M40 196 H284" className="pl-line" />
        <path d="M130 196 V36" className="pl-line pl-thick" />
        <path d="M130 40 H226 L206 70 L226 100 H130 Z" className="pl-tape" />
        <text x={176} y={76} textAnchor="middle" className="pl-label pl-onTape">REPORT</text>
        <Marker x={216} y={196} n={1} />
      </>
    ),
  },
};

export function LessonPlate({ plate }: { plate: Plate }) {
  const { label, draw } = PLATES[plate];
  return <Frame label={label}>{draw()}</Frame>;
}
