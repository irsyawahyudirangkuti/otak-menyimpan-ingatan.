import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig, Easing } from "remotion";

const C = {
  bg: "#080D19",
  panel: "#111B2C",
  cyan: "#63E6E2",
  blue: "#679BFF",
  violet: "#A78BFA",
  white: "#F4F7FF",
  muted: "#9BAAC1",
  pink: "#F28DBB",
};

const scenes = [
  { kicker: "NEUROSCIENCE", title: "BAGAIMANA OTAK\nMENYIMPAN INGATAN?", sub: "Perjalanan informasi dari pengalaman menjadi memori.", tag: "01 / 06" },
  { kicker: "TAHAP 01", title: "SEMUA DIMULAI\nDARI INDRA", sub: "Suara, gambar, sentuhan, dan pengalaman ditangkap oleh sistem indra.", tag: "02 / 06" },
  { kicker: "TAHAP 02", title: "INFORMASI\nDIKODEKAN", sub: "Otak mengolah informasi dan menghubungkannya dengan hal yang sudah kita ketahui.", tag: "03 / 06" },
  { kicker: "TAHAP 03", title: "HIPOKAMPUS\nMEMBANTU MEMORI", sub: "Hipokampus berperan penting dalam membentuk ingatan baru.", tag: "04 / 06" },
  { kicker: "TAHAP 04", title: "KONEKSI SARAF\nMENGUAT", sub: "Saat belajar dan mengulang, pola hubungan antarneuron dapat berubah dan menguat.", tag: "05 / 06" },
  { kicker: "KESIMPULAN", title: "INGATAN TERBENTUK\nDAN DAPAT DIPANGGIL", sub: "Tidur, perhatian, dan latihan mengingat membantu proses memori.", tag: "06 / 06" },
];

const clamp = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };

const Orb: React.FC<{ x: number; y: number; r: number; color: string; delay?: number }> = ({ x, y, r, color, delay = 0 }) => {
  const f = useCurrentFrame();
  const pulse = 0.78 + Math.sin((f + delay) / 17) * 0.16;
  return <g>
    <circle cx={x} cy={y} r={r * 2.2} fill={color} opacity={0.09 * pulse} />
    <circle cx={x} cy={y} r={r * pulse} fill={color} />
    <circle cx={x - r * .25} cy={y - r * .25} r={r * .25} fill="#FFFFFF" opacity=".7" />
  </g>;
};

const BrainGraphic: React.FC<{ mode: number }> = ({ mode }) => {
  const f = useCurrentFrame();
  const drift = Math.sin(f / 28) * 12;
  const nodes = Array.from({ length: 13 }, (_, i) => ({
    x: 540 + Math.cos(i * 2.4) * (170 + (i % 3) * 32),
    y: 510 + Math.sin(i * 2.4) * (150 + (i % 4) * 22),
  }));
  return <svg viewBox="0 0 1080 1000" width="100%" height="100%">
    <defs>
      <radialGradient id="brainFill"><stop offset="0%" stopColor="#A78BFA" stopOpacity=".9"/><stop offset="100%" stopColor="#4E6FD0" stopOpacity=".25"/></radialGradient>
      <filter id="glow"><feGaussianBlur stdDeviation="18" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
    </defs>
    {nodes.map((n, i) => <line key={i} x1={540 + drift} y1="510" x2={n.x + drift} y2={n.y} stroke={i % 2 ? C.cyan : C.violet} strokeWidth="3" opacity=".34" />)}
    <path d="M536 330 C430 210 270 295 280 430 C190 500 258 675 370 680 C420 790 530 740 540 675 C550 740 660 790 710 680 C822 675 890 500 800 430 C810 295 650 210 544 330Z" fill="url(#brainFill)" stroke="#B7B7FF" strokeWidth="7" filter="url(#glow)" transform={`translate(${drift},0)`} />
    <path d="M540 335 C490 390 505 450 535 490 C490 540 500 620 540 675 M545 340 C600 390 575 450 550 490 C600 540 580 620 545 675" fill="none" stroke="#D7D8FF" strokeWidth="9" opacity=".7" />
    {nodes.map((n, i) => <Orb key={i} x={n.x + drift} y={n.y} r={9 + (i % 3) * 3} color={i % 3 === 0 ? C.cyan : i % 3 === 1 ? C.violet : C.pink} delay={i * 5} />)}
    {mode >= 3 && <g filter="url(#glow)"><ellipse cx="540" cy="625" rx="72" ry="38" fill={C.cyan} opacity=".8"/><text x="540" y="635" fill="#07111D" fontSize="25" fontWeight="900" textAnchor="middle">HIPOKAMPUS</text></g>}
  </svg>;
};

const SceneVisual: React.FC<{ index: number }> = ({ index }) => {
  const f = useCurrentFrame();
  if (index === 0 || index === 3 || index === 4 || index === 5) return <BrainGraphic mode={index} />;
  if (index === 1) return <svg viewBox="0 0 1080 900" width="100%" height="100%">
    {["M220 300 Q540 80 860 300", "M220 450 Q540 230 860 450", "M220 600 Q540 380 860 600"].map((d, i) => <path key={i} d={d} fill="none" stroke={i === 1 ? C.cyan : C.violet} strokeWidth="8" strokeDasharray="18 22" opacity=".65" />)}
    {[["PENGLIHATAN",300,250],["PENDENGARAN",540,430],["SENTUHAN",780,610]].map(([t,x,y],i)=><g key={i}><circle cx={Number(x)} cy={Number(y)} r={88 + Math.sin(f/12+i)*8} fill={C.blue} opacity=".12"/><circle cx={Number(x)} cy={Number(y)} r="55" fill={i===1?C.cyan:C.violet} opacity=".85"/><text x={x} y={Number(y)+130} fill={C.white} fontSize="28" textAnchor="middle" fontWeight="700">{t}</text></g>)}
  </svg>;
  return <svg viewBox="0 0 1080 900" width="100%" height="100%">
    {Array.from({length: 24}, (_,i) => {
      const x = 170 + (i%6)*148, y = 220 + Math.floor(i/6)*145;
      const p = (f*3 + i*37)%220;
      return <g key={i}><circle cx={x} cy={y} r="34" fill={i%2?C.violet:C.cyan} opacity=".16"/><circle cx={x} cy={y} r="13" fill={i%2?C.violet:C.cyan}/><path d={`M${x-45} ${y+42} Q${x} ${y+65} ${x+45} ${y+42}`} fill="none" stroke={C.blue} strokeWidth="3" opacity=".6"/><circle cx={x} cy={y-p*.25} r="5" fill={C.white} opacity=".7"/></g>;
    })}
  </svg>;
};

export const BrainMemory: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sceneIndex = Math.min(5, Math.floor(frame / 300));
  const local = frame - sceneIndex * 300;
  const scene = scenes[sceneIndex];
  const enter = interpolate(local, [0, 22], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const exit = interpolate(local, [270, 300], [1, 0], clamp);
  const opacity = Math.min(enter, exit);
  const scale = interpolate(local, [0, 300], [0.94, 1.04], clamp);
  const progress = frame / 1800;
  return <AbsoluteFill style={{ background: C.bg, color: C.white, fontFamily: "Arial, Helvetica, sans-serif", overflow: "hidden" }}>
    <AbsoluteFill style={{ opacity: .35, backgroundImage: "radial-gradient(#40516f 1px, transparent 1px)", backgroundSize: "42px 42px" }} />
    <div style={{ position: "absolute", top: 76, left: 76, right: 76, display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 24, letterSpacing: 5, color: C.muted }}>
      <span>NEURO / EXPLAINER</span><span>{scene.tag}</span>
    </div>
    <div style={{ position: "absolute", top: 190, left: 72, right: 72, height: 6, background: "#1B2940", borderRadius: 10 }}>
      <div style={{ width: `${progress*100}%`, height: "100%", background: `linear-gradient(90deg,${C.cyan},${C.violet})`, borderRadius: 10 }} />
    </div>
    <div style={{ position: "absolute", top: 280, left: 60, right: 60, height: 880, transform: `scale(${scale})`, opacity }}>
      <SceneVisual index={sceneIndex} />
    </div>
    <div style={{ position: "absolute", bottom: 180, left: 82, right: 82, opacity, transform: `translateY(${(1-enter)*35}px)` }}>
      <div style={{ fontSize: 25, color: C.cyan, letterSpacing: 7, fontWeight: 800, marginBottom: 28 }}>{scene.kicker}</div>
      <div style={{ fontSize: 68, lineHeight: 1.08, fontWeight: 900, letterSpacing: -2, whiteSpace: "pre-line" }}>{scene.title}</div>
      <div style={{ marginTop: 32, fontSize: 30, lineHeight: 1.45, color: C.muted, maxWidth: 880 }}>{scene.sub}</div>
    </div>
    <div style={{ position: "absolute", bottom: 72, left: 82, right: 82, display: "flex", justifyContent: "space-between", color: "#61728D", fontSize: 20, letterSpacing: 3 }}>
      <span>MEMORY • THE HUMAN BRAIN</span><span>{Math.floor(frame/fps)}s</span>
    </div>
  </AbsoluteFill>;
};