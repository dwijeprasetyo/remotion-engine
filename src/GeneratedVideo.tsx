import React, { useRef, useMemo } from 'react';
import { AbsoluteFill, Sequence, useCurrentFrame, interpolate, spring, useVideoConfig } from 'remotion';
import { Canvas } from '@react-three/fiber';
import * as THREE from 'three';

// --- VOXEL COMPONENTS ---

const MiloCat: React.FC<{ 
  position?: [number, number, number], 
  rotation?: [number, number, number],
  wingAngle?: number 
}> = ({ position = [0, 0, 0], rotation = [0, 0, 0], wingAngle = 0 }) => {
  return (
    <group position={position} rotation={rotation}>
      {/* Body */}
      <mesh position={[0, 0.5, 0]}>
        <boxGeometry args={[0.8, 0.6, 1.2]} />
        <meshStandardMaterial color="#FF8C00" />
      </mesh>

      {/* Head */}
      <mesh position={[0, 1.1, 0.4]}>
        <boxGeometry args={[0.7, 0.7, 0.7]} />
        <meshStandardMaterial color="#FF8C00" />
      </mesh>

      {/* Eyes */}
      <mesh position={[-0.15, 1.2, 0.76]}>
        <boxGeometry args={[0.15, 0.15, 0.01]} />
        <meshStandardMaterial color="#000000" />
      </mesh>
      <mesh position={[0.15, 1.2, 0.76]}>
        <boxGeometry args={[0.15, 0.15, 0.01]} />
        <meshStandardMaterial color="#000000" />
      </mesh>

      {/* Ears */}
      <mesh position={[-0.2, 1.5, 0.4]}>
        <boxGeometry args={[0.2, 0.2, 0.2]} />
        <meshStandardMaterial color="#FF8C00" />
      </mesh>
      <mesh position={[0.2, 1.5, 0.4]}>
        <boxGeometry args={[0.2, 0.2, 0.2]} />
        <meshStandardMaterial color="#FF8C00" />
      </mesh>

      {/* Tail */}
      <mesh position={[0, 0.7, -0.8]}>
        <boxGeometry args={[0.2, 0.2, 0.6]} />
        <meshStandardMaterial color="#FF8C00" />
      </mesh>

      {/* Legs */}
      <mesh position={[-0.25, 0, 0.4]}>
        <boxGeometry args={[0.2, 0.4, 0.2]} />
        <meshStandardMaterial color="#FF8C00" />
      </mesh>
      <mesh position={[0.25, 0, 0.4]}>
        <boxGeometry args={[0.2, 0.4, 0.2]} />
        <meshStandardMaterial color="#FF8C00" />
      </mesh>
      <mesh position={[-0.25, 0, -0.4]}>
        <boxGeometry args={[0.2, 0.4, 0.2]} />
        <meshStandardMaterial color="#FF8C00" />
      </mesh>
      <mesh position={[0.25, 0, -0.4]}>
        <boxGeometry args={[0.2, 0.4, 0.2]} />
        <meshStandardMaterial color="#FF8C00" />
      </mesh>

      {/* Cardboard Wings */}
      <group position={[-0.4, 0.8, 0]} rotation={[0, 0, wingAngle]}>
        <mesh position={[-0.3, 0, 0]}>
          <boxGeometry args={[0.6, 0.05, 0.8]} />
          <meshStandardMaterial color="#D2B48C" />
        </mesh>
      </group>
      <group position={[0.4, 0.8, 0]} rotation={[0, 0, -wingAngle]}>
        <mesh position={[0.3, 0, 0]}>
          <boxGeometry args={[0.6, 0.05, 0.8]} />
          <meshStandardMaterial color="#D2B48C" />
        </mesh>
      </group>
    </group>
  );
};

const WoodenFence: React.FC = () => {
  return (
    <group>
      {Array.from({ length: 12 }).map((_, i) => (
        <mesh key={i} position={[i * 1.2 - 6, 0.5, 0]}>
          <boxGeometry args={[0.2, 1, 0.2]} />
          <meshStandardMaterial color="#8B4513" />
        </mesh>
      ))}
      <mesh position={[0, 0.7, 0]}>
        <boxGeometry args={[14, 0.15, 0.15]} />
        <meshStandardMaterial color="#A0522D" />
      </mesh>
    </group>
  );
};

const Bush: React.FC<{ position?: [number, number, number] }> = ({ position = [0, 0, 0] }) => {
  return (
    <group position={position}>
      <mesh position={[0, 0.4, 0]}>
        <boxGeometry args={[2, 1.2, 2]} />
        <meshStandardMaterial color="#228B22" />
      </mesh>
      <mesh position={[0.5, 1.1, 0.5]}>
        <boxGeometry args={[0.3, 0.3, 0.3]} />
        <meshStandardMaterial color="#FF69B4" />
      </mesh>
      <mesh position={[-0.6, 1, -0.4]}>
        <boxGeometry args={[0.3, 0.3, 0.3]} />
        <meshStandardMaterial color="#FFD700" />
      </mesh>
    </group>
  );
};

const Bird: React.FC<{ position?: [number, number, number] }> = ({ position = [0, 0, 0] }) => {
  const frame = useCurrentFrame();
  const flap = Math.sin(frame * 0.5) * 0.5;
  return (
    <group position={position}>
      <mesh>
        <boxGeometry args={[0.3, 0.2, 0.4]} />
        <meshStandardMaterial color="#4169E1" />
      </mesh>
      <mesh position={[0, 0.15, 0.15]}>
        <boxGeometry args={[0.2, 0.2, 0.2]} />
        <meshStandardMaterial color="#4169E1" />
      </mesh>
      <mesh position={[-0.25, 0, 0]} rotation={[0, 0, flap]}>
        <boxGeometry args={[0.2, 0.05, 0.3]} />
        <meshStandardMaterial color="#4169E1" />
      </mesh>
      <mesh position={[0.25, 0, 0]} rotation={[0, 0, -flap]}>
        <boxGeometry args={[0.2, 0.05, 0.3]} />
        <meshStandardMaterial color="#4169E1" />
      </mesh>
    </group>
  );
};

// --- SCENES ---

const Scene1: React.FC = () => {
  const frame = useCurrentFrame();
  const birdX = interpolate(frame, [0, 150], [5, -5]);
  return (
    <Canvas camera={{ position: [0, 3, 7] }}>
      <ambientLight intensity={0.7} />
      <directionalLight position={[5, 10, 5]} intensity={1} />
      <mesh position={[0, -0.1, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[50, 50]} />
        <meshStandardMaterial color="#4a7c44" />
      </mesh>
      <WoodenFence />
      <MiloCat position={[0, 1.2, 0]} />
      <Bird position={[birdX, 4, -2]} />
    </Canvas>
  );
};

const SceneFlying: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const flyProgress = interpolate(frame, [0, 300], [0, 1]);
  const posX = interpolate(flyProgress, [0, 1], [-8, 8]);
  const posY = 3 + Math.sin(frame * 0.1) * 0.5;
  const wingFlap = Math.sin(frame * 0.4) * 0.6;

  return (
    <Canvas camera={{ position: [0, 4, 10] }}>
      <color attach="background" args={['#87CEEB']} />
      <ambientLight intensity={0.8} />
      <pointLight position={[10, 10, 10]} />
      <MiloCat position={[posX, posY, 0]} rotation={[0, Math.PI / 2, 0]} wingAngle={wingFlap} />
      {/* Clouds */}
      <mesh position={[-4, 6, -5]}>
        <boxGeometry args={[2, 1, 1]} />
        <meshStandardMaterial color="white" />
      </mesh>
      <mesh position={[5, 7, -8]}>
        <boxGeometry args={[3, 1.2, 1]} />
        <meshStandardMaterial color="white" />
      </mesh>
    </Canvas>
  );
};

const Scene4: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const fallProgress = spring({ frame, fps, config: { damping: 20 } });
  const y = interpolate(fallProgress, [0, 1], [5, 0.5]);
  const rotZ = interpolate(fallProgress, [0, 1], [0, Math.PI * 2]);

  return (
    <Canvas camera={{ position: [0, 3, 8] }}>
      <ambientLight intensity={0.7} />
      <pointLight position={[5, 5, 5]} />
      <mesh position={[0, -0.1, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[50, 50]} />
        <meshStandardMaterial color="#4a7c44" />
      </mesh>
      <MiloCat position={[0, y, 0]} rotation={[0, 0, rotZ]} />
    </Canvas>
  );
};

const Scene5: React.FC = () => {
  const frame = useCurrentFrame();
  const tailWag = Math.sin(frame * 0.3) * 0.5;
  return (
    <Canvas camera={{ position: [0, 2, 5] }}>
      <ambientLight intensity={0.7} />
      <pointLight position={[5, 5, 5]} />
      <mesh position={[0, -0.1, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[50, 50]} />
        <meshStandardMaterial color="#4a7c44" />
      </mesh>
      <Bush position={[0, 0.5, 0]} />
      <group position={[0, 1, -0.5]} rotation={[0, tailWag, 0]}>
        <mesh>
          <boxGeometry args={[0.2, 0.2, 0.8]} />
          <meshStandardMaterial color="#FF8C00" />
        </mesh>
      </group>
    </Canvas>
  );
};

const Scene6: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const jump = spring({ frame, fps, config: { stiffness: 100 } });
  const z = interpolate(jump, [0, 1], [-1, 2]);
  const y = interpolate(jump, [0, 1], [0.5, 1.5]);

  return (
    <Canvas camera={{ position: [0, 3, 8] }}>
      <ambientLight intensity={0.8} />
      <mesh position={[0, -0.1, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[50, 50]} />
        <meshStandardMaterial color="#4a7c44" />
      </mesh>
      <Bush position={[0, 0.5, -1]} />
      <MiloCat position={[0, y, z]} rotation={[0, 0, 0]} />
    </Canvas>
  );
};

// --- MAIN VIDEO COMPONENT ---

export const GeneratedVideo: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#87CEEB' }}>
      {/* Intro: Looking at birds */}
      <Sequence from={0} durationInFrames={150}>
        <Scene1 />
      </Sequence>

      {/* Flying Scenes */}
      <Sequence from={150} durationInFrames={300}>
        <SceneFlying />
      </Sequence>

      {/* Falling Scene */}
      <Sequence from={450} durationInFrames={150}>
        <Scene4 />
      </Sequence>

      {/* Hidden in Bush */}
      <Sequence from={600} durationInFrames={150}>
        <Scene5 />
      </Sequence>

      {/* Jumping Out Reveal */}
      <Sequence from={750} durationInFrames={150}>
        <Scene6 />
      </Sequence>

      {/* Title Overlay */}
      <Sequence from={0} durationInFrames={900}>
        <AbsoluteFill style={{ pointerEvents: 'none', justifyContent: 'flex-start', padding: 50 }}>
          <h1 style={{ 
            color: 'white', 
            fontFamily: 'sans-serif', 
            fontSize: 60, 
            textShadow: '4px 4px 0px rgba(0,0,0,0.2)',
            margin: 0
          }}>
            MILO&apos;S ADVENTURE
          </h1>
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};