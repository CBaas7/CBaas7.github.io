"use client";

import SceneFrames, { useSceneDpr } from "./SceneFrames";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { RoundedBox, MeshReflectorMaterial, Environment as Studio, Lightformer } from "@react-three/drei";
import { Component, type ReactNode, type RefObject, useEffect, useMemo, useRef } from "react";
import { CanvasTexture, RepeatWrapping, SRGBColorSpace, type Group, MeshBasicMaterial, type PerspectiveCamera, type PointLight } from "three";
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

// Widths are in key units. The same layout drives the caps and their printed legends.
const keyboardRows = [
  "Esc 1 2 3 4 5 6 7 8 9 0 - = ⌫:1.6",
  "Tab:1.4 Q W E R T Y U I O P [ ] \\",
  "Caps:1.8 A S D F G H J K L ; ' Enter:1.8",
  "Shift:2.2 Z X C V B N M , . / Shift:2.2",
  "Ctrl Fn Alt Super:1.3 _:5 Alt Ctrl ← ↑ ↓ →"
];
const keys = keyboardRows.flatMap((row, i) => {
  const parts = row.split(" ").map(item => {
    const [label, units] = item.split(":");
    return { label, units: Number(units ?? 1) };
  });
  const unit = 3.34 / parts.reduce((sum, key) => sum + key.units, 0);
  let left = -1.67;
  return parts.map(({ label, units }) => {
    const width = units * unit;
    left += width;
    return { label, x: left - width / 2, z: -0.84 + i * 0.235, width: width - 0.022 };
  });
});

function surface(kind: "legends" | "concrete" | "metal") {
  const canvas = document.createElement("canvas");
  canvas.width = kind === "legends" ? 2048 : 512;
  canvas.height = kind === "legends" ? 768 : 512;
  const ctx = canvas.getContext("2d")!;
  if (kind === "legends") {
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = "#e3efff";
    for (const { label, x, z } of keys) {
      ctx.font = label.length > 1 ? "500 32px Arial" : "500 45px Arial";
      if (label !== "_") ctx.fillText(label, 1024 + x * 600, 384 + (z + 0.37) * 600);
    }
  } else {
    let seed = 75;
    const random = () => (seed = seed * 16807 % 2147483647) / 2147483647;
    const metal = kind === "metal";
    ctx.fillStyle = metal ? "#8895a4" : "#404856";
    ctx.fillRect(0, 0, 512, 512);
    for (let i = 0; i < (metal ? 5500 : 42000); i++) {
      ctx.fillStyle = random() > .5 ? "#ffffff14" : "#00000024";
      ctx.fillRect(random()*512, random()*512, metal ? random()*110 : 2, 1);
    }
    if (!metal) {
      ctx.strokeStyle = "#161d26";
      ctx.strokeRect(0,0,512,512);
      for (const x of [44,468]) for (const y of [44,468]) {
        ctx.beginPath();
        ctx.arc(x,y,3,0,Math.PI*2);
        ctx.fillStyle = "#242d39";
        ctx.fill();
      }
    }
  }
  const map = new CanvasTexture(canvas);
  map.colorSpace = SRGBColorSpace;
  map.anisotropy = 4;
  if (kind === "concrete") {
    map.wrapS = map.wrapT = RepeatWrapping;
    map.repeat.set(10,4);
  }
  return map;
}

function Keyboard() {
  const legends = useMemo(() => surface("legends"), []);
  const brushed = useMemo(() => surface("metal"), []);
  useEffect(() => () => { legends.dispose(); brushed.dispose(); }, [legends, brushed]);
  return <group>
    <RoundedBox args={[3.72, 0.07, 2.34]} radius={0.034} castShadow>
      <meshStandardMaterial map={brushed} metalness={0.7} roughness={0.36} />
    </RoundedBox>
    {keys.map(({x,z,width}, i) =>
      <RoundedBox key={i} args={[width, 0.027, 0.206]} radius={0.011} smoothness={2} position={[x, 0.05, z]}>
        <meshStandardMaterial color="#111720" roughness={0.56} />
      </RoundedBox>)}
    <mesh position={[0,0.064,-0.37]} rotation={[-Math.PI/2,0,0]}>
      <planeGeometry args={[2048/600,768/600]}/>
      <meshBasicMaterial map={legends} transparent depthWrite={false} toneMapped={false}/>
    </mesh>
    <RoundedBox args={[1.28, 0.009, 0.68]} radius={0.004} position={[0, 0.038, 0.68]}>
      <meshStandardMaterial color="#536173" metalness={0.55} roughness={0.41} />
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
    if (progress !== target) state.invalidate();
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
    const mobile = state.size.width / state.size.height < .85;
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
    const extraDistance = Math.max(0, .59 / camera.aspect - 1);
    camera.position.set(coordinate(0), coordinate(1), coordinate(2) + extraDistance * 5 * (1 - approach));
    camera.lookAt(0, lerp(lerp(2.15, 0.85, assembled), 1.95, front), lerp(0, -1.45, front));
  }, -1); // Update the timeline before the display reads it, even on a single frame.

  return <group ref={root} position={[0, 0.7, 0]}>
    <Chassis />
    <group ref={board}><Motherboard /></group>
    <group ref={battery}><Battery /></group>
    <group ref={cooling}><Cooling /></group>
    <group ref={keyboard}><Keyboard /></group>
    <group ref={display}><Display progressRef={timeline} contact={contact} /></group>
  </group>;
}

function Environment({ progressRef }: Pick<Props, "progressRef">) {
  const compact = useThree(state => state.size.width < 900);
  const strips = useMemo(() => new MeshBasicMaterial({ toneMapped: false }), []);
  const fill = useRef<PointLight>(null);
  useEffect(() => () => strips.dispose(), [strips]);
  useFrame(() => {
    const progress = progressRef.current;
    const power = .36 + .42 * segment(progress, 0, .55)
      + .22 * segment(progress, ...ASSEMBLY.opening) - .65 * segment(progress, ...ASSEMBLY.camera);
    strips.color.set("#dceeff").multiplyScalar(power);
    if (fill.current) fill.current.intensity = 6 + 16 * power;
  });
  const concrete = useMemo(() => surface("concrete"), []);
  useEffect(() => () => concrete.dispose(), [concrete]);
  return <group>
    <Studio frames={1} resolution={128}>
      <Lightformer position={[0,5,0]} rotation={[Math.PI/2,0,0]} scale={[8,3,1]} intensity={1.4} />
      {[-1,1].map(side => <Lightformer key={side} position={[side*5,2,0]} rotation={[0,-side*Math.PI/2,0]} scale={[1,6,1]} color="#c2dbff" intensity={3} />)}
    </Studio>
    <color attach="background" args={["#080a0d"]} />
    <fog attach="fog" args={["#0c1421", 10, 31]} />
    <hemisphereLight args={["#d7e5f7", "#1c2633", 2.1]} />
    <ambientLight intensity={1.1} color="#b7c8dc" />
    <directionalLight position={[5, 9, 6]} intensity={4.5} color="#e7f2ff" castShadow shadow-normalBias={0.018} shadow-radius={4} shadow-mapSize={[1024, 1024]} />
    <pointLight position={[-4, 4, 3]} intensity={14} distance={12} color="#8db9eb" />
    <pointLight ref={fill} position={[0, 5, 5]} intensity={20} distance={11} color="#e4f0ff" />
    <pointLight position={[4, 3, -3]} intensity={6} distance={12} color="#a7c7f1" />
    <mesh position={[0, -0.075, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
      <planeGeometry args={[32, 32]} />
      {compact ? <meshStandardMaterial map={concrete} color="#576174" metalness={.36} roughness={.48} /> : <MeshReflectorMaterial map={concrete} color="#576174" metalness={0.36} roughness={0.48} resolution={256} blur={[250, 90]} mixBlur={0.7} mixStrength={0.85} mirror={0.24} depthScale={0} />}
    </mesh>
    <mesh position={[0, 3.2, -13]} receiveShadow>
      <boxGeometry args={[19, 6.6, .4]} />
      <meshStandardMaterial map={concrete} color="#788697" roughness={.95} />
    </mesh>
    {[-1, 1].map(side => <group key={side} scale={[side, 1, 1]}>
      <mesh position={[9, 3.2, 0]} rotation-y={-Math.PI / 2} receiveShadow>
        <boxGeometry args={[27, 6.6, .4]} />
        <meshStandardMaterial map={concrete} roughness={.93} />
      </mesh>
      {/* Recessed plinth and guide light along the entire side wall. */}
      <mesh position={[8.4, .18, 0]}>
        <boxGeometry args={[.9, .5, 26]} />
        <meshStandardMaterial color="#111822" />
      </mesh>
      <mesh position={[7.93, .32, 0]} material={strips}>
        <boxGeometry args={[.025, .025, 26]} />
      </mesh>
      <mesh position={[5.2, -.068, 0]} material={strips}>
        <boxGeometry args={[.018, .008, 25]} />
      </mesh>
      <mesh position={[5.5, 3.2, -12.1]}>
        <boxGeometry args={[6.5, 6.6, 1]} />
        <meshStandardMaterial color="#1c2531" />
      </mesh>
    </group>)}
    {[-10, -6, -2, 2, 6, 10].map(z => <group key={z} position={[0, 0, z]}>
      {[-1, 1].map(side => <group key={side} position={[side * 7.65, 3.2, 0]}>
        <RoundedBox args={[1.8, 6.6, 1.35]} radius={.045} smoothness={1} receiveShadow>
          <meshStandardMaterial color="#293342" roughness={.82} />
        </RoundedBox>
        <mesh position={[-side * .91, 0, .32]}>
          <boxGeometry args={[.04, 6.4, .26]} />
          <meshStandardMaterial color="#080d16" />
        </mesh>
        <mesh position={[-side * .94, 0, .32]} material={strips}>
          <boxGeometry args={[.025, 6.15, .043]} />
        </mesh>
      </group>)}
      <mesh position={[0, 6.12, 0]}>
        <boxGeometry args={[17.5, .56, 1.35]} />
        <meshStandardMaterial color="#252e3b" />
      </mesh>
      <mesh position={[0, 5.83, .32]} material={strips}>
        <boxGeometry args={[13.5, .024, .043]} />
      </mesh>
    </group>)}
    <mesh position={[0, 6.65, 0]}>
      <boxGeometry args={[19, .6, 27]} />
      <meshStandardMaterial color="#101721" />
    </mesh>
  </group>;
}

export default function LaptopScene({ progressRef, active, onError, contact }: Props) {
  const dpr = useSceneDpr();
  return <SceneErrorBoundary onError={onError}>
    <Canvas className="scene-canvas" shadows dpr={dpr} frameloop={active ? "demand" : "never"} camera={{ position: [5.5, 3.45, 7.5], fov: 40 }} gl={{ antialias: true, powerPreference: "high-performance" }} onCreated={({ gl }) => gl.domElement.addEventListener("webglcontextlost", () => { if (gl.domElement.isConnected) onError(); }, { once: true })}>
      {active && <SceneFrames />}
      <Environment progressRef={progressRef} />
      <LaptopModel progressRef={progressRef} contact={contact} />
    </Canvas>
  </SceneErrorBoundary>;
}
