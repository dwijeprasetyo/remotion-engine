import React from 'react';
import {
  AbsoluteFill,
  Sequence,
  useCurrentFrame,
  interpolate,
  Img,
  spring,
  useVideoConfig,
} from 'remotion';

// --- KOMPONEN PER SCENE ---

// Scene 1: Wide Shot (00:00 - 00:05) | Frame 0 - 150
const Scene1: React.FC = () => {
  const frame = useCurrentFrame();
  
  // Animasi ekor kucing goyang pelan
  const tailRotation = interpolate(frame, [0, 30, 60, 90, 120, 150], [0, 10, 0, -10, 0, 10]);

  return (
    <AbsoluteFill style={{ backgroundColor: '#87CEEB' }}>
      {/* Background Pagar & Langit */}
      <div style={{ position: 'absolute', bottom: 0, width: '100%', height: '30%', backgroundColor: '#8B4513' }} />
      
      {/* Milo (Placeholder, ganti dengan <Img src={...} />) */}
      <div style={{ position: 'absolute', bottom: '30%', left: '40%', width: 150, height: 150, backgroundColor: 'orange', borderRadius: '50%' }}>
        {/* Ekor */}
        <div style={{ 
          position: 'absolute', right: -40, bottom: 20, width: 60, height: 20, 
          backgroundColor: 'orange', borderRadius: 10, 
          transform: `rotate(${tailRotation}deg)`, transformOrigin: 'left center' 
        }} />
      </div>
      
      {/* Burung */}
      <div style={{ position: 'absolute', top: '20%', right: '20%', fontSize: 40 }}>🐦</div>
    </AbsoluteFill>
  );
};

// Scene 4: Tracking Shot / Jatuh (00:15 - 00:20) | Frame 450 - 600
const Scene4: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Animasi jatuh (Slow motion effect dengan spring)
  const fallY = spring({
    frame,
    fps,
    config: { damping: 15, stiffness: 50 },
  });

  // Milo jatuh dari atas ke bawah
  const translateY = interpolate(fallY, [0, 1], [-200, 800]);
  const rotate = interpolate(fallY, [0, 1], [0, 45]); // Berputar saat jatuh

  return (
    <AbsoluteFill style={{ backgroundColor: '#87CEEB' }}>
      <div style={{ 
        position: 'absolute', top: '30%', left: '45%', 
        width: 150, height: 150, backgroundColor: 'orange', borderRadius: '50%',
        transform: `translateY(${translateY}px) rotate(${rotate}deg)`,
        // Tambahkan sayap kardus di sini
      }}>
        <div style={{ position: 'absolute', top: -30, left: -50, width: 80, height: 40, backgroundColor: '#D2B48C', border: '2px dashed #8B4513' }} />
        <div style={{ position: 'absolute', top: -30, right: -50, width: 80, height: 40, backgroundColor: '#D2B48C', border: '2px dashed #8B4513' }} />
      </div>
    </AbsoluteFill>
  );
};

// --- KOMPONEN UTAMA (TIMELINE) ---

export const MiloAnimation: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: 'black' }}>
      
      {/* Scene 1: 00:00 - 00:05 (Frame 0 - 150) */}
      <Sequence from={0} durationInFrames={150}>
        <Scene1 />
      </Sequence>

      {/* Scene 2: 00:05 - 00:12 (Frame 150 - 360) */}
      <Sequence from={150} durationInFrames={210}>
        <AbsoluteFill style={{ backgroundColor: '#FFF8DC' }}>
           {/* Tampilkan Milo pakai sayap kardus */}
           <div style={{ fontSize: 50, textAlign: 'center', marginTop: 200 }}>
             [Gambar Medium Shot Milo Pakai Sayap]
           </div>
        </AbsoluteFill>
      </Sequence>

      {/* Scene 3: 00:12 - 00:15 (Frame 360 - 450) */}
      <Sequence from={360} durationInFrames={90}>
        <AbsoluteFill style={{ backgroundColor: '#FFF8DC' }}>
           {/* Close up wajah Milo */}
           <div style={{ fontSize: 50, textAlign: 'center', marginTop: 200 }}>
             [Close Up Wajah Milo]
           </div>
        </AbsoluteFill>
      </Sequence>

      {/* Scene 4: 00:15 - 00:20 (Frame 450 - 600) */}
      <Sequence from={450} durationInFrames={150}>
        <Scene4 />
      </Sequence>

      {/* Scene 5: 00:20 - 00:25 (Frame 600 - 750) */}
      <Sequence from={600} durationInFrames={150}>
        <AbsoluteFill style={{ backgroundColor: '#228B22' }}>
           {/* Semak bunga, ekor goyang */}
           <div style={{ fontSize: 50, textAlign: 'center', marginTop: 200, color: 'white' }}>
             [Wide Shot Semak & Ekor Goyang]
           </div>
        </AbsoluteFill>
      </Sequence>

      {/* Scene 6: 00:25 - 00:30 (Frame 750 - 900) */}
      <Sequence from={750} durationInFrames={150}>
        <AbsoluteFill style={{ backgroundColor: '#228B22' }}>
           {/* Milo keluar dari semak, burung di hidung */}
           <div style={{ fontSize: 50, textAlign: 'center', marginTop: 200, color: 'white' }}>
             [Medium Shot Milo + Burung di Hidung]
           </div>
        </AbsoluteFill>
      </Sequence>

    </AbsoluteFill>
  );
};

export const GeneratedVideo = MiloAnimation;
