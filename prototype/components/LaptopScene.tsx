"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { RoundedBox, MeshReflectorMaterial } from "@react-three/drei";
import { Component, type ReactNode, type RefObject, useEffect, useMemo, useRef } from "react";
import { CanvasTexture, SRGBColorSpace, type Group, type MeshBasicMaterial, type PerspectiveCamera, type PointLight } from "three";
import { ASSEMBLY, lerp, segment } from "./assembly";

type Props = { contact?: boolean; progressRef: RefObject<number>; active: boolean; onError: () => void };

class SceneErrorBoundary extends Component<{ children: ReactNode; onError: () => void }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch() { this.props.onError(); }
  render() { return this.state.failed ? null : this.props.children; }
}

const metal = "#3b4653";
const edge = "#8995a4";
const circuit = "#173535";

function Chassis() {
  return (
    <group>
      <RoundedBox args={[3.9, 0.17, 2.55]} radius={0.07} smoothness={3} position={[0, 0, 0]} castShadow receiveShadow>
        <meshStandardMaterial color={metal} metalness={0.48} roughness={0.38} />
      </RoundedBox>
      <RoundedBox args={[3.66, 0.025, 2.31]} radius={0.04} smoothness={2} position={[0, 0.099, 0]} receiveShadow>
        <meshStandardMaterial color="#0d131b" metalness={0.38} roughness={0.7} />
      </RoundedBox>
      {[-1.76, 1.76].map((x) => <mesh key={x} position={[x, 0.115, 0.1]}>
        <boxGeometry args={[0.012, 0.018, 2.1]} /><meshStandardMaterial color={edge} metalness={0.8} roughness={0.3} />
      </mesh>)}
      {[-1.83, 1.83].map((x) => [-1.12, 1.12].map((z) => <mesh key={`${x}-${z}`} position={[x, 0.105, z]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.025, 12]} /><meshStandardMaterial color="#9ba7b5" metalness={0.95} roughness={0.25} />
      </mesh>))}
      <mesh position={[0, 0.04, 1.28]}><boxGeometry args={[3.42, 0.075, 0.035]} /><meshStandardMaterial color="#707b89" metalness={0.9} roughness={0.24} /></mesh>
    </group>
  );
}

function Motherboard() {
  return <group>
    <RoundedBox args={[2.85, 0.045, 1.52]} radius={0.05} position={[0, 0, -0.3]} castShadow>
      <meshStandardMaterial color={circuit} metalness={0.18} roughness={0.7} />
    </RoundedBox>
    {Array.from({ length: 10 }, (_, i) => <mesh key={i} position={[-1.23 + i * 0.27, 0.028, -0.82 + (i % 3) * 0.25]}>
      <boxGeometry args={[0.18, 0.025, 0.018]} /><meshStandardMaterial color="#779b83" metalness={0.7} roughness={0.4} />
    </mesh>)}
    <RoundedBox args={[0.62, 0.095, 0.62]} radius={0.035} position={[0.08, 0.08, -0.29]} castShadow>
      <meshStandardMaterial color="#a1a8ad" metalness={0.84} roughness={0.24} />
    </RoundedBox>
    <RoundedBox args={[0.4, 0.02, 0.4]} radius={0.02} position={[0.08, 0.14, -0.29]}>
      <meshStandardMaterial color="#29313a" metalness={0.55} roughness={0.45} />
    </RoundedBox>
    {[-0.55, -0.77].map((x) => <RoundedBox key={x} args={[0.11, 0.07, 0.6]} radius={0.01} position={[x, 0.07, -0.22]} castShadow>
      <meshStandardMaterial color="#111820" metalness={0.3} roughness={0.6} />
    </RoundedBox>)}
  </group>;
}

function Battery() {
  return <group>
    {[-0.91, -0.3, 0.31, 0.92].map((x) => <RoundedBox key={x} args={[0.56, 0.11, 0.64]} radius={0.07} position={[x, 0.03, 0.62]} castShadow>
      <meshStandardMaterial color="#252d39" metalness={0.34} roughness={0.56} />
    </RoundedBox>)}
    <mesh position={[0, 0.095, 0.62]}><boxGeometry args={[2.96, 0.01, 0.025]} /><meshStandardMaterial color="#748393" metalness={0.8} roughness={0.35} /></mesh>
  </group>;
}

function Cooling() {
  return <group>
    {[-1.02, 1.02].map((x) => <group key={x} position={[x, 0.03, -0.67]}>
      <mesh castShadow><cylinderGeometry args={[0.31, 0.31, 0.055, 32]} /><meshStandardMaterial color="#10161d" metalness={0.53} roughness={0.47} /></mesh>
      {Array.from({ length: 9 }, (_, i) => {
        const angle = (i / 9) * Math.PI * 2;
        return <mesh key={i} rotation={[0, angle, 0]} position={[Math.sin(angle) * 0.14, 0.045, Math.cos(angle) * 0.14]}>
        <boxGeometry args={[0.08, 0.012, 0.22]} /><meshStandardMaterial color="#697581" metalness={0.75} roughness={0.37} />
      </mesh>;
      })}
      <mesh position={[0, 0.055, 0]}><cylinderGeometry args={[0.07, 0.07, 0.03, 20]} /><meshStandardMaterial color="#202b35" metalness={0.65} roughness={0.4} /></mesh>
    </group>)}
    <mesh position={[0, 0.1, -0.87]}><boxGeometry args={[2.6, 0.035, 0.05]} /><meshStandardMaterial color="#a5784b" metalness={0.76} roughness={0.35} /></mesh>
  </group>;
}

function Keyboard() {
  return <group>
    <RoundedBox args={[3.65, 0.07, 2.28]} radius={0.045} position={[0, 0, 0]} castShadow>
      <meshStandardMaterial color="#46505d" metalness={0.42} roughness={0.44} />
    </RoundedBox>
    {Array.from({ length: 5 }, (_, row) => Array.from({ length: 14 }, (_, col) => {
      const x = -1.57 + col * 0.24;
      const z = -0.79 + row * 0.22;
      return <RoundedBox key={`${row}-${col}`} args={[0.2, 0.024, 0.17]} radius={0.012} position={[x, 0.05, z]} castShadow>
        <meshStandardMaterial color="#0b1017" metalness={0.22} roughness={0.72} />
      </RoundedBox>;
    }))}
    <RoundedBox args={[1.05, 0.009, 0.49]} radius={0.018} position={[0, 0.045, 0.83]}>
      <meshStandardMaterial color="#313a44" metalness={0.58} roughness={0.39} />
    </RoundedBox>
  </group>;
}

function makeScreenTexture(contact: boolean) {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 576;
  const context = canvas.getContext("2d");
  if (!context) throw new Error("Schermtextuur kon niet worden gemaakt");

  const glow = context.createRadialGradient(512, 265, 40, 512, 285, 600);
  glow.addColorStop(0, "#183457");
  glow.addColorStop(0.55, "#0b172a");
  glow.addColorStop(1, "#040811");
  context.fillStyle = glow;
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.strokeStyle = "rgba(157, 188, 219, 0.18)";
  context.lineWidth = 2;
  context.beginPath();
  context.moveTo(348, 386);
  context.lineTo(676, 386);
  context.stroke();
  context.fillStyle = "#f2f4f8";
  context.font = "700 83px Arial, sans-serif";
  context.textAlign = "center";
  if (contact) {
    context.font = "700 78px Arial, sans-serif";
    context.fillText("Laten we samen", 512, 228);
    context.fillStyle = "#e4c384";
    context.fillText("iets bouwen.", 512, 310);

  } else {
    context.fillText("CALVIN BAAS", 512, 278, 910);
  }
  context.fillStyle = "#a4b1c2";
  context.font = "600 26px Arial, sans-serif";
  if (contact) context.fillText("CALVIN BAAS", 512, 444);
  else context.fillText("SOFTWARE DEVELOPER", 512, 344);

  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

function Display({ progressRef, contact = false }: Pick<Props, "progressRef" | "contact">) {
  const texture = useMemo(() => makeScreenTexture(contact), [contact]);
  const screenMaterial = useRef<MeshBasicMaterial>(null);
  const screenLight = useRef<PointLight>(null);
  useEffect(() => () => texture.dispose(), [texture]);
  useFrame(() => {
    const power = segment(progressRef.current, ...ASSEMBLY.power);
    if (screenMaterial.current) screenMaterial.current.opacity = power;
    if (screenLight.current) screenLight.current.intensity = power * 2.4;
  });

  return <group>
    <mesh rotation={[0, 0, Math.PI / 2]} position={[0, 0, 0]}><cylinderGeometry args={[0.065, 0.065, 3.48, 16]} /><meshStandardMaterial color="#515d69" metalness={0.86} roughness={0.27} /></mesh>
    <RoundedBox args={[3.83, 2.27, 0.1]} radius={0.065} position={[0, 1.15, -0.035]} castShadow>
      <meshStandardMaterial color="#3d4753" metalness={0.5} roughness={0.4} />
    </RoundedBox>
    <mesh position={[0, 1.15, 0.023]}><planeGeometry args={[3.5, 1.96]} /><meshStandardMaterial color="#080d14" metalness={0.22} roughness={0.43} /></mesh>
    <mesh position={[0, 1.15, 0.029]}><planeGeometry args={[3.5, 1.96]} /><meshBasicMaterial ref={screenMaterial} map={texture} transparent opacity={0} toneMapped={false} /></mesh>
    <pointLight ref={screenLight} position={[0, 1.15, 0.35]} color="#8dbbf7" intensity={0} distance={3.5} />
    <mesh position={[0, 2.22, 0.025]}><sphereGeometry args={[0.018, 10, 10]} /><meshStandardMaterial color="#738393" /></mesh>
  </group>;
}

function LaptopModel({ progressRef, contact = false }: Pick<Props, "progressRef" | "contact">) {
  const board = useRef<Group>(null);
  const battery = useRef<Group>(null);
  const cooling = useRef<Group>(null);
  const keyboard = useRef<Group>(null);
  const display = useRef<Group>(null);
  const root = useRef<Group>(null);

  const rendered = useRef<number | null>(null);
  const timeline = useRef(0);
  useFrame((state, delta) => {
    const target = progressRef.current;
    const previous = rendered.current ?? target;
    const progress = Math.abs(target - previous) < 0.0001
      ? target : lerp(previous, target, 1 - Math.exp(-18 * delta));
    rendered.current = timeline.current = progress;
    const b = segment(progress, ...ASSEMBLY.board);
    const ba = segment(progress, ...ASSEMBLY.battery);
    const c = segment(progress, ...ASSEMBLY.cooling);
    const k = segment(progress, ...ASSEMBLY.keyboard);
    const d = segment(progress, ...ASSEMBLY.display);
    if (board.current) { board.current.position.set(lerp(-0.7, 0, b), lerp(1.35, 0, b), lerp(-0.5, 0, b)); board.current.rotation.y = lerp(-0.16, 0, b); }
    if (battery.current) { battery.current.position.set(lerp(0.65, 0, ba), lerp(1.8, 0, ba), lerp(0.5, 0, ba)); battery.current.rotation.y = lerp(0.2, 0, ba); }
    if (cooling.current) { cooling.current.position.set(lerp(-0.25, 0, c), lerp(2.2, 0, c), lerp(-0.6, 0, c)); }
    if (keyboard.current) { keyboard.current.position.y = lerp(2.95, 0.23, k); keyboard.current.rotation.z = lerp(-0.08, 0, k); }
    const opening = segment(progress, ...ASSEMBLY.opening);
    if (display.current) {
      // Keep the glass clear of the keys until the hinge is seated.
      display.current.position.set(0, lerp(3.55, 0.34, d), lerp(-1.85, -1.2, d));
      display.current.rotation.x = lerp(Math.PI / 2, -0.23, opening);
    }
    if (root.current) root.current.rotation.y = lerp(-0.16, 0, segment(progress, 0, 0.74));
    const mobile = state.size.width < 600;
    const camera = state.camera as PerspectiveCamera;
    const targetFov = mobile ? 52 : 40;
    if (camera.fov !== targetFov) {
      camera.fov = targetFov;
      camera.updateProjectionMatrix();
    }
    const assembled = segment(progress, 0, 0.55);
    const front = segment(progress, 0.55, 0.85);
    const approach = segment(progress, ...ASSEMBLY.camera);
    const initial = mobile ? [6.3, 4.6, 11.6] : [6.7, 4.8, 10.3];
    const docked = mobile ? [4.2, 3.25, 8.8] : [4.7, 3.2, 7.1];
    const facing = mobile ? [0.35, 2.25, 6.5] : [0.55, 2.2, 5.2];
    const near = mobile ? [0, 1.95, 0.05] : [0, 1.95, -0.35];
    const coordinate = (index: number) => lerp(lerp(lerp(initial[index], docked[index], assembled), facing[index], front), near[index], approach);
    camera.position.set(coordinate(0), coordinate(1), coordinate(2));
    camera.lookAt(0, lerp(lerp(2.15, 0.85, assembled), 1.95, front), lerp(0, -1.45, front));
  });

  return <group ref={root} position={[0, 0.7, 0]}>
    <Chassis />
    <group ref={board}><Motherboard /></group>
    <group ref={battery}><Battery /></group>
    <group ref={cooling}><Cooling /></group>
    <group ref={keyboard}><Keyboard /></group>
    <group ref={display}><Display progressRef={timeline} contact={contact} /></group>
  </group>;
}

function Environment() {
  return <group>
    <color attach="background" args={["#080a0d"]} />
    <fog attach="fog" args={["#080a0d", 13, 35]} />
    <hemisphereLight args={["#d7e5f7", "#1c2633", 2.1]} />
    <ambientLight intensity={1.1} color="#b7c8dc" />
    <directionalLight position={[5, 9, 6]} intensity={4.5} color="#e7f2ff" castShadow shadow-mapSize={[1024, 1024]} />
    <pointLight position={[-4, 4, 3]} intensity={14} distance={12} color="#8db9eb" />
    <pointLight position={[0, 5, 5]} intensity={20} distance={11} color="#e4f0ff" />
    <pointLight position={[4, 3, -3]} intensity={6} distance={12} color="#a7c7f1" />
    <mesh position={[0, -0.075, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
      <planeGeometry args={[80, 80]} />
      <MeshReflectorMaterial color="#121820" metalness={0.45} roughness={0.62} resolution={256} blur={[250, 90]} mixBlur={0.7} mixStrength={0.22} mirror={0.15} depthScale={0} />
    </mesh>
    <mesh position={[0, 0, -12]}><boxGeometry args={[30, 11, 0.3]} /><meshStandardMaterial color="#171c23" roughness={0.94} /></mesh>
    {[-1, 1].map((side) => [0, 1, 2].map((depth) => {
      const x = side * (4.4 + depth * 1.9);
      const z = -3.2 - depth * 2.6;
      return <group key={`${side}-${depth}`}>
        <mesh position={[x, 3, z]} castShadow receiveShadow><boxGeometry args={[0.98, 6, 1.15]} /><meshStandardMaterial color={depth % 2 ? "#20262e" : "#252b33"} roughness={0.95} /></mesh>
        <mesh position={[x - side * 0.55, 3, z + 0.58]}><boxGeometry args={[0.035, 5.85, 0.05]} /><meshBasicMaterial color="#b9d1ee" toneMapped={false} /></mesh>
        <pointLight position={[x - side * 0.58, 2.7, z + 0.7]} intensity={1.8} distance={3.2} color="#9fc8f5" />
      </group>;
    }))}
    <mesh position={[0, 6.2, -5]}><boxGeometry args={[22, 0.65, 14]} /><meshStandardMaterial color="#11161c" roughness={0.92} /></mesh>
  </group>;
}

export default function LaptopScene({ progressRef, active, onError, contact }: Props) {
  return <SceneErrorBoundary onError={onError}>
    <Canvas className="scene-canvas" shadows dpr={[1, 1.5]} frameloop={active ? "always" : "never"} camera={{ position: [5.5, 3.45, 7.5], fov: 40 }} gl={{ antialias: true, powerPreference: "high-performance" }} onCreated={({ gl }) => gl.domElement.addEventListener("webglcontextlost", onError, { once: true })}>
      <Environment />
      <LaptopModel progressRef={progressRef} contact={contact} />
    </Canvas>
  </SceneErrorBoundary>;
}
