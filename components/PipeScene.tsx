import { useId, type ReactNode } from "react";

export type Kind = "clear" | "blocked" | "displaced" | "roots" | "deposits" | "fracture";

function rng(seed: number) {
  let s = seed;
  return () => {
    s |= 0;
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const CX = 600, CY = 330;
const ringAt = (i: number) => {
  const e = 1 - Math.pow(0.8, i);
  return { rx: 700 - e * 660, ry: 420 - e * 395 };
};
const onRing = (i: number, a: number, k = 1) => {
  const r = ringAt(i);
  return [CX + Math.cos(a) * r.rx * k, CY + Math.sin(a) * r.ry * k] as const;
};

/** Monochrome CCTV view down a drain. Pure SVG, deterministic. Children render as an overlay. */
export default function PipeScene({ kind, detail = true, children }: { kind: Kind; detail?: boolean; children?: ReactNode }) {
  const id = useId().replace(/:/g, "");
  const dirty = kind !== "clear";
  const rings = Array.from({ length: 16 }, (_, i) => ({ i, ...ringAt(i) }));
  const rand = rng(kind.length * 977 + 13);

  const mid = kind === "blocked" ? "#3d3a31" : dirty ? "#7a766b" : "#a8a497";
  const core = kind === "blocked" ? "#15140f" : dirty ? "#cbc7b9" : "#f6f3ea";
  const edge = kind === "blocked" ? "#0f0e0a" : "#25241f";

  const body = (() => {
    switch (kind) {
      case "displaced": {
        const r5 = ringAt(5);
        return (
          <g>
            <ellipse cx={CX} cy={CY} rx={r5.rx} ry={r5.ry} fill="#0b0a07" />
            <g transform="translate(46 26)">
              <ellipse cx={CX} cy={CY} rx={r5.rx} ry={r5.ry} fill={`url(#${id}w)`} />
              {rings.filter((r) => r.i >= 5).map((r) => (
                <ellipse key={r.i} cx={CX} cy={CY} rx={r.rx} ry={r.ry} fill="none" stroke="#1d1c17" strokeOpacity=".5" strokeWidth={r.i % 5 === 0 ? 5 : 1.6} />
              ))}
            </g>
            <path d={`M${CX - r5.rx + 6} ${CY - 20} C ${CX - 200} ${CY - r5.ry - 8}, ${CX + 100} ${CY - r5.ry - 10}, ${CX + r5.rx - 20} ${CY - 60}`} fill="none" stroke="#e9e5d8" strokeOpacity=".55" strokeWidth="3" />
          </g>
        );
      }
      case "roots": {
        const hairs = Array.from({ length: 70 }, () => {
          const a = -Math.PI * (0.05 + rand() * 0.75);
          const [sx, sy] = onRing(5, a, 1);
          const len = 60 + rand() * 180;
          const ex = sx + (rand() - 0.65) * 120 - 20;
          const ey = sy + len * (0.5 + rand() * 0.6);
          const cx2 = sx + (rand() - 0.5) * 90;
          return { sx, sy, ex, ey, cx2, w: 1 + rand() * 3.4, o: 0.55 + rand() * 0.45 };
        });
        return (
          <g strokeLinecap="round" fill="none">
            {hairs.map((h, i) => (
              <g key={i}>
                <path d={`M${h.sx + 3} ${h.sy + 3} Q ${h.cx2 + 3} ${(h.sy + h.ey) / 2} ${h.ex + 3} ${h.ey + 3}`} stroke="#1d1c17" strokeOpacity=".5" strokeWidth={h.w + 1} />
                <path d={`M${h.sx} ${h.sy} Q ${h.cx2} ${(h.sy + h.ey) / 2} ${h.ex} ${h.ey}`} stroke="#ece8da" strokeOpacity={h.o} strokeWidth={h.w} />
              </g>
            ))}
            {[0, 1, 2].map((k) => {
              const [sx, sy] = onRing(5, -1.1 - k * 0.3);
              return <path key={k} d={`M${sx} ${sy} C ${sx - 30} ${sy + 80}, ${sx + 20} ${sy + 140}, ${sx - 40} ${sy + 220}`} stroke="#d8d3c2" strokeWidth={9 - k * 2} />;
            })}
          </g>
        );
      }
      case "deposits": {
        const blobs = Array.from({ length: detail ? 220 : 90 }, () => {
          const a = Math.PI * (0.05 + rand() * 0.9) + (rand() < 0.35 ? Math.PI : 0);
          const ring = 1 + Math.floor(rand() * 8);
          const [x, y] = onRing(ring, a, 0.93 + rand() * 0.05);
          const s = 1 - Math.pow(0.8, ring);
          return { x, y, r: (14 - s * 9) * (0.4 + rand() * 0.9), t: rand() };
        });
        return (
          <g>
            <ellipse cx={CX} cy={CY + 40} rx="470" ry="270" fill="none" stroke="#a8a291" strokeOpacity=".5" strokeWidth="60" strokeDasharray="14 11" />
            {blobs.map((b, i) => (
              <g key={i}>
                <ellipse cx={b.x + 2} cy={b.y + 3} rx={b.r} ry={b.r * 0.8} fill="#1b1a15" fillOpacity=".5" />
                <ellipse cx={b.x} cy={b.y} rx={b.r} ry={b.r * 0.8} fill={b.t > 0.5 ? "#d4cfbe" : "#9b9685"} />
              </g>
            ))}
          </g>
        );
      }
      case "fracture": {
        const r5 = ringAt(5);
        const steps = 36;
        const pts = Array.from({ length: steps + 1 }, (_, k) => {
          const a = (k / steps) * Math.PI * 2;
          const j = 1 + (rand() - 0.5) * 0.09;
          return `${CX + Math.cos(a) * r5.rx * j} ${CY + Math.sin(a) * r5.ry * j}`;
        });
        const d = `M${pts.join(" L")}`;
        return (
          <g>
            <path d={d} fill="none" stroke="#050503" strokeWidth="14" strokeLinejoin="round" />
            <path d={d} fill="none" stroke="#e6e2d4" strokeOpacity=".45" strokeWidth="2" strokeLinejoin="round" transform="translate(-3 -3)" />
            <path d={`M${CX - 60} ${CY - r5.ry - 8} q 30 -16 60 0 t 70 6 l -14 34 q -50 8 -100 -2 z`} fill="#3a362b" stroke="#050503" strokeWidth="3" />
            {Array.from({ length: 9 }, (_, k) => (
              <circle key={k} cx={CX - 40 + k * 14} cy={CY - r5.ry + 10 + (k % 3) * 6} r={3 + (k % 3)} fill="#6a6554" />
            ))}
            <path d={`M${CX + 30} ${CY - r5.ry + 20} l 6 60 l -12 30`} fill="none" stroke="#050503" strokeWidth="5" strokeLinecap="round" />
          </g>
        );
      }
      case "blocked":
        return (
          <g>
            <path d="M-20 560C160 470 360 520 600 480S1000 450 1220 540V700H-20Z" fill="#0f0e0a" />
            <path d="M360 330C360 220 470 180 600 190C740 180 850 240 840 340C850 440 740 480 600 470C470 480 350 440 360 330Z" fill="#17160f" />
            <path d="M400 335C405 250 490 215 600 222C720 215 800 265 795 340C800 420 710 445 600 438C490 445 395 415 400 335Z" fill="#6b675a" />
            {[[500, 300, 46], [610, 270, 58], [700, 340, 50], [560, 390, 54], [660, 410, 38], [450, 370, 34], [760, 290, 30]].map(([x, y, r], i) => (
              <g key={i}>
                <circle cx={x} cy={y} r={r} fill="#cfcabb" opacity={0.9 - i * 0.04} />
                <circle cx={x - r * 0.25} cy={y - r * 0.3} r={r * 0.45} fill="#f3f0e4" opacity=".6" />
                <circle cx={x + r * 0.2} cy={y + r * 0.35} r={r * 0.6} fill="#8d887a" opacity=".5" />
              </g>
            ))}
            <rect x="520" y="440" width="70" height="18" rx="6" fill="#e2ddcf" transform="rotate(-18 555 449)" />
            <rect x="650" y="215" width="54" height="14" rx="5" fill="#cbc7b9" transform="rotate(24 677 222)" />
          </g>
        );
      default:
        return (
          <g>
            <path d="M-20 585C200 545 420 560 600 548S1000 540 1220 575V700H-20Z" fill="#8f8c80" opacity=".5" />
            <path d="M-20 585C200 545 420 560 600 548S1000 540 1220 575" fill="none" stroke="#fbf9f1" strokeOpacity=".8" strokeWidth="2.5" />
            <ellipse cx={CX} cy={CY - 6} rx="95" ry="64" fill="#fff" opacity=".95" filter={`url(#${id}b)`} />
          </g>
        );
    }
  })();

  return (
    <div className="scan absolute inset-0 overflow-hidden bg-crt">
      <svg viewBox="0 0 1200 675" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden="true">
        <defs>
          <radialGradient id={`${id}w`} cx="50%" cy="49%" r="62%">
            <stop offset="0" stopColor={core} />
            <stop offset=".3" stopColor={mid} />
            <stop offset="1" stopColor={edge} />
          </radialGradient>
          <radialGradient id={`${id}v`} cx="50%" cy="50%" r="72%">
            <stop offset=".45" stopColor="#000" stopOpacity="0" />
            <stop offset="1" stopColor="#000" stopOpacity=".88" />
          </radialGradient>
          <filter id={`${id}b`}><feGaussianBlur stdDeviation="2.5" /></filter>
        </defs>
        <rect width="1200" height="675" fill={`url(#${id}w)`} />
        {rings.map((r) => (
          <ellipse key={r.i} cx={CX} cy={CY} rx={r.rx} ry={r.ry} fill="none" stroke={kind === "blocked" ? "#050504" : "#1d1c17"} strokeOpacity=".5" strokeWidth={r.i % 5 === 0 ? 5 : 1.6} />
        ))}
        {body}
        <rect width="1200" height="675" fill={`url(#${id}v)`} />
      </svg>
      {children}
    </div>
  );
}
