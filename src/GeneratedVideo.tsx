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
    "title": "Scene / Shot\tKamera (Angle)\tVisual (Apa yang terjadi di layar)\tAudio (Dialog, SFX, Musik)\tDurasi",
    "subtitle": "",
    "from": 0,
    "durationInFrames": 90
  },
  {
    "tag": "ADEGAN 2",
    "title": "1\tWide Shot (WS)\tMilo (anak kucing oranye) duduk di atas pagar kayu, menengok ke atas melihat burung-burung terbang di langit biru. Ekornya bergoyang pelan.\tSFX: Suara kicauan burung, angin sepoi-sepoi.Musik: Nada ceria dan penasaran.\t00:00",
    "subtitle": "00:05",
    "from": 90,
    "durationInFrames": 90
  },
  {
    "tag": "ADEGAN 3",
    "title": "2\tMedium Shot (MS)\tMilo memakai \"sayap\" buatan dari dua potong kardus bekas yang diikat tali rafia di punggungnya. Wajahnya terlihat sangat serius dan bertekad.\tSFX: Suara kardus berderit, suara tali ditarik.Musik: Tempo musik mulai naik (build-up).\t00:05",
    "subtitle": "00:12",
    "from": 180,
    "durationInFrames": 90
  },
  {
    "tag": "ADEGAN 4",
    "title": "3\tClose Up (CU)\tClose-up wajah Milo yang mengangguk mantap. Dia menarik napas panjang.\tSFX: Suara tarik napas dalam.Musik: Musik berhenti sejenak (hening).\t00:12",
    "subtitle": "00:15",
    "from": 270,
    "durationInFrames": 90
  },
  {
    "tag": "ADEGAN 5",
    "title": "4\tTracking Shot\tMilo melompat dari pagar! (Dibuat Slow Motion). Tapi bukannya terbang, dia malah jatuh menukik ke bawah.\tSFX: Suara teriak kecil \"Mreong!\", suara angin berdesing.\t00:15",
    "subtitle": "00:20",
    "from": 360,
    "durationInFrames": 90
  },
  {
    "tag": "ADEGAN 6",
    "title": "5\tWide Shot (WS)\tBruk! Milo jatuh terjerembap ke dalam semak bunga yang rimbun. Hanya ujung ekornya yang kelihatan goyang-goyang di atas semak.\tSFX: Suara benturan empuk \"Bruk!\", daun bergesekan.Musik: Suara record scratch (musik berhenti mendadak).\t00:20",
    "subtitle": "00:25",
    "from": 450,
    "durationInFrames": 90
  },
  {
    "tag": "CTA",
    "title": "6\tMedium Shot (MS)\tMilo keluar dari semak dengan daun kering menempel di kepalanya. Tiba-tiba seekor burung hinggap di hidungnya. Milo tersenyum lebar (mata menyipit). Layar menggelap (Fade out).\tSFX: Suara \"Meong?\" kecil yang lucu.Musik: Musik ceria kembali bermain, lalu fade out.\t00:25",
    "subtitle": "00:30",
    "from": 540,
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
  const bgAngle = interpolate(frame, [0, 630], [135, 215]);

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