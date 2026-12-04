import React from 'react';
import { AbsoluteFill, Sequence, useCurrentFrame, interpolate, spring, useVideoConfig } from 'remotion';

const MiloBody: React.FC<{ scale?: number; withWings?: boolean }> = ({ scale = 1, withWings = false }) => {
  const frame = useCurrentFrame();
  const tailRotation = interpolate(
    Math.sin(frame / 5),
    [-1, 1],
    [-20, 20]
  );

  return (
    <div style={{ 
      position: 'relative', 
      width: 150 * scale, 
      height: 150 * scale, 
      transform: `scale(${scale})` 
    }}>
      {/* Wings */}
      {withWings && (
        <>
          <div style={{ 
            position: 'absolute', top: 20, left: -60, width: 80, height: 40, 
            backgroundColor: '#D2B48C', border: '2px dashed #8B4513', borderRadius: 5,
            transform: `rotate(${Math.sin(frame / 2) * 10}deg)`, transformOrigin: 'right center'
          }} />
          <div style={{ 
            position: 'absolute', top: 20, right: -60, width: 80, height: 40, 
            backgroundColor: '#D2B48C', border: '2px dashed #8B4513', borderRadius: 5,
            transform: `rotate(${-Math.sin(frame / 2) * 10}deg)`, transformOrigin: 'left center'
          }} />
        </>
      )}
      {/* Body */}
      <div style={{ 
        width: 150, height: 120, backgroundColor: 'orange', borderRadius: '60px 60px 40px 40px', 
        position: 'absolute', bottom: 0 
      }} />
      {/* Ears */}
      <div style={{ position: 'absolute', top: -10, left: 20, width: 0, height: 0, borderLeft: '20px solid transparent', borderRight: '20px solid transparent', borderBottom: '40px solid orange' }} />
      <div style={{ position: 'absolute', top: -10, right: 20, width: 0, height: 0, borderLeft: '20px solid transparent', borderRight: '20px solid transparent', borderBottom: '40px solid orange' }} />
      {/* Eyes */}
      <div style={{ position: 'absolute', top: 40, left: 40, width: 15, height: 15, backgroundColor: 'black', borderRadius: '50%' }} />
      <div style={{ position: 'absolute', top: 40, right: 40, width: 15, height: 15, backgroundColor: 'black', borderRadius: '50%' }} />
      {/* Nose */}
      <div style={{ position: 'absolute', top: 60, left: '50%', transform: 'translateX(-50%)', width: 10, height: 8, backgroundColor: 'pink', borderRadius: '50%' }} />
      {/* Tail */}
      <div style={{ 
        position: 'absolute', left: -30, bottom: 20, width: 60, height: 20, 
        backgroundColor: 'orange', borderRadius: 10, 
        transform: `rotate(${tailRotation}deg)`, transformOrigin: 'right center' 
      }} />
    </div>
  );
};

const Scene1: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#87CEEB', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
      <div style={{ position: 'absolute', bottom: 0, width: '100%', height: '30%', backgroundColor: '#8B4513' }} />
      <div style={{ position: 'absolute', bottom: '25%', left: '35%' }}>
        <MiloBody scale={1} />
      </div>
      <div style={{ position: 'absolute', top: '20%', right: '20%', fontSize: 50 }}>🐦</div>
    </AbsoluteFill>
  );
};

const Scene2: React.FC = () => {
  const frame = useCurrentFrame();
  const bounce = Math.abs(Math.sin(frame / 10)) * 20;
  return (
    <AbsoluteFill style={{ backgroundColor: '#FFF8DC', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
      <div style={{ transform: `translateY(${-bounce}px)` }}>
        <MiloBody scale={1.5} withWings={true} />
      </div>
      <div style={{ position: 'absolute', top: 50, fontSize: 30, fontWeight: 'bold', fontFamily: 'sans-serif' }}>SIAP TERBANG!</div>
    </AbsoluteFill>
  );
};

const Scene3: React.FC = () => {
  const frame = useCurrentFrame();
  const blink = frame % 60 > 55 ? 0.1 : 1;
  return (
    <AbsoluteFill style={{ backgroundColor: '#FFF8DC', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
      <div style={{ width: 400, height: 400, backgroundColor: 'orange', borderRadius: '50%', position: 'relative', overflow: 'hidden' }}>
        {/* Eyes Close Up */}
        <div style={{ position: 'absolute', top: '30%', left: '20%', width: 60, height: 60 * blink, backgroundColor: 'black', borderRadius: '50%' }} />
        <div style={{ position: 'absolute', top: '30%', right: '20%', width: 60, height: 60 * blink, backgroundColor: 'black', borderRadius: '50%' }} />
        {/* Nose */}
        <div style={{ position: 'absolute', top: '55%', left: '45%', width: 40, height: 30, backgroundColor: 'pink', borderRadius: '50%' }} />
        {/* Whiskers */}
        <div style={{ position: 'absolute', top: '60%', left: '10%', width: 100, height: 4, backgroundColor: '#333', transform: 'rotate(10deg)' }} />
        <div style={{ position: 'absolute', top: '65%', left: '10%', width: 100, height: 4, backgroundColor: '#333' }} />
        <div style={{ position: 'absolute', top: '60%', right: '10%', width: 100, height: 4, backgroundColor: '#333', transform: 'rotate(-10deg)' }} />
        <div style={{ position: 'absolute', top: '65%', right: '10%', width: 100, height: 4, backgroundColor: '#333' }} />
      </div>
    </AbsoluteFill>
  );
};

const Scene4: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const fallY = spring({ frame, fps, config: { damping: 20, stiffness: 30 } });
  const translateY = interpolate(fallY, [0, 1], [-200, 800]);
  const rotate = interpolate(fallY, [0, 1], [0, 720]);

  return (
    <AbsoluteFill style={{ backgroundColor: '#87CEEB' }}>
      <div style={{ 
        position: 'absolute', left: '40%', top: '0%',
        transform: `translateY(${translateY}px) rotate(${rotate}deg)`
      }}>
        <MiloBody scale={1.2} withWings={true} />
      </div>
      {/* Clouds */}
      <div style={{ position: 'absolute', top: 100, left: 100, fontSize: 60 }}>☁️</div>
      <div style={{ position: 'absolute', top: 300, right: 150, fontSize: 80 }}>☁️</div>
    </AbsoluteFill>
  );
};

const Scene5: React.FC = () => {
  const frame = useCurrentFrame();
  const tailMove = interpolate(Math.sin(frame / 4), [-1, 1], [-30, 30]);
  return (
    <AbsoluteFill style={{ backgroundColor: '#228B22', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
      {/* Bushes */}
      <div style={{ fontSize: 200, display: 'flex', gap: 20 }}>
        <span>🌳</span><span style={{ marginTop: 40 }}>🌳</span><span>🌳</span>
      </div>
      {/* Tail sticking out */}
      <div style={{ 
        position: 'absolute', bottom: '40%', left: '50%', width: 80, height: 25, 
        backgroundColor: 'orange', borderRadius: 15, 
        transform: `rotate(${tailMove}deg)`, transformOrigin: 'bottom center' 
      }} />
      <div style={{ position: 'absolute', bottom: 50, color: 'white', fontSize: 30, fontFamily: 'sans-serif' }}>Milo?</div>
    </AbsoluteFill>
  );
};

const Scene6: React.FC = () => {
  const frame = useCurrentFrame();
  const popUp = spring({ frame, fps: 30, config: { damping: 12 } });
  const translateY = interpolate(popUp, [0, 1], [200, 0]);
  
  return (
    <AbsoluteFill style={{ backgroundColor: '#228B22', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
      <div style={{ position: 'absolute', bottom: 0, width: '100%', height: '40%', backgroundColor: '#006400' }} />
      <div style={{ transform: `translateY(${translateY}px)` }}>
        <MiloBody scale={1.5} />
        {/* Bird on nose */}
        {frame > 60 && (
          <div style={{ position: 'absolute', top: 35, left: '46%', fontSize: 40 }}>🐦</div>
        )}
      </div>
      <div style={{ position: 'absolute', top: 80, color: 'white', fontSize: 40, fontWeight: 'bold', fontFamily: 'sans-serif' }}>TEMAN BARU!</div>
    </AbsoluteFill>
  );
};

export const GeneratedVideo: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: 'black' }}>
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