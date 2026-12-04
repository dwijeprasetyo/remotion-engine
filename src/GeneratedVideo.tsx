import React, {useMemo} from "react";
import {
  AbsoluteFill,
  Composition,
  registerRoot,
  interpolate,
  random,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {ThreeCanvas} from "@remotion/three";
import {useThree} from "@react-three/fiber";
import * as THREE from "three";
import {loadFont} from "@remotion/google-fonts/PressStart2P";

const {fontFamily} = loadFont();

// ---------- Tekstur pixel procedural ----------
const makeTexture = (
  palette: string[],
  seed: string,
  opts?: {topRows?: number; topPalette?: string[]; specks?: string[]}
) => {
  const size = 16;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d")!;
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const useTop = opts?.topRows && opts.topPalette && y < opts.topRows;
      const pal = useTop ? opts!.topPalette! : palette;
      let color = pal[Math.floor(random(`${seed}-${x}-${y}`) * pal.length)];
      if (opts?.specks && random(`${seed}-s-${x}-${y}`) > 0.9) {
        color =
          opts.specks[
            Math.floor(random(`${seed}-sp-${x}-${y}`) * opts.specks.length)
          ];
      }
      ctx.fillStyle = color;
      ctx.fillRect(x, y, 1, 1);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.magFilter = THREE.NearestFilter;
  tex.minFilter = THREE.NearestFilter;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
};

const mat = (map: THREE.Texture) => new THREE.MeshStandardMaterial({map});

// ---------- Kamera ----------
const CameraRig: React.FC = () => {
  const {camera} = useThree();
  camera.lookAt(0, 1.2, 0);
  return null;
};

// ---------- Terrain ----------
const GRID = 11;

const heightAt = (x: number, z: number) => {
  if (Math.abs(x) <= 1 && Math.abs(z) <= 1) return 0; // area datar untuk Steve
  return Math.sin(x * 1.3) + Math.cos(z * 1.1) > 0.6 ? 1 : 0;
};

const Terrain: React.FC = () => {
  const {grassMats, dirtMat, geo} = useMemo(() => {
    const dirtPal = ["#866043", "#79553a", "#6b4a31", "#8d6948"];
    const grassPal = ["#5da23a", "#4f9230", "#6bb344", "#57993a"];
    const side = makeTexture(dirtPal, "side", {
      topRows: 3,
      topPalette: grassPal,
    });
    const top = makeTexture(grassPal, "top");
    const dirt = makeTexture(dirtPal, "dirt");
    return {
      grassMats: [
        mat(side),
        mat(side),
        mat(top),
        mat(dirt),
        mat(side),
        mat(side),
      ],
      dirtMat: mat(dirt),
      geo: new THREE.BoxGeometry(1, 1, 1),
    };
  }, []);

  const blocks: React.ReactNode[] = [];
  const half = Math.floor(GRID / 2);
  for (let x = -half; x <= half; x++) {
    for (let z = -half; z <= half; z++) {
      const h = heightAt(x, z);
      blocks.push(
        <mesh
          key={`g-${x}-${z}`}
          geometry={geo}
          material={grassMats}
          position={[x, -0.5 + h, z]}
        />
      );
      if (h > 0) {
        blocks.push(
          <mesh
            key={`d-${x}-${z}`}
            geometry={geo}
            material={dirtMat}
            position={[x, -0.5, z]}
          />
        );
      }
      // lapisan tanah di bawah
      blocks.push(
        <mesh
          key={`u-${x}-${z}`}
          geometry={geo}
          material={dirtMat}
          position={[x, -1.5, z]}
        />
      );
    }
  }
  return <group>{blocks}</group>;
};

// ---------- Karakter ala Steve ----------
const Steve: React.FC<{frame: number}> = ({frame}) => {
  const swing = Math.sin(frame * 0.3) * 0.7;
  const bob = Math.abs(Math.sin(frame * 0.3)) * 0.04;

  const m = useMemo(
    () => ({
      skin: new THREE.MeshStandardMaterial({color: "#c58c63"}),
      hair: new THREE.MeshStandardMaterial({color: "#3b2a1a"}),
      shirt: new THREE.MeshStandardMaterial({color: "#00a8a8"}),
      pants: new THREE.MeshStandardMaterial({color: "#3b3b9c"}),
      white: new THREE.MeshStandardMaterial({color: "#ffffff"}),
      eye: new THREE.MeshStandardMaterial({color: "#4a3fb0"}),
    }),
    []
  );

  return (
    <group position={[0, bob, 0]} scale={0.9}>
      {/* Kepala */}
      <group position={[0, 1.75, 0]}>
        <mesh material={m.skin}>
          <boxGeometry args={[0.5, 0.5, 0.5]} />
        </mesh>
        <mesh material={m.hair} position={[0, 0.2, -0.01]}>
          <boxGeometry args={[0.52, 0.12, 0.52]} />
        </mesh>
        {/* Mata */}
        {[-0.12, 0.12].map((ex) => (
          <group key={ex} position={[ex, 0.03, 0.26]}>
            <mesh material={m.white}>
              <boxGeometry args={[0.1, 0.07, 0.01]} />
            </mesh>
            <mesh material={m.eye} position={[ex > 0 ? -0.02 : 0.02, 0, 0.006]}>
              <boxGeometry args={[0.05, 0.07, 0.01]} />
            </mesh>
          </group>
        ))}
      </group>
      {/* Badan */}
      <mesh material={m.shirt} position={[0, 1.125, 0]}>
        <boxGeometry args={[0.5, 0.75, 0.25]} />
      </mesh>
      {/* Lengan */}
      {[-1, 1].map((s) => (
        <group
          key={`arm${s}`}
          position={[s * 0.375, 1.5, 0]}
          rotation={[swing * -s, 0, 0]}
        >
          <mesh material={m.skin} position={[0, -0.375, 0]}>
            <boxGeometry args={[0.25, 0.75, 0.25]} />
          </mesh>
        </group>
      ))}
      {/* Kaki */}
      {[-1, 1].map((s) => (
        <group
          key={`leg${s}`}
          position={[s * 0.125, 0.75, 0]}
          rotation={[swing * s, 0, 0]}
        >
          <mesh material={m.pants} position={[0, -0.375, 0]}>
            <boxGeometry args={[0.25, 0.75, 0.25]} />
          </mesh>
        </group>
      ))}
    </group>
  );
};

// ---------- Blok ore melayang ----------
const FloatingOre: React.FC<{
  frame: number;
  position: [number, number, number];
  speck: string[];
  seed: string;
}> = ({frame, position, speck, seed}) => {
  const {mats, geo} = useMemo(() => {
    const tex = makeTexture(["#7d7d7d", "#8a8a8a", "#6e6e6e", "#777777"], seed, {
      specks: speck,
    });
    return {mats: mat(tex), geo: new THREE.BoxGeometry(1, 1, 1)};
  }, [seed, speck]);

  const phase = position[0] * 2;
  return (
    <mesh
      geometry={geo}
      material={mats}
      position={[
        position[0],
        position[1] + Math.sin(frame * 0.07 + phase) * 0.3,
        position[2],
      ]}
      rotation={[frame * 0.02, frame * 0.03, 0]}
      scale={0.6}
    />
  );
};

// ---------- Awan blok ----------
const Cloud: React.FC<{frame: number; y: number; z: number; offset: number}> = ({
  frame,
  y,
  z,
  offset,
}) => {
  const x = ((frame * 0.03 + offset) % 24) - 12;
  const mt = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#ffffff",
        transparent: true,
        opacity: 0.9,
      }),
    []
  );
  return (
    <group position={[x, y, z]}>
      {[
        [0, 0, 0, 3, 0.6, 1.6],
        [0.6, 0.5, 0, 1.8, 0.5, 1.2],
      ].map(([px, py, pz, sx, sy, sz], i) => (
        <mesh key={i} material={mt} position={[px, py, pz]}>
          <boxGeometry args={[sx, sy, sz]} />
        </mesh>
      ))}
    </group>
  );
};

// ---------- Scene utama ----------
export const MinecraftScene: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps, width, height, durationInFrames} = useVideoConfig();

  const worldRotation = frame * 0.012;
  const intro = spring({frame, fps, config: {damping: 12}});
  const outro = interpolate(
    frame,
    [durationInFrames - 15, durationInFrames],
    [1, 0],
    {extrapolateLeft: "clamp"}
  );

  const titleSpring = spring({frame: frame - 10, fps, config: {damping: 10}});
  const subSpring = spring({frame: frame - 35, fps, config: {damping: 12}});

  const pixelShadow = "4px 4px 0 #3a3a3a, 8px 8px 0 rgba(0,0,0,0.25)";

  return (
    <AbsoluteFill
      style={{
        background: "linear-gradient(#6fb7ff 0%, #a9d8ff 60%, #d9efff 100%)",
        opacity: outro,
      }}
    >
      <ThreeCanvas
        width={width}
        height={height}
        camera={{position: [0, 6, 11], fov: 50}}
      >
        <CameraRig />
        <ambientLight intensity={1.1} />
        <directionalLight position={[6, 10, 6]} intensity={1.6} />

        <group rotation={[0, worldRotation, 0]} scale={intro}>
          <Terrain />
          <Steve frame={frame} />
          <FloatingOre
            frame={frame}
            position={[-3.2, 2.6, 1]}
            speck={["#4aedd9", "#2bc4b0"]}
            seed="diamond"
          />
          <FloatingOre
            frame={frame}
            position={[3.4, 3.2, -1.5]}
            speck={["#f5d442", "#e0b800"]}
            seed="gold"
          />
          <FloatingOre
            frame={frame}
            position={[0.5, 4, -3.5]}
            speck={["#d83232", "#a82020"]}
            seed="redstone"
          />
        </group>

        <Cloud frame={frame} y={7} z={-4} offset={0} />
        <Cloud frame={frame} y={8.5} z={-8} offset={12} />
      </ThreeCanvas>

      {/* Teks overlay */}
      <AbsoluteFill
        style={{
          alignItems: "center",
          justifyContent: "flex-start",
          paddingTop: 170,
          fontFamily,
          textAlign: "center",
        }}
      >
        <div
          style={{
            fontSize: 84,
            color: "#fff",
            textShadow: pixelShadow,
            lineHeight: 1.3,
            transform: `scale(${titleSpring})`,
          }}
        >
          MINECRAFT
          <br />
          <span style={{color: "#ffd84a"}}>STYLE</span>
        </div>
      </AbsoluteFill>

      <AbsoluteFill
        style={{
          alignItems: "center",
          justifyContent: "flex-end",
          paddingBottom: 260,
          fontFamily,
        }}
      >
        <div
          style={{
            fontSize: 38,
            color: "#fff",
            textShadow: "3px 3px 0 #3a3a3a",
            opacity: subSpring,
            transform: `translateY(${(1 - subSpring) * 60}px)`,
          }}
        >
          Follow untuk lanjutannya!
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ---------- Registrasi komposisi ----------
export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="MinecraftTikTok"
      component={MinecraftScene}
      durationInFrames={300} // 10 detik @ 30 fps
      fps={30}
      width={1080}
      height={1920}
    />
  );
};

registerRoot(RemotionRoot);