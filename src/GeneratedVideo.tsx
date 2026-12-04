import React from 'react';
import {
  AbsoluteFill,
  Sequence,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
} from 'remotion';

interface SceneItem {
  tag: string;
  title: string;
  subtitle: string;
  from: number;
  durationInFrames: number;
}

const SCENES: SceneItem[] = [
  {
    "tag": "HOOK",
    "title": "TIDUR TERUS = SUKSES?",
    "subtitle": "Ini 10 keajaiban tersembunyi buat kamu kaum rebahan garis keras!",
    "from": 0,
    "durationInFrames": 90
  },
  {
    "tag": "POIN UTAMA 1",
    "title": "HEMAT ENERGI & STRES HILANG",
    "subtitle": "Kreativitas naik 100%, wajah awet muda, dan tabungan aman tanpa jajan!",
    "from": 90,
    "durationInFrames": 150
  },
  {
    "tag": "POIN UTAMA 2",
    "title": "IMUNITAS KUAT & MOOD STABIL",
    "subtitle": "Jauh dari drama, fokus tajam saat bangun, dan memori makin kuat!",
    "from": 240,
    "durationInFrames": 150
  },
  {
    "tag": "CALL TO ACTION",
    "title": "TAG TEMAN REBAHANMU!",
    "subtitle": "Share video ini ke mereka sekarang dan lanjut tidur lagi!",
    "from": 390,
    "durationInFrames": 90
  }
];

const SceneSlide: React.FC<{ scene: SceneItem; index: number; total: number }> = ({
  scene,
  index,
  total,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 110 },
  });

  const exitOpacity = interpolate(
    frame,
    [scene.durationInFrames - 12, scene.durationInFrames],
    [1, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  const translateY = interpolate(enter, [0, 1], [60, 0]);
  const scale = interpolate(enter, [0, 1], [0.92, 1]);
  const progressWidth = interpolate(
    frame,
    [0, scene.durationInFrames],
    [0, 100],
    { extrapolateRight: 'clamp' }
  );

  return (
    <AbsoluteFill
      style={{
        justifyContent: 'center',
        alignItems: 'center',
        padding: '72px 56px',
        opacity: exitOpacity,
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: 920,
          transform: `translateY(${translateY}px) scale(${scale})`,
          background: 'rgba(255, 255, 255, 0.05)',
          border: '2px solid rgba(129, 140, 248, 0.35)',
          borderRadius: 36,
          padding: '64px 52px',
          boxShadow: '0 24px 64px rgba(0, 0, 0, 0.35)',
          display: 'flex',
          flexDirection: 'column',
          gap: 24,
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <span
            style={{
              background: '#818cf8',
              color: '#090d16',
              fontSize: 24,
              fontWeight: 800,
              letterSpacing: 3,
              padding: '10px 22px',
              borderRadius: 999,
            }}
          >
            {scene.tag}
          </span>
          <span
            style={{
              fontSize: 24,
              fontWeight: 600,
              color: '#38bdf8',
            }}
          >
            {index + 1} / {total}
          </span>
        </div>

        <div
          style={{
            fontSize: 68,
            fontWeight: 800,
            lineHeight: 1.15,
            color: '#ffffff',
            letterSpacing: -1,
          }}
        >
          {scene.title}
        </div>

        {scene.subtitle ? (
          <div
            style={{
              fontSize: 34,
              lineHeight: 1.4,
              color: '#ffffff',
              opacity: 0.82,
            }}
          >
            {scene.subtitle}
          </div>
        ) : null}

        
      </div>
    </AbsoluteFill>
  );
};

export const GeneratedVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const bgAngle = interpolate(frame, [0, 480], [135, 215]);

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(${bgAngle}deg, #090d16 0%, #1e1b4b 100%)`,
        fontFamily: 'Inter, system-ui, sans-serif',
      }}
    >
      
      {SCENES.map((scene, index) => (
        <Sequence
          key={index}
          from={scene.from}
          durationInFrames={scene.durationInFrames}
        >
          <SceneSlide scene={scene} index={index} total={SCENES.length} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};