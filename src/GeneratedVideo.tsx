import React from "react";
import { AbsoluteFill, Sequence, interpolate, random, useCurrentFrame, useVideoConfig, spring } from 'remotion';
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";

const PI = Math.PI;

const kf = (f: number, frames: number[], values: number[]) =>
  interpolate(f, frames, values, {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

const Box: React.FC<{
  p?: [number, number, number];
  s: [number, number, number];
  c: string;
  emissive?: number;
  rotation?: [number, number, number];
}> = ({ p = [0, 0, 0], s, c, emissive = 0, rotation = [0, 0, 0] }) => (
  <mesh position={p} rotation={rotation}>
    <boxGeometry args={s} />
    <meshStandardMaterial
      color={c}
      emissive={c}
      emissiveIntensity={emissive}
    />
  </mesh>
);

const creeperX = (f: number) =>
  kf(
    f,
    [0, 100, 125, 180, 210, 230, 262, 282, 300, 318, 330],
    [4.9, 4.9, 4.1, 4.1, 2.8, 2.8, 0.9, 0.9, -0.2, -0.2, -1.2]
  );

const creeperZ = (f: number) => kf(f, [0, 180, 330], [-1.2, -1.2, 0]);

const steveX = (f: number) =>
  kf(f, [0, 345, 440, 500, 545], [-2, -2, -6, -6, -2.4]);

const steveRot = (f: number) =>
  kf(f, [0, 500, 510], [-PI / 2, -PI / 2, PI / 2]);

const headTurn = (f: number) =>
  kf(
    f,
    [0, 205, 212, 228, 235, 257, 264, 280, 287, 295, 302, 316, 323, 450, 460, 495, 500],
    [0, 0, 1, 1, 0, 0, 1, 1, 0, 0, 1, 1, 0, 0, 1, 1, 0]
  );

const Steve: React.FC<{ frame: number }> = ({ frame }) => {
  const running =
    (frame >= 345 && frame < 440) || (frame >= 500 && frame < 545);
  const swing = running ? Math.sin(frame * 0.7) * 0.9 : 0;
  const mining = frame < 345;
  const highFive = frame >= 550;

  const rightArm = highFive
    ? -PI + 0.3 + Math.sin(frame * 0.5) * 0.15
    : mining
    ? -PI / 2 + Math.sin(frame * 0.5) * 0.6
    : -swing;
  const leftArm = running ? swing : 0;

  return (
    <group position={[steveX(frame), 0, 0]} rotation={[0, steveRot(frame), 0]}>
      <group position={[-0.13, 0.8, 0]} rotation={[swing, 0, 0]}>
        <Box p={[0, -0.4, 0]} s={[0.25, 0.8, 0.28]} c="#3b3f8f" />
      </group>
      <group position={[0.13, 0.8, 0]} rotation={[-swing, 0, 0]}>
        <Box p={[0, -0.4, 0]} s={[0.25, 0.8, 0.28]} c="#3b3f8f" />
      </group>
      <Box p={[0, 1.2, 0]} s={[0.5, 0.8, 0.28]} c="#1fb5b5" />
      <group position={[-0.38, 1.55, 0]} rotation={[leftArm, 0, 0]}>
        <Box p={[0, -0.35, 0]} s={[0.25, 0.8, 0.25]} c="#c68e6a" />
      </group>
      <group position={[0.38, 1.55, 0]} rotation={[rightArm, 0, 0]}>
        <Box p={[0, -0.35, 0]} s={[0.25, 0.8, 0.25]} c="#c68e6a" />
      </group>
      <group position={[0, 1.85, 0]} rotation={[0, headTurn(frame) * PI, 0]}>
        <Box s={[0.5, 0.5, 0.5]} c="#c68e6a" />
        <Box p={[0, 0.2, 0]} s={[0.52, 0.14, 0.52]} c="#4a2f1a" />
        <Box p={[-0.12, 0.02, 0.255]} s={[0.12, 0.08, 0.02]} c="#ffffff" />
        <Box p={[0.12, 0.02, 0.255]} s={[0.12, 0.08, 0.02]} c="#ffffff" />
        <Box p={[-0.08, 0.02, 0.265]} s={[0.05, 0.08, 0.02]} c="#3a2bd0" />
        <Box p={[0.08, 0.02, 0.265]} s={[0.05, 0.08, 0.02]} c="#3a2bd0" />
        <Box p={[0, -0.12, 0.255]} s={[0.14, 0.05, 0.02]} c="#6b3a1f" />
      </group>
    </group>
  );
};

const Creeper: React.FC<{ frame: number }> = ({ frame }) => {
  const moving = Math.abs(creeperX(frame + 1) - creeperX(frame)) > 0.0001;
  const bob = moving ? Math.abs(Math.sin(frame * 0.6)) * 0.08 : 0;
  const legSwing = moving ? Math.sin(frame * 0.6) * 0.5 : 0;

  let scale = 1;
  let flash = 0;
  if (frame >= 330 && frame < 480) {
    scale = kf(frame, [330, 345, 470, 480], [1, 1.25, 1.35, 1.6]);
    scale += Math.sin(frame * 0.8) * 0.05;
    flash = (Math.sin(frame * 0.9) + 1) / 2;
  }
  const hop = frame >= 550 ? Math.abs(Math.sin((frame - 550) * 0.3)) * 0.4 : 0;

  const G = "#4caf50";
  const D = "#0a0a0a";
  return (
    <group
      position={[creeperX(frame), bob + hop, creeperZ(frame)]}
      rotation={[0, -PI / 2, 0]}
      scale={[scale, scale, scale]}
    >
      <group rotation={[legSwing, 0, 0]}>
        <Box p={[-0.13, 0.15, 0.2]} s={[0.25, 0.3, 0.25]} c={G} emissive={flash} />
        <Box p={[0.13, 0.15, -0.2]} s={[0.25, 0.3, 0.25]} c={G} emissive={flash} />
      </group>
      <group rotation={[-legSwing, 0, 0]}>
        <Box p={[0.13, 0.15, 0.2]} s={[0.25, 0.3, 0.25]} c={G} emissive={flash} />
        <Box p={[-0.13, 0.15, -0.2]} s={[0.25, 0.3, 0.25]} c={G} emissive={flash} />
      </group>
      <Box p={[0, 0.7, 0]} s={[0.5, 0.8, 0.3]} c="#3f9a44" emissive={flash} />
      <group position={[0, 1.35, 0]}>
        <Box s={[0.5, 0.5, 0.5]} c={G} emissive={flash} />
        <Box p={[-0.13, 0.07, 0.255]} s={[0.13, 0.13, 0.02]} c={D} />
        <Box p={[0.13, 0.07, 0.255]} s={[0.13, 0.13, 0.02]} c={D} />
        <Box p={[0, -0.06, 0.255]} s={[0.13, 0.15, 0.02]} c={D} />
        <Box p={[-0.1, -0.15, 0.255]} s={[0.08, 0.14, 0.02]} c={D} />
        <Box p={[0.1, -0.15, 0.255]} s={[0.08, 0.14, 0.02]} c={D} />
      </group>
    </group>
  );
};

const Ground: React.FC = () => {
  const tiles: React.ReactNode[] = [];
  for (let x = -12; x <= 12; x++) {
    for (let z = -6; z <= 6; z++) {
      const shade = 0.85 + random(`g${x}_${z}`) * 0.3;
      tiles.push(
        <Box
          key={`${x}_${z}`}
          p={[x, -0.5, z]}
          s={[1, 1, 1]}
          c={`rgb(${Math.round(80 * shade)},${Math.round(170 * shade)},${Math.round(60 * shade)})`}
        />
      );
    }
  }
  return <>{tiles}</>;
};

const Tree: React.FC = () => (
  <group position={[4.9, 0, -0.4]}>
    <Box p={[0, 1.5, 0]} s={[0.6, 3, 0.6]} c="#6b4a2b" />
    <Box p={[0, 3.4, 0]} s={[2.2, 1, 2.2]} c="#2e7d32" />
    <Box p={[0, 4.2, 0]} s={[1.4, 0.8, 1.4]} c="#388e3c" />
  </group>
);

const StoneBlock: React.FC<{ frame: number }> = ({ frame }) => {
  if (frame >= 150) return null;
  const crack = kf(frame, [0, 150], [1, 0.85]);
  return (
    <Box p={[-3, 0.5, 0]} s={[1 * crack, 1 * crack, 1 * crack]} c="#8a8a8a" />
  );
};

const Gift: React.FC<{ frame: number }> = ({ frame }) => {
  const { fps } = useVideoConfig();
  const s = spring({
    frame: frame - 485,
    fps,
    config: { stiffness: 100 },
  });

  if (frame < 485) return null;
  return (
    <group position={[-0.2, 0.25, 0.3]} scale={[s, s, s]}>
      <Box s={[0.5, 0.5, 0.5]} c="#e53935" />
      <Box s={[0.52, 0.52, 0.12]} c="#ffd600" />
      <Box p={[0, 0.27, 0]} s={[0.15, 0.1, 0.15]} c="#ffd600" />
    </group>
  );
};

const CONFETTI = ["#ff5252", "#ffd740", "#69f0ae", "#40c4ff", "#e040fb", "#ffffff"];
const Confetti: React.FC<{ frame: number }> = ({ frame }) => {
  if (frame < 480) return null;
  const t = (frame - 480) / 30;
  const origin = [-1.2, 1, 0];
  return (
    <>
      {Array.from({ length: 80 }).map((_, i) => {
        const vx = (random(`vx${i}`) - 0.5) * 5;
        const vy = 2 + random(`vy${i}`) * 4;
        const vz = (random(`vz${i}`) - 0.5) * 3;
        const y = Math.max(0.05, origin[1] + vy * t - 4.9 * t * t);
        const landed = y <= 0.05;
        return (
          <mesh
            key={i}
            position={[origin[0] + vx * t, y, origin[2] + vz * t]}
            rotation={landed ? [0, 0, 0] : [t * 6 + i, t * 5, 0]}
          >
            <boxGeometry args={[0.12, 0.12, 0.12]} />
            <meshStandardMaterial color={CONFETTI[i % CONFETTI.length]} />
          </mesh>
        );
      })}
    </>
  );
};

const CameraRig: React.FC<{ frame: number }> = ({ frame }) => {
  const { camera } = useThree();
  const F = [0, 89, 90, 179, 180, 330, 600];
  let px = kf(frame, F, [1.4, 1.4, 3.6, 3.6, 0.8, -3, -3]);
  let py = kf(frame, F, [3.5, 3.2, 1.6, 1.6, 2.6, 2.6, 2.4]);
  const pz = kf(frame, F, [18, 15, 2.4, 2.4, 14, 14, 14]);
  const lx = kf(frame, F, [1.4, 1.4, 4.3, 4.3, 0.8, -3, -3]);
  const ly = kf(frame, F, [1.5, 1.5, 1.3, 1.3, 1.2, 1.2, 1.2]);
  const lz = kf(frame, F, [0, 0, -1.2, -1.2, 0, 0, 0]);

  if (frame >= 335 && frame < 430) {
    px += Math.sin(frame * 3.1) * 0.12;
    py += Math.cos(frame * 2.7) * 0.1;
  }
  
  camera.position.set(px, py, pz);
  camera.lookAt(lx, ly, lz);
  return null;
};

const Caption: React.FC<{ from: number; to: number; text: string }> = ({
  from,
  to,
  text,
}) => (
  <Sequence from={from} durationInFrames={to - from}>
    <AbsoluteFill
      style={{
        justifyContent: "flex-end",
        alignItems: "center",
        paddingBottom: 220,
      }}
    >
      <div
        style={{
          fontFamily: "Arial Black, Arial, sans-serif",
          fontSize: 68,
          fontWeight: 900,
          color: "white",
          textAlign: "center",
          padding: "0 60px",
          textShadow: "0 6px 0 #000, 0 0 20px rgba(0,0,0,0.6)",
        }}
      >
        {text}
      </div>
    </AbsoluteFill>
  </Sequence>
);

export const GeneratedVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  return (
    <AbsoluteFill style={{ background: "linear-gradient(#6ec6ff, #bfe9ff)" }}>
      <ThreeCanvas
        width={width}
        height={height}
        camera={{ fov: 45, position: [1.4, 3.5, 18] }}
      >
        <CameraRig frame={frame} />
        <ambientLight intensity={0.9} />
        <directionalLight position={[6, 12, 8]} intensity={1.3} />
        <Box p={[-8, 14, -20]} s={[3, 3, 1]} c="#fff176" emissive={0.8} />
        <Ground />
        <Tree />
        <StoneBlock frame={frame} />
        <Steve frame={frame} />
        <Creeper frame={frame} />
        <Gift frame={frame} />
        <Confetti frame={frame} />
      </ThreeCanvas>

      <Caption from={0} to={90} text="Steve lagi asik nambang ⛏️" />
      <Caption from={90} to={180} text="Tapi ada yang ngintip... 👀" />
      <Caption from={180} to={330} text="Creeper: *pura-pura jadi batu*" />
      <Caption from={330} to={480} text="HISSSSS... LARIIII!! 💨" />
      <Caption from={480} to={600} text="Ternyata cuma mau ngasih hadiah 🎁" />
    </AbsoluteFill>
  );
};