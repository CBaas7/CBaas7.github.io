"use client";

import SceneFrames, { useSceneDpr } from "./SceneFrames";
import { Canvas, useFrame } from "@react-three/fiber";
import { Component, type ReactNode, type RefObject, useEffect, useMemo, useRef } from "react";
import { CanvasTexture, SRGBColorSpace, type Group, type PerspectiveCamera } from "three";
import { lerp, segment } from "./assembly";

type Props = { still?: boolean; progressRef: RefObject<number>; onError: () => void };

class SceneErrorBoundary extends Component<{ children: ReactNode; onError: () => void }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch() { this.props.onError(); }
  render() { return this.state.failed ? null : this.props.children; }
}

const wall = "#30475e";
const rib = "#42607a";
const frame = "#64798b";
const dark = "#182735";

function Beam({ position, size, color = frame }: { position: [number, number, number]; size: [number, number, number]; color?: string }) {
  return <mesh position={position}><boxGeometry args={size} /><meshStandardMaterial color={color} metalness={0.38} roughness={0.52} /></mesh>;
}

function Forklift() {
  return <group>
    <Beam position={[0, 0.43, 0.24]} size={[1.3, 0.55, 1.65]} color="#8d754f" />
    <Beam position={[0, 0.86, 0.7]} size={[1.04, 0.44, 0.5]} color="#ae8d59" />
    {[-1, 1].map((side) => <group key={side}>
      {[-0.48, 0.56].map((z) => <mesh key={z} position={[side * 0.72, 0.34, z]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.32, 0.32, 0.15, 20]} /><meshStandardMaterial color="#151a1f" roughness={0.95} />
      </mesh>)}
      <Beam position={[side * 0.51, 1.45, 0.11]} size={[0.07, 1.45, 0.07]} color="#39434b" />
      <Beam position={[side * 0.51, 1.45, 0.95]} size={[0.07, 1.45, 0.07]} color="#39434b" />
      <Beam position={[side * 0.3, 1.09, -0.77]} size={[0.12, 1.85, 0.12]} color="#303a42" />
      <Beam position={[side * 0.31, 0.3, -1.18]} size={[0.12, 0.065, 1.55]} color="#81909a" />
    </group>)}
    <Beam position={[0, 2.14, 0.51]} size={[1.16, 0.08, 1.09]} color="#3d474e" />
    <Beam position={[0, 0.46, -0.77]} size={[0.74, 0.15, 0.12]} color="#677782" />
    <mesh position={[0, 1.15, 0.43]}><cylinderGeometry args={[0.22, 0.23, 0.12, 16]} /><meshStandardMaterial color="#242a30" /></mesh>
  </group>;
}

function Pallet() {
  return <group>
    {[-0.3, 0, 0.3].map((x) => <Beam key={x} position={[x, 0.08, 0]} size={[0.24, 0.12, 0.9]} color="#765c43" />)}
    <Beam position={[0, 0.18, 0]} size={[1.05, 0.09, 0.94]} color="#9a7958" />
    <Beam position={[-0.22, 0.53, 0]} size={[0.48, 0.58, 0.62]} color="#6e7780" />
    <Beam position={[0.27, 0.47, 0]} size={[0.45, 0.46, 0.66]} color="#8a9197" />
  </group>;
}

function SideMark() {
  const texture = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 1024;
    canvas.height = 384;
    const ctx = canvas.getContext("2d")!;
    ctx.textAlign = "center";
    ctx.fillStyle = "#f3f7ff";
    ctx.font = "bold 137px Arial";
    ctx.fillText("CONTAINER", 512, 153);
    ctx.fillStyle = "#e4c384";
    ctx.fillText("LOADER", 512, 301);
    const map = new CanvasTexture(canvas);
    map.colorSpace = SRGBColorSpace;
    return map;
  }, []);
  useEffect(() => () => texture.dispose(), [texture]);
  return <mesh position={[1.985, 1.2, 0]} rotation-y={Math.PI / 2}>
    <planeGeometry args={[3.95, 1.48]} />
    <meshBasicMaterial map={texture} transparent depthWrite={false} toneMapped={false} />
  </mesh>;
}

function ContainerModel({ progressRef, still }: Pick<Props, "progressRef" | "still">) {
  const doors = useRef<(Group | null)[]>([]);
  const forklift = useRef<Group>(null);
  const pallet = useRef<Group>(null);
  useFrame((state) => {
    const progress = progressRef.current;
    const open = segment(progress, 0.03, 0.19);
    if (doors.current[0]) doors.current[0].rotation.y = -1.42 * open;
    if (doors.current[1]) doors.current[1].rotation.y = 1.42 * open;
    const enter = segment(progress, 0.17, 0.73);
    const retreat = segment(progress, 0.77, 0.95);
    if (forklift.current) {
      forklift.current.position.z = lerp(5.2, 3.1, enter) + 2.6 * retreat;
      forklift.current.position.x = -3.2 * retreat;
    }
    if (pallet.current) pallet.current.position.z = lerp(3.8, 1.7, enter);
    const turn = segment(progress, 0.12, .89);
    const mobile = state.size.width < 700;
    const camera = state.camera as PerspectiveCamera;
    if (!still) {
      const narrow = Math.min(1, camera.aspect);
      // Frame the open doors and the retreating forklift on wide displays.
      const wide = segment(camera.aspect, 1, 1.5);
      // In portrait, follow the forklift as it reverses beyond the open doors.
      const follow = (1 - segment(camera.aspect, .8, 1)) * segment(progress, .55, .94);
      const distance = lerp(Math.max(14, 6.6 / narrow), 8.6 / narrow + 2.2 * wide, turn)
        + 5.9 * follow / narrow;
      const angle = lerp(.07, 1.42, turn) + .23 * follow;
      camera.position.set(Math.sin(angle) * distance, lerp(4.1, 2.45, turn), Math.cos(angle) * distance);
      camera.lookAt(0, 1.2 - .35 * wide * turn, lerp(1.6, 1.45 * wide, turn) + 2 * follow);
      return;
    }
    camera.position.set(lerp(mobile ? 0.7 : 1.1, mobile ? 5.1 : 7.2, turn), lerp(3.8, 3.7, turn), lerp(mobile ? 14.5 : 14, mobile ? 10.5 : 9.4, turn));
    camera.lookAt(mobile ? 0 : -0.8, 1.2, lerp(1.3, 0, turn));
  });

  return <group>
    {!still && <SideMark />}
    {/* Main shell and the corrugated steel panels. */}
    <Beam position={[0, 0.08, 0]} size={[3.72, 0.16, 4.35]} color="#283847" />
    <Beam position={[0, 2.32, 0]} size={[3.72, 0.16, 4.35]} color={wall} />
    <Beam position={[0, 1.2, -2.17]} size={[3.72, 2.25, 0.08]} color={wall} />
    {[-1, 1].map((side) => <group key={`side-${side}`}>
      <Beam position={[side * 1.84, 1.2, 0]} size={[0.08, 2.23, 4.38]} color={dark} />
      {Array.from({ length: 28 }, (_, index) => <Beam key={index} position={[side * 1.948, 1.2, -2.05 + index * 0.152]} size={[0.055, 2.04, 0.075]} color={index % 2 ? rib : wall} />)}
    </group>)}
    {Array.from({ length: 25 }, (_, index) => <Beam key={`roof-${index}`} position={[0, 2.355, -2.05 + index * 0.17]} size={[3.62, 0.025, 0.045]} color="#455d71" />)}

    {/* Corner posts, top and bottom rails, and ISO-style corner blocks. */}
    {[-1, 1].map((x) => [-1, 1].map((z) => <group key={`corner-${x}-${z}`}>
      <Beam position={[x * 1.88, 1.2, z * 2.2]} size={[0.17, 2.4, 0.17]} />
      {[0.08, 2.32].map((y) => <Beam key={y} position={[x * 1.88, y, z * 2.2]} size={[0.24, 0.16, 0.24]} color="#8797a2" />)}
    </group>))}
    {[-1, 1].map((y) => <group key={`rail-${y}`}>
      <Beam position={[0, y === 1 ? 2.32 : 0.08, 2.2]} size={[3.8, 0.12, 0.13]} />
      <Beam position={[0, y === 1 ? 2.32 : 0.08, -2.2]} size={[3.8, 0.12, 0.13]} />
      {[-1, 1].map((x) => <Beam key={x} position={[x * 1.88, y === 1 ? 2.32 : 0.08, 0]} size={[0.13, 0.12, 4.35]} />)}
    </group>)}

    {/* Two hinged doors with locking rods and handles. */}
    {[-1, 1].map((side, index) => <group key={`door-${side}`} ref={(node) => { doors.current[index] = node; }} position={[side * 1.86, 0, 2.23]}>
      <Beam position={[-side * 0.91, 1.2, 0]} size={[1.82, 2.15, 0.06]} color="#2b4257" />
      {Array.from({ length: 11 }, (_, row) => <Beam key={row} position={[-side * 0.91, 0.25 + row * 0.19, 0.045]} size={[1.7, 0.034, 0.025]} color={row % 2 ? rib : wall} />)}
      {[-0.55, 0.55].map((offset) => <group key={offset}>
        <mesh position={[-side * 0.91 + offset, 1.2, 0.09]}>
          <cylinderGeometry args={[0.018, 0.018, 2.13, 10]} />
          <meshStandardMaterial color="#a2adb3" metalness={0.85} roughness={0.28} />
        </mesh>
        {[0.21, 2.18].map((y) => <Beam key={y} position={[-side * 0.91 + offset, y, 0.11]} size={[0.15, 0.09, 0.08]} color="#8a969e" />)}
        <Beam position={[-side * 0.91 + offset + 0.09, 0.81, 0.14]} size={[0.19, 0.035, 0.07]} color="#a9b5b9" />
      </group>)}
      {[0.42, 1.25, 2.04].map((y) => <Beam key={y} position={[0, y, 0.08]} size={[0.12, 0.14, 0.18]} color="#9ba7ae" />)}
    </group>)}
    <group ref={forklift}><Forklift /></group>
    <group ref={pallet}><Pallet /></group>
  </group>;
}

export default function ContainerScene({ progressRef, onError, still }: Props) {
  const dpr = useSceneDpr();
  return <SceneErrorBoundary onError={onError}>
    <Canvas frameloop="demand" className="container-canvas" dpr={dpr} camera={{ position: [1.1, 3.8, 14], fov: 40 }} gl={{ antialias: true, powerPreference: "low-power" }}>
      <color attach="background" args={["#0d1622"]} />
      <ambientLight intensity={2.2} color="#bac8d7" />
      <directionalLight position={[5, 8, 6]} intensity={4.5} color="#e0edfb" />
      <directionalLight position={[-5, 3, -4]} intensity={2.1} color="#668fb8" />
      <pointLight position={[0, 4, 6]} intensity={7} distance={16} color="#bed6f1" />
      <mesh position={[0, -0.12, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[200, 200]} /><meshStandardMaterial color="#101a26" metalness={0.26} roughness={0.65} />
      </mesh>
      {!still && <SceneFrames />}
      <ContainerModel still={still} progressRef={progressRef} />
    </Canvas>
  </SceneErrorBoundary>;
}
