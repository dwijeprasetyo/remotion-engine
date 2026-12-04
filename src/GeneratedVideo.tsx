import React from 'react';
import {
AbsoluteFill,
Sequence,
useCurrentFrame,
interpolate,
spring,
useVideoConfig,
} from 'remotion';
​// Komponen karakter kucing Milo berbasis SVG agar render di server GitHub selalu stabil
const MiloCharacter: React.FC<{
hasWings?: boolean;
wingFlap?: number;
tailAngle?: number;
expression?: 'curious' | 'determined' | 'surprised' | 'happy';
hasBirdOnNose?: boolean;
scale?: number;
}> = ({
hasWings = false,
wingFlap = 0,
tailAngle = 0,
expression = 'curious',
hasBirdOnNose = false,
scale = 1,
}) => {
return (
<div
style={{
position: 'relative',
width: 320,
height: 320,
transform: scale(${scale}),
display: 'flex',
justifyContent: 'center',
alignItems: 'center',
}}
>
{/* Sayap kardus */}
{hasWings && (
<>
<div
style={{
position: 'absolute',
left: -55,
top: 115,
width: 120,
height: 65,
backgroundColor: '#D2A679',
border: '4px dashed #7C4A21',
borderRadius: '18px 4px 18px 36px',
transform: rotate(${-20 + wingFlap}deg),
transformOrigin: 'right center',
boxShadow: '0 8px 16px rgba(0,0,0,0.2)',
}}
/>
<div
style={{
position: 'absolute',
right: -55,
top: 115,
width: 120,
height: 65,
backgroundColor: '#D2A679',
border: '4px dashed #7C4A21',
borderRadius: '4px 18px 36px 18px',
transform: rotate(${20 - wingFlap}deg),
transformOrigin: 'left center',
boxShadow: '0 8px 16px rgba(0,0,0,0.2)',
}}
/>
</>
)}
​{/* Ekor Milo */}
<div
style={{
position: 'absolute',
right: 25,
bottom: 45,
width: 95,
height: 26,
backgroundColor: '#F97316',
borderRadius: 20,
border: '4px solid #C2410C',
transform: rotate(${-25 + tailAngle}deg),
transformOrigin: 'left center',
}}
/>
​{/* Badan & Kepala Milo */}
<svg width="260" height="280" viewBox="0 0 260 280" style={{ overflow: 'visible' }}>
<ellipse cx="130" cy="205" rx="68" ry="62" fill="#FB923C" stroke="#C2410C" strokeWidth="5" />
<ellipse cx="130" cy="212" rx="40" ry="42" fill="#FFEDD5" />
​{hasWings && (
<path
d="M 75 180 Q 130 210 185 180"
fill="none"
stroke="#78350F"
strokeWidth="8"
strokeLinecap="round"
/>
)}
​{/* Telinga */}
<polygon points="62,88 78,24 115,66" fill="#FB923C" stroke="#C2410C" strokeWidth="5" strokeLinejoin="round" />
<polygon points="72,80 82,38 106,66" fill="#FDBA74" />
<polygon points="198,88 182,24 145,66" fill="#FB923C" stroke="#C2410C" strokeWidth="5" strokeLinejoin="round" />
<polygon points="188,80 178,38 154,66" fill="#FDBA74" />
​{/* Kepala */}
<circle cx="130" cy="112" r="68" fill="#FB923C" stroke="#C2410C" strokeWidth="5" />
​{/* Belang Dahi */}
<rect x="125" y="48" width="10" height="22" rx="5" fill="#C2410C" />
<rect x="108" y="53" width="8" height="16" rx="4" fill="#C2410C" />
<rect x="144" y="53" width="8" height="16" rx="4" fill="#C2410C" />
​{/* Ekspresi Mata */}
{expression === 'surprised' ? (
<>
<circle cx="104" cy="106" r="15" fill="#FFFFFF" stroke="#1E293B" strokeWidth="3" />
<circle cx="104" cy="106" r="6" fill="#0F172A" />
<circle cx="156" cy="106" r="15" fill="#FFFFFF" stroke="#1E293B" strokeWidth="3" />
<circle cx="156" cy="106" r="6" fill="#0F172A" />
</>
) : expression === 'happy' ? (
<>
<path d="M 90 108 Q 104 92 118 108" fill="none" stroke="#1E293B" strokeWidth="5" strokeLinecap="round" />
<path d="M 142 108 Q 156 92 170 108" fill="none" stroke="#1E293B" strokeWidth="5" strokeLinecap="round" />
</>
) : (
<>
<circle cx="104" cy="106" r="12" fill="#1E293B" />
<circle cx="100" cy="102" r="4" fill="#FFFFFF" />
<circle cx="156" cy="106" r="12" fill="#1E293B" />
<circle cx="152" cy="102" r="4" fill="#FFFFFF" />
{expression === 'determined' && (
<>
<line x1="88" y1="88" x2="118" y2="96" stroke="#7C2D12" strokeWidth="5" strokeLinecap="round" />
<line x1="172" y1="88" x2="142" y2="96" stroke="#7C2D12" strokeWidth="5" strokeLinecap="round" />
</>
)}
</>
)}
​{/* Hidung, Mulut & Kumis */}
<polygon points="123,124 137,124 130,133" fill="#F43F5E" />
{expression === 'surprised' ? (
<circle cx="130" cy="146" r="9" fill="#9F1239" />
) : (
<path d="M 116 138 Q 130 148 144 138" fill="none" stroke="#7C2D12" strokeWidth="4" strokeLinecap="round" />
)}
​<line x1="46" y1="118" x2="84" y2="123" stroke="#7C2D12" strokeWidth="3" strokeLinecap="round" />
<line x1="46" y1="132" x2="84" y2="132" stroke="#7C2D12" strokeWidth="3" strokeLinecap="round" />
<line x1="176" y1="123" x2="214" y2="118" stroke="#7C2D12" strokeWidth="3" strokeLinecap="round" />
<line x1="176" y1="132" x2="214" y2="132" stroke="#7C2D12" strokeWidth="3" strokeLinecap="round" />
</svg>
​{/* Burung di hidung */}
{hasBirdOnNose && (
<div
style={{
position: 'absolute',
top: 92,
left: 138,
fontSize: 54,
transform: 'rotate(-10deg)',
}}
>
🐦
</div>
)}
</div>
);
};
​// Scene 1: Wide Shot Pagar & Burung (00:00 - 00:05 | Frame 0 - 150)
const Scene1: React.FC = () => {
const frame = useCurrentFrame();
const tailAngle = Math.sin(frame / 10) * 14;
const birdY = Math.sin(frame / 8) * 12;
const birdX = interpolate(frame, [0, 150], [0, -80]);
​return (
<AbsoluteFill style={{ background: 'linear-gradient(180deg, #38BDF8 0%, #BAE6FD 100%)' }}>
<div style={{ position: 'absolute', top: 90, left: 90, width: 130, height: 130, borderRadius: '50%', backgroundColor: '#FDE047' }} />
<div style={{ position: 'absolute', top: 180, right: 110, fontSize: 90, opacity: 0.9 }}>☁️</div>
<div style={{ position: 'absolute', top: 340 + birdY, right: 160 - birdX, fontSize: 82 }}>🐦</div>
​<div
style={{
position: 'absolute',
bottom: 0,
width: '100%',
height: '32%',
backgroundColor: '#78350F',
borderTop: '14px solid #92400E',
display: 'flex',
justifyContent: 'space-around',
}}
>
{[0, 1, 2, 3, 4].map((i) => (
<div key={i} style={{ width: 28, height: '100%', backgroundColor: '#451A03', opacity: 0.45 }} />
))}
</div>
​<div style={{ position: 'absolute', bottom: '29%', left: '50%', transform: 'translateX(-50%)' }}>
<MiloCharacter tailAngle={tailAngle} expression="curious" scale={1.15} />
</div>
​<div style={{ position: 'absolute', bottom: 110, width: '100%', textAlign: 'center', padding: '0 40px' }}>
<span style={{ background: 'rgba(15,23,42,0.78)', color: '#fff', padding: '16px 32px', borderRadius: 24, fontSize: 38, fontWeight: 700 }}>
Milo bermimpi bisa terbang...
</span>
</div>
</AbsoluteFill>
);
};
​// Scene 2: Medium Shot Sayap Kardus (00:05 - 00:12 | Frame 150 - 360)
const Scene2: React.FC = () => {
const frame = useCurrentFrame();
const { fps } = useVideoConfig();
const pop = spring({ frame, fps, config: { damping: 12 } });
const wingFlap = Math.sin(frame / 4) * 24;
​return (
<AbsoluteFill style={{ background: 'linear-gradient(180deg, #FEF3C7 0%, #FDE68A 100%)', justifyContent: 'center', alignItems: 'center' }}>
<div style={{ transform: scale(${interpolate(pop, [0, 1], [0.7, 1.45])}) }}>
<MiloCharacter hasWings wingFlap={wingFlap} tailAngle={Math.cos(frame / 6) * 15} expression="happy" />
</div>
​<div style={{ position: 'absolute', bottom: 130, width: '100%', textAlign: 'center', padding: '0 40px' }}>
<span style={{ background: '#78350F', color: '#FEF3C7', padding: '16px 32px', borderRadius: 24, fontSize: 38, fontWeight: 700 }}>
Sayap kardus siap beraksi!
</span>
</div>
</AbsoluteFill>
);
};
​// Scene 3: Close Up Wajah Milo (00:12 - 00:15 | Frame 360 - 450)
const Scene3: React.FC = () => {
const frame = useCurrentFrame();
const zoom = interpolate(frame, [0, 90], [1.9, 2.25]);
​return (
<AbsoluteFill style={{ background: 'radial-gradient(circle, #FED7AA 0%, #EA580C 100%)', justifyContent: 'center', alignItems: 'center' }}>
<div style={{ transform: scale(${zoom}) translateY(35px) }}>
<MiloCharacter hasWings expression="determined" />
</div>
​<div style={{ position: 'absolute', top: 150, width: '100%', textAlign: 'center' }}>
<span style={{ background: '#0F172A', color: '#FACC15', padding: '14px 30px', borderRadius: 20, fontSize: 42, fontWeight: 800 }}>
"SATU... DUA... LOMPAT!"
</span>
</div>
</AbsoluteFill>
);
};
​// Scene 4: Jatuh Slow Motion (00:15 - 00:20 | Frame 450 - 600)
const Scene4: React.FC = () => {
const frame = useCurrentFrame();
const { fps } = useVideoConfig();
const fallSpring = spring({
frame,
fps,
config: { damping: 16, stiffness: 45 },
});
const translateY = interpolate(fallSpring, [0, 1], [-350, 750]);
const rotate = interpolate(fallSpring, [0, 1], [-12, 36]);
const wingFlap = Math.sin(frame / 2) * 35;
​return (
<AbsoluteFill style={{ background: 'linear-gradient(180deg, #0284C7 0%, #7DD3FC 100%)', justifyContent: 'center', alignItems: 'center' }}>
{[180, 420, 720, 900].map((leftPos, idx) => {
const lineY = (frame * 28 + idx * 400) % 1920;
return (
<div
key={idx}
style={{
position: 'absolute',
left: leftPos,
top: 1920 - lineY,
width: 6,
height: 160,
backgroundColor: 'rgba(255,255,255,0.55)',
borderRadius: 99,
}}
/>
);
})}
​<div style={{ transform: translateY(${translateY}px) rotate(${rotate}deg) scale(1.25) }}>
<MiloCharacter hasWings wingFlap={wingFlap} expression="surprised" />
</div>
</AbsoluteFill>
);
};
​// Scene 5: Semak Bunga Bergoyang (00:20 - 00:25 | Frame 600 - 750)
const Scene5: React.FC = () => {
const frame = useCurrentFrame();
const shake = Math.sin(frame * 0.9) * 14;
const tailWag = Math.sin(frame / 4) * 25;
​return (
<AbsoluteFill style={{ background: 'linear-gradient(180deg, #86EFAC 0%, #15803D 100%)', justifyContent: 'flex-end', alignItems: 'center' }}>
<div
style={{
position: 'absolute',
bottom: 430,
left: '54%',
width: 120,
height: 32,
backgroundColor: '#F97316',
borderRadius: 20,
border: '5px solid #C2410C',
transform: rotate(${-65 + tailWag}deg),
transformOrigin: 'bottom left',
}}
/>
​<div
style={{
position: 'relative',
bottom: 120,
transform: translateX(${shake}px),
display: 'flex',
alignItems: 'flex-end',
}}
>
<div style={{ width: 280, height: 260, borderRadius: '50%', backgroundColor: '#166534', marginRight: -70 }} />
<div style={{ width: 360, height: 320, borderRadius: '50%', backgroundColor: '#15803D', zIndex: 2, display: 'flex', justifyContent: 'center', alignItems: 'center', fontSize: 64 }}>
🌸 🌼 🌺
</div>
<div style={{ width: 280, height: 260, borderRadius: '50%', backgroundColor: '#14532D', marginLeft: -70 }} />
</div>
​<div style={{ position: 'absolute', top: 180, width: '100%', textAlign: 'center' }}>
<span style={{ background: '#052E16', color: '#BBF7D0', padding: '16px 32px', borderRadius: 24, fontSize: 40, fontWeight: 800 }}>
BRUK! Mendarat di semak bunga...
</span>
</div>
</AbsoluteFill>
);
};
​// Scene 6: Happy Ending Burung di Hidung (00:25 - 00:30 | Frame 750 - 900)
const Scene6: React.FC = () => {
const frame = useCurrentFrame();
const { fps } = useVideoConfig();
const rise = spring({ frame, fps, config: { damping: 14 } });
const translateY = interpolate(rise, [0, 1], [180, 0]);
​return (
<AbsoluteFill style={{ background: 'linear-gradient(180deg, #BBF7D0 0%, #22C55E 100%)', justifyContent: 'center', alignItems: 'center' }}>
<div style={{ transform: translateY(${translateY}px) scale(1.45) }}>
<MiloCharacter hasWings expression="happy" hasBirdOnNose tailAngle={Math.sin(frame / 5) * 18} />
</div>
​<div style={{ position: 'absolute', bottom: 130, width: '100%', textAlign: 'center', padding: '0 40px' }}>
<span style={{ background: '#0F172A', color: '#FFFFFF', padding: '18px 34px', borderRadius: 24, fontSize: 38, fontWeight: 700 }}>
Dapat teman baru! 🐾
</span>
</div>
</AbsoluteFill>
);
};
​// Komponen utama yang wajib diekspor sebagai GeneratedVideo
export const GeneratedVideo: React.FC = () => {
return (
<AbsoluteFill style={{ backgroundColor: '#000', fontFamily: 'Inter, sans-serif' }}>
<Sequence from={0} durationInFrames={150}>
<Scene1 />
</Sequence>
<Sequence from={150} durationInFrames={210}>
<Scene2 />
</Sequence>
<Sequence from={360} durationInFrames={90}>
<Scene3 />
</Sequence>
<Sequence from={450} durationInFrames={150}>
<Scene4 />
</Sequence>
<Sequence from={600} durationInFrames={150}>
<Scene5 />
</Sequence>
<Sequence from={750} durationInFrames={150}>
<Scene6 />
</Sequence>
</AbsoluteFill>
);
};