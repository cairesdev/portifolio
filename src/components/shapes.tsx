import type { CSSProperties, ReactNode } from "react";

/** Movimento de cada forma: deslocamento (px), giro (graus) e duração (s). */
function drift(x: number, y: number, r: number, time: number, delay = 0): CSSProperties {
  return {
    "--drift-x": `${x}px`,
    "--drift-y": `${y}px`,
    "--drift-r": `${r}deg`,
    "--drift-time": `${time}s`,
    "--drift-delay": `${-delay}s`,
  } as CSSProperties;
}

function Shape({ style, children }: { style: CSSProperties; children: ReactNode }) {
  return (
    <g className="drift" style={style}>
      {children}
    </g>
  );
}

function Glow({ id, cx, cy, r, opacity }: { id: string; cx: number; cy: number; r: number; opacity: number }) {
  return (
    <>
      <radialGradient id={id} cx={cx} cy={cy} r={r} gradientUnits="userSpaceOnUse">
        <stop stopColor="#FA691C" stopOpacity={opacity} />
        <stop offset="1" stopColor="#FA691C" stopOpacity="0" />
      </radialGradient>
      <circle cx={cx} cy={cy} r={r} fill={`url(#${id})`} />
    </>
  );
}

const frame = "pointer-events-none absolute inset-0 h-full w-full";

/** Fundo da abertura no celular (mesma geometria do Figma, 390 x 480). */
export function HeroShapesMobile() {
  return (
    <svg aria-hidden className={`${frame} md:hidden`} viewBox="0 0 390 480" preserveAspectRatio="xMidYMid slice" fill="none">
      <Shape style={drift(18, -14, 0, 22)}>
        <Glow id="hero-m-glow-a" cx={58} cy={304} r={136} opacity={0.16} />
      </Shape>
      <Shape style={drift(-16, 14, 0, 26, 4)}>
        <Glow id="hero-m-glow-b" cx={350} cy={-12} r={108} opacity={0.12} />
      </Shape>
      <Shape style={drift(6, 10, 18, 19)}>
        <circle opacity="0.05" cx="22" cy="28" r="66.5" strokeWidth="19.8" stroke="#F9FBFF" />
      </Shape>
      <Shape style={drift(-8, 6, 0, 24, 6)}>
        <circle opacity="0.1" cx="341" cy="126" r="98.5" stroke="#F9FBFF" />
      </Shape>
      <Shape style={drift(6, -8, 0, 17, 2)}>
        <circle opacity="0.35" cx="341" cy="126" r="62.25" strokeWidth="1.5" stroke="#FA681D" />
      </Shape>
      <Shape style={drift(-10, 14, 24, 15)}>
        <rect opacity="0.9" x="305" y="32" width="41" height="41" rx="10" transform="rotate(-18 305 32)" fill="#FA681D" />
      </Shape>
      <Shape style={drift(10, -8, -30, 18, 5)}>
        <rect opacity="0.5" x="43" y="68" width="28" height="28" rx="7" transform="rotate(14 43 68)" strokeWidth="1.5" stroke="#FA681D" />
      </Shape>
      <Shape style={drift(8, 12, 45, 13, 3)}>
        <rect opacity="0.16" x="70" y="48" width="13" height="13" rx="3" transform="rotate(-40 70 48)" fill="#F9FBFF" />
      </Shape>
      <Shape style={drift(-14, -12, 22, 21, 7)}>
        <rect opacity="0.12" x="323" y="422" width="68" height="68" rx="16" transform="rotate(22 323 422)" strokeWidth="1.5" stroke="#F9FBFF" />
      </Shape>
      <Shape style={drift(-8, -14, -36, 14, 1)}>
        <rect opacity="0.1" x="296" y="240" width="18" height="18" rx="4" transform="rotate(-32 296 240)" fill="#F9FBFF" />
      </Shape>
    </svg>
  );
}

/** Fundo da abertura (mesma geometria do Figma, 1440 x 812). */
export function HeroShapes() {
  return (
    <svg aria-hidden className={`${frame} hidden md:block`} viewBox="0 0 1440 812" preserveAspectRatio="xMidYMid slice" fill="none">
      <Shape style={drift(40, -30, 0, 22)}>
        <Glow id="hero-glow-a" cx={216} cy={788} r={504} opacity={0.16} />
      </Shape>
      <Shape style={drift(-36, 28, 0, 26, 4)}>
        <Glow id="hero-glow-b" cx={1289} cy={193} r={396} opacity={0.12} />
      </Shape>
      <Shape style={drift(14, 20, 20, 19)}>
        <circle opacity="0.05" cx="50" cy="60" r="148" strokeWidth="44" stroke="#F9FBFF" />
      </Shape>
      <Shape style={drift(-18, 14, 0, 24, 6)}>
        <circle opacity="0.1" cx="1330" cy="280" r="219.5" stroke="#F9FBFF" />
      </Shape>
      <Shape style={drift(12, -16, 0, 17, 2)}>
        <circle opacity="0.35" cx="1330" cy="280" r="139.25" strokeWidth="1.5" stroke="#FA681D" />
      </Shape>
      <Shape style={drift(-22, 30, 24, 15)}>
        <rect opacity="0.9" x="1250" y="70" width="92" height="92" rx="22" transform="rotate(-18 1250 70)" fill="#FA681D" />
      </Shape>
      <Shape style={drift(26, -18, -30, 18, 5)}>
        <rect opacity="0.5" x="88" y="157" width="62" height="62" rx="15" transform="rotate(14 119 188)" strokeWidth="1.5" stroke="#FA681D" />
      </Shape>
      <Shape style={drift(18, 26, 45, 13, 3)}>
        <rect opacity="0.16" x="259.2" y="81.2" width="28" height="28" rx="6.7" transform="rotate(-40 259.2 81.2)" fill="#F9FBFF" />
      </Shape>
      <Shape style={drift(-30, -24, 22, 21, 7)}>
        <rect opacity="0.12" x="1268" y="716" width="130" height="130" rx="30" transform="rotate(22 1333 781)" strokeWidth="1.5" stroke="#F9FBFF" />
      </Shape>
      <Shape style={drift(-16, -28, -36, 14, 1)}>
        <rect opacity="0.1" x="1094.4" y="406" width="40" height="40" rx="9.6" transform="rotate(-32 1094.4 406)" fill="#F9FBFF" />
      </Shape>
    </svg>
  );
}

/** Fundo das chamadas finais e dos cabeçalhos (1440 x 520). */
export function SectionShapes({ id = "section" }: { id?: string }) {
  return (
    <svg aria-hidden className={frame} viewBox="0 0 1440 520" preserveAspectRatio="xMaxYMid slice" fill="none">
      <Shape style={drift(-34, 22, 0, 24)}>
        <Glow id={`${id}-glow`} cx={1188} cy={240} r={396} opacity={0.14} />
      </Shape>
      <Shape style={drift(-14, 18, 0, 20, 3)}>
        <circle opacity="0.35" cx="1360" cy="50" r="119.25" strokeWidth="1.5" stroke="#FA681D" />
      </Shape>
      <Shape style={drift(18, -14, 16, 23)}>
        <circle opacity="0.06" cx="30" cy="480" r="95" strokeWidth="30" stroke="#F9FBFF" />
      </Shape>
      <Shape style={drift(22, 20, 50, 16, 2)}>
        <rect opacity="0.16" x="728" y="23" width="36" height="36" rx="8" transform="rotate(-22 746 41)" strokeWidth="1.5" stroke="#F9FBFF" />
      </Shape>
      <Shape style={drift(-20, -26, -28, 14, 5)}>
        <rect opacity="0.8" x="1320" y="440" width="52" height="52" rx="12.5" transform="rotate(18 1320 440)" fill="#FA681D" />
      </Shape>
    </svg>
  );
}
