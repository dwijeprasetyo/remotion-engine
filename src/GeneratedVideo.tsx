import React from 'react';
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
} from 'remotion';

export const GeneratedVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  // Animasi masuk badge atas
  const badgeSpring = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 120 },
  });

  // Animasi masuk teks utama
  const titleSpring = spring({
    frame: frame - 18,
    fps,
    config: { damping: 15, stiffness: 100 },
  });

  // Animasi masuk sub-teks
  const subOpacity = interpolate(frame, [45, 70], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const subTranslateY = interpolate(frame, [45, 70], [30, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Progress bar bawah
  const progressWidth = interpolate(frame, [0, durationInFrames], [0, 100], {
    extrapolateRight: 'clamp',
  });

  // Efek mengambang lembut pada ornamen latar
  const floatY = Math.sin(frame / 15) * 20;

  return (
    <AbsoluteFill
      style={{
        background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #312e81 100%)',
        fontFamily: 'sans-serif',
        color: '#ffffff',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 80,
        overflow: 'hidden',
      }}
    >
      {/* Ornamen Lingkaran Cahaya Latar */}
      <div
        style={{
          position: 'absolute',
          top: 180 + floatY,
          right: -120,
          width: 520,
          height: 520,
          borderRadius: '50%',
          background: '#818cf8',
          opacity: 0.14,
          filter: 'blur(90px)',
        }}
      />

      {/* Kontainer Utama */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          zIndex: 10,
          maxWidth: 920,
        }}
      >
        {/* Badge Kategori */}
        <div
          style={{
            transform: `translateY(${interpolate(badgeSpring, [0, 1], [-60, 0])}px) scale(${badgeSpring})`,
            opacity: badgeSpring,
            backgroundColor: 'rgba(255, 255, 255, 0.12)',
            border: '2px solid #818cf8',
            color: '#818cf8',
            padding: '16px 36px',
            borderRadius: 999,
            fontSize: 34,
            fontWeight: 700,
            letterSpacing: 2,
            marginBottom: 56,
          }}
        >
          ✨ INSPIRASI HARI INI
        </div>

        {/* Judul Utama */}
        <h1
          style={{
            transform: `scale(${interpolate(titleSpring, [0, 1], [0.85, 1])})`,
            opacity: titleSpring,
            fontSize: 74,
            fontWeight: 800,
            lineHeight: 1.25,
            margin: 0,
            textShadow: '0 10px 30px rgba(0,0,0,0.45)',
          }}
        >
          motivasi bapak bapak lucu
        </h1>

        {/* Garis Pemisah */}
        <div
          style={{
            width: interpolate(titleSpring, [0, 1], [0, 180]),
            height: 8,
            backgroundColor: '#818cf8',
            borderRadius: 4,
            marginTop: 48,
            marginBottom: 48,
          }}
        />

        {/* Sub-teks / Referensi */}
        <p
          style={{
            opacity: subOpacity,
            transform: `translateY(${subTranslateY}px)`,
            fontSize: 40,
            fontWeight: 400,
            color: 'rgba(255, 255, 255, 0.85)',
            lineHeight: 1.5,
            margin: 0,
          }}
        >
          Gaya: 3d minecraft
        </p>
      </div>

      {/* Progress Bar Durasi Video */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          width: '100%',
          height: 16,
          backgroundColor: 'rgba(255, 255, 255, 0.15)',
        }}
      >
        <div
          style={{
            width: `${progressWidth}%`,
            height: '100%',
            backgroundColor: '#818cf8',
          }}
        />
      </div>
    </AbsoluteFill>
  );
};