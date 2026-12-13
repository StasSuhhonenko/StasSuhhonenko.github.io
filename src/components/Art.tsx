const STARS = [
  [64, 140, 1.6],
  [182, 62, 1],
  [248, 388, 1.2],
  [332, 118, 2],
  [405, 560, 1],
  [502, 52, 1.3],
  [596, 470, 1.6],
  [668, 120, 1],
  [742, 308, 1.2],
  [811, 88, 2],
  [866, 612, 1],
  [934, 196, 1.2],
  [1046, 54, 1.5],
  [1392, 118, 1.8],
  [1348, 520, 1.1],
  [108, 632, 1.4],
  [38, 420, 1],
  [704, 660, 1.3],
  [1210, 42, 1],
  [456, 238, 0.9],
] as const

const stop = (color: string, opacity?: number | string) => ({
  stopColor: `var(${color})`,
  ...(opacity !== undefined && { stopOpacity: opacity }),
})

export function Sky() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 900"
      preserveAspectRatio="xMidYMin slice"
      className="max-desk:right-[-90px] max-desk:left-auto max-desk:h-[625px] max-desk:w-[1000px] pointer-events-none absolute top-0 left-0 h-[900px] w-full max-[952px]:opacity-35 max-sm:top-10 max-sm:right-[-55px] max-sm:h-[450px] max-sm:w-[720px] print:hidden"
    >
      <defs>
        <radialGradient id="sf-planet" cx="0.32" cy="0.28" r="0.85">
          <stop offset="0" style={stop('--sky-planet-0')} />
          <stop offset="0.38" style={stop('--sky-planet-1')} />
          <stop offset="0.72" style={stop('--sky-planet-2')} />
          <stop offset="1" style={stop('--sky-planet-3')} />
        </radialGradient>
        <radialGradient id="sf-halo" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0.7" style={stop('--sky-halo', 0.45)} />
          <stop offset="1" style={stop('--sky-halo', 0)} />
        </radialGradient>
        <linearGradient id="sf-ring" x1="0" x2="1">
          <stop offset="0" style={stop('--sky-ring-a', 0)} />
          <stop offset="0.45" style={stop('--sky-ring-a', 0.9)} />
          <stop offset="1" style={stop('--sky-ring-b', 0.2)} />
        </linearGradient>
      </defs>
      <g style={{ fill: 'var(--sky-star)', fillOpacity: 'var(--sky-star-opacity)' }}>
        {STARS.map(([cx, cy, r]) => (
          <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r={r} />
        ))}
      </g>
      <circle cx="1150" cy="330" r="360" fill="url(#sf-halo)" />
      <circle cx="1150" cy="330" r="272" fill="url(#sf-planet)" />
      <ellipse
        cx="1150"
        cy="340"
        rx="460"
        ry="92"
        fill="none"
        stroke="url(#sf-ring)"
        strokeWidth="3"
        transform="rotate(-17 1150 340)"
      />
      <ellipse
        cx="1150"
        cy="340"
        rx="418"
        ry="78"
        fill="none"
        stroke="url(#sf-ring)"
        strokeWidth="12"
        strokeOpacity="0.22"
        transform="rotate(-17 1150 340)"
      />
      <circle cx="838" cy="152" r="26" fillOpacity="0.75" style={{ fill: 'var(--sky-moon)' }} />
      <g
        fill="none"
        style={{ stroke: 'var(--sky-grid)', strokeOpacity: 'var(--sky-grid-opacity)' }}
      >
        <path d="M-80 760 Q 720 520 1520 760" />
        <path d="M-80 810 Q 720 580 1520 810" />
        <path d="M-80 862 Q 720 650 1520 862" />
        <path d="M720 640 L 220 900 M720 640 L 520 900 M720 640 L 920 900 M720 640 L 1220 900" />
      </g>
    </svg>
  )
}

const TOWERS = [
  'M0 420 V330 H44 V292 Q70 262 96 292 V420 Z',
  'M118 420 V268 L136 208 L154 268 V420 Z',
  'M172 420 V344 Q232 276 292 344 V420 Z',
  'M316 420 V238 Q336 150 356 238 V420 Z',
  'M372 420 V316 H430 V420 Z',
  'M452 420 L470 178 L474 112 L478 178 L496 420 Z',
  'M524 420 V300 L586 272 V420 Z',
  'M604 420 V352 Q668 300 732 352 V420 Z',
  'M758 420 V256 Q790 210 822 256 V420 Z',
  'M848 420 V324 H900 V290 H928 V420 Z',
  'M994 420 L1010 190 H1022 L1038 420 Z',
  'M1066 420 V282 Q1118 222 1170 282 V420 Z',
  'M1190 420 V214 L1216 160 V420 Z',
  'M1230 420 V160 L1256 214 V420 Z',
  'M1282 420 V336 Q1330 296 1378 336 V420 Z',
  'M1396 420 V268 H1440 V420 Z',
]

const WINDOWS = [
  [132, 290, 8],
  [132, 312, 8],
  [330, 262, 12],
  [330, 288, 12],
  [470, 240, 8],
  [470, 286, 8],
  [776, 278, 28],
  [776, 300, 28],
  [1011, 250, 10],
  [1098, 300, 40],
  [1196, 250, 12],
  [1238, 250, 12],
] as const

export function Skyline() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 420"
      preserveAspectRatio="xMidYMax slice"
      className="absolute inset-0 size-full"
    >
      <defs>
        <linearGradient id="sf-dusk" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" style={stop('--skyline-dusk', 0)} />
          <stop offset="1" style={stop('--skyline-dusk', 'var(--skyline-dusk-opacity)')} />
        </linearGradient>
        <linearGradient id="sf-tower" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" style={stop('--skyline-tower-top')} />
          <stop offset="1" style={stop('--skyline-tower-bottom')} />
        </linearGradient>
      </defs>
      <rect x="0" y="90" width="1440" height="330" fill="url(#sf-dusk)" />
      <circle
        cx="720"
        cy="470"
        r="230"
        style={{ fill: 'var(--skyline-sun)', fillOpacity: 'var(--skyline-sun-opacity)' }}
      />
      <g fill="none" strokeOpacity="0.4" strokeWidth="2" style={{ stroke: 'var(--skyline-line)' }}>
        <path d="M180 420 C 380 190 640 190 840 420" />
        <path d="M620 420 C 860 240 1100 240 1340 420" />
        <path d="M1016 0 L 1016 420" strokeOpacity="0.25" />
      </g>
      <g fill="url(#sf-tower)" strokeOpacity="0.3" style={{ stroke: 'var(--skyline-line)' }}>
        {TOWERS.map((d) => (
          <path key={d} d={d} />
        ))}
      </g>
      <g style={{ fill: 'var(--skyline-window)' }}>
        {WINDOWS.map(([x, y, width]) => (
          <rect key={`${x}-${y}`} x={x} y={y} width={width} height="3" />
        ))}
      </g>
      <g style={{ fill: 'var(--skyline-ship)' }}>
        <path d="M262 150 l46 9 -46 9 10 -9 Z" />
        <path d="M884 192 l32 6 -32 6 7 -6 Z" fillOpacity="0.7" />
      </g>
    </svg>
  )
}

const GLOWS = [
  { size: 720, side: { left: -220 }, top: '22%', rgb: '58,196,255', alpha: 0.34 },
  { size: 780, side: { right: -240 }, top: '38%', rgb: '165,120,255', alpha: 0.34 },
  { size: 700, side: { left: -160 }, top: '61%', rgb: '255,170,90', alpha: 0.24 },
]

export function Glows() {
  return GLOWS.map(({ size, side, top, rgb, alpha }) => (
    <div
      key={top}
      aria-hidden="true"
      className="pointer-events-none absolute rounded-full print:hidden"
      style={{
        ...side,
        top,
        width: size,
        height: size,
        background: `radial-gradient(circle, rgba(${rgb},${alpha}), rgba(${rgb},0) 68%)`,
      }}
    />
  ))
}
