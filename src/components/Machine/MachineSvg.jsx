// Labelled cutaway of the machine. HowItWorks animates the classed parts.
export const MAT = { x: 207, w: 6, h: 230, startY: 60 - 230, endY: 420 };

const LAMPS = [[170, 250], [250, 250], [170, 310], [250, 310]];

function Brush({ cx, cy }) {
  const lines = Array.from({ length: 12 }, (_, i) => {
    const a = (i / 12) * Math.PI * 2;
    return <line key={i} x1={cx + Math.cos(a) * 8} y1={cy + Math.sin(a) * 8} x2={cx + Math.cos(a) * 21} y2={cy + Math.sin(a) * 21} />;
  });
  return (
    <g className="m-brush" data-cx={cx} data-cy={cy}>
      <circle cx={cx} cy={cy} r="22" className="m-brush-body" />
      <g className="m-bristles">{lines}</g>
      <circle cx={cx} cy={cy} r="6" className="m-axle" />
    </g>
  );
}

function Roller({ cx, cy }) {
  return (
    <g className="m-roller" data-cx={cx} data-cy={cy}>
      <circle cx={cx} cy={cy} r="11" className="m-roller-body" />
      <line x1={cx - 9} y1={cy} x2={cx + 9} y2={cy} className="m-roller-mark" />
    </g>
  );
}

function Label({ x, y, tx, ty, anchor = 'end', children }) {
  return (
    <g className="m-label">
      <line x1={tx + (anchor === 'end' ? 6 : -6)} y1={ty - 4} x2={x} y2={y} />
      <circle cx={x} cy={y} r="2" />
      <text x={tx} y={ty} textAnchor={anchor}>{children}</text>
    </g>
  );
}

export default function MachineSvg() {
  return (
    <svg className="machine-svg" viewBox="-60 -120 520 640" role="img" aria-labelledby="machine-title">
      <title id="machine-title">Doorsnede van de machine: de mat gaat bovenaan erin, langs de borstels en de UV-C-kamer, en komt opgerold in de bak onderaan.</title>
      <defs>
        <clipPath id="mat-clip"><rect x="-60" y="-200" width="520" height="620" /></clipPath>
        <filter id="glow" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="8" /></filter>
      </defs>

      <ellipse cx="230" cy="482" rx="170" ry="10" className="m-shadow" />

      <rect x="110" y="70" width="200" height="400" rx="16" className="m-cabinet" />
      <rect x="122" y="82" width="176" height="376" rx="8" className="m-inside" />
      <rect x="186" y="64" width="48" height="10" rx="3" className="m-slot" />

      <rect x="140" y="220" width="140" height="120" rx="6" className="m-chamber" />
      <rect x="140" y="220" width="140" height="120" rx="6" className="m-uv-fill" />
      <line x1="140" y1="214" x2="280" y2="214" className="m-wall" />
      <line x1="140" y1="346" x2="280" y2="346" className="m-wall" />
      <g className="m-uv-glow" filter="url(#glow)">
        {LAMPS.map(([x, y]) => <circle key={`g${x}${y}`} cx={x} cy={y} r="16" />)}
      </g>
      {LAMPS.map(([x, y]) => <circle key={`l${x}${y}`} cx={x} cy={y} r="7" className="m-lamp" />)}
      {LAMPS.map(([x, y]) => <circle key={`o${x}${y}`} cx={x} cy={y} r="7" className="m-lamp-on" />)}

      <path d="M204 420 Q204 448 240 448 L312 448" className="m-guide" />

      <g clipPath="url(#mat-clip)">
        <rect className="m-mat" x={MAT.x} y={MAT.startY} width={MAT.w} height={MAT.h} rx="2" />
      </g>

      <Roller cx={196} cy={100} />
      <Roller cx={224} cy={100} />
      <Brush cx={186} cy={170} />
      <Brush cx={234} cy={170} />
      <Roller cx={196} cy={390} />
      <Roller cx={224} cy={390} />

      <rect x="310" y="128" width="10" height="46" rx="3" className="m-screen" />
      <rect x="310" y="128" width="10" height="46" rx="3" className="m-screen-on" />
      <rect x="310" y="190" width="14" height="44" rx="3" className="m-terminal" />
      <rect x="310" y="190" width="14" height="44" rx="3" className="m-terminal-on" />
      <g className="m-pay">
        <path d="M338 200 q10 12 0 24" />
        <path d="M348 194 q16 18 0 36" />
        <path d="M358 188 q22 24 0 48" />
      </g>

      <path d="M312 430 A40 40 0 0 0 392 430" className="m-tray" />
      <g className="m-roll">
        <circle cx="352" cy="440" r="22" className="m-roll-body" />
        <path d="M352 440 m-4 0 a4 4 0 1 1 8 0 a8 8 0 1 1 -16 0 a12 12 0 1 1 24 0 a16 16 0 1 1 -32 0" className="m-roll-spiral" />
      </g>

      <Label x={186} y={100} tx={70} ty={104}>rollen</Label>
      <Label x={166} y={170} tx={70} ty={174}>borstels</Label>
      <Label x={142} y={280} tx={70} ty={284}>UV-C-kamer</Label>
      <Label x={186} y={390} tx={70} ty={394}>rollen</Label>
      <Label x={324} y={212} tx={380} ty={150} anchor="start">betalen</Label>
      <Label x={360} y={466} tx={400} ty={500} anchor="start">bak</Label>
    </svg>
  );
}
