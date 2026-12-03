"use client";
/* eslint-disable react-hooks/immutability, react-hooks/refs -- React Three Fiber mutates three.js objects inside useFrame by design; that is the documented way to animate without re-rendering. */

import { Suspense, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { Canvas, useFrame, useThree, type ThreeEvent } from "@react-three/fiber";
import { Environment, Html, Lightformer, RoundedBox, Sparkles, Stars, useCursor, useTexture } from "@react-three/drei";
import { Bloom, EffectComposer, Noise, SMAA, Vignette } from "@react-three/postprocessing";
import { Color, Group, PerspectiveCamera, InstancedMesh, MathUtils, Mesh, MeshBasicMaterial, Object3D, RepeatWrapping, Vector3, type SpotLight, type DirectionalLight } from "three";
import { STATIONS, type Station } from "./stations";
import { Avatar, avatarState } from "./avatar";
import { canvasTexture, cardTexture, CODE_LENGTH, drawScreen, floorTexture, neonTexture, spineTexture } from "./textures";
import { EXPERIENCE } from "@/content/experience";
import { PROFILE } from "@/content/profile";

const C = { wallBack: "#222a3d", wallLeft: "#283047", wood: "#6b4631", woodDark: "#3d2a1f", ink: "#16191f", cream: "#e9e1d2", orange: "#e07a4f", brass: "#b8925a", night: "#07090f" };
const FOV = 26;
const SKILLS = ["React", "Next.js", "Vue 3", "TypeScript", "React Native", "Django", "Node.js", "REST APIs", "PostgreSQL", "GraphQL", "Tailwind", "shadcn/ui", "Turborepo", "Docker", "CI/CD", "Copilot", "Claude", "Rails", "LangChain"];
const SPINES = [["#2e3a55", "#d8c49a"], ["#5c2b28", "#d8c49a"], ["#3b4a36", "#d8c49a"], ["#cbb995", "#2a2420"], ["#23262d", "#c9a66b"], ["#6b5a45", "#efe6d3"], ["#7a3f2c", "#efe6d3"]];

// Shared pointer-drag state: a drag must not count as a click on an object.
const drag = { active: false, moved: 0, yaw: 0, x: 0 };

type Props = { station: Station; go: (s: Station) => void; motion: boolean; active: boolean; onReady: () => void; screen: ReactNode };

export default function Scene({ station, go, motion, active, onReady, screen }: Props) {
  const [lampOn, setLampOn] = useState(true);
  return (
    <Canvas
      shadows="soft"
      dpr={[1, 1.75]}
      frameloop={active ? "always" : "never"}
      camera={{ fov: FOV, near: 0.1, far: 200, position: motion ? [20, 16, 20] : STATIONS.overview.pos }}
      gl={{ antialias: true, powerPreference: "high-performance" }}
      onCreated={({ gl }) => { gl.setClearColor(C.night); }}
      onPointerMissed={() => { if (!drag.moved && station !== "overview") go("overview"); }}
    >
      <fog attach="fog" args={[C.night, 26, 52]} />
      <Rig station={station} motion={motion} />
      <Lights lampOn={lampOn} />
      <Suspense fallback={null}>
        <Room station={station} go={go} motion={motion} screen={screen} lampOn={lampOn} toggleLamp={() => setLampOn((on) => !on)} />
        <Ready onReady={onReady} />
      </Suspense>
      <Stars radius={60} depth={30} count={2600} factor={3.2} saturation={0} fade speed={motion ? 0.5 : 0} />
      {motion && <Sparkles count={60} scale={[7, 3.4, 7]} position={[-0.3, 2, -0.8]} size={1.6} speed={0.18} color="#ffd9b0" opacity={0.4} />}
      {/* Procedural studio lighting for soft reflections on glass, metal and lacquer; no HDR download. */}
      <Environment resolution={256} environmentIntensity={0.5}>
        <Lightformer form="rect" intensity={2} color="#ffb067" position={[-1, 4, -1]} scale={[6, 1.5, 1]} rotation-x={Math.PI / 2} />
        <Lightformer form="rect" intensity={1.2} color="#8fa6ff" position={[-6, 3, -4]} scale={[2, 4, 1]} rotation-y={Math.PI / 2} />
        <Lightformer form="ring" intensity={1} color="#ffffff" position={[6, 5, 6]} scale={3} />
      </Environment>
      <EffectComposer multisampling={0}>
        <Bloom mipmapBlur intensity={0.85} luminanceThreshold={0.9} luminanceSmoothing={0.15} />
        <Vignette offset={0.28} darkness={0.7} />
        <Noise opacity={0.028} premultiply />
        <SMAA />
      </EffectComposer>
    </Canvas>
  );
}

function Ready({ onReady }: { onReady: () => void }) {
  const frames = useRef(0);
  useFrame(() => { if (++frames.current === 3) onReady(); });
  return null;
}

/** Eases the camera to the current station; in the overview it also follows the mouse and drag. */
function Rig({ station, motion }: { station: Station; motion: boolean }) {
  const { camera, size, pointer, gl } = useThree();
  const look = useRef(new Vector3(...STATIONS.overview.target));
  const goal = useMemo(() => new Vector3(), []);
  const aim = useMemo(() => new Vector3(), []);
  const shift = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const el = gl.domElement;
    const down = (e: PointerEvent) => { drag.active = true; drag.moved = 0; drag.x = e.clientX; };
    const move = (e: PointerEvent) => {
      if (!drag.active) return;
      drag.moved += Math.abs(e.clientX - drag.x);
      drag.yaw = MathUtils.clamp(drag.yaw - (e.clientX - drag.x) * 0.004, -0.75, 0.75);
      drag.x = e.clientX;
    };
    const up = () => { drag.active = false; setTimeout(() => { drag.moved = 0; }, 0); };
    el.addEventListener("pointerdown", down);
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    return () => { el.removeEventListener("pointerdown", down); window.removeEventListener("pointermove", move); window.removeEventListener("pointerup", up); };
  }, [gl]);

  useFrame((_, dt) => {
    const s = STATIONS[station];
    const portrait = size.width < size.height * 0.9;
    aim.set(...s.target);
    goal.set(...s.pos);
    if (station === "overview") {
      goal.sub(aim).multiplyScalar(portrait ? 1.85 : size.width / size.height < 1.4 ? 1.22 : 1).applyAxisAngle(new Vector3(0, 1, 0), drag.yaw).add(aim);
      if (motion) goal.add(new Vector3(pointer.x * 0.7, pointer.y * 0.45, 0));
    } else if (station === "work") {
      // Back off just enough that the 1.6-unit screen (plus a margin) fits this viewport.
      const tan = Math.tan(MathUtils.degToRad(FOV / 2));
      goal.set(aim.x, aim.y, aim.z + (size.width > 900 ? Math.max(1.5 / (2 * tan), 2.15 / (2 * tan * (size.width / size.height))) : 4.2));
    } else if (portrait) {
      goal.sub(aim).multiplyScalar(1.6).add(aim); // step back so the object fits a tall screen
    }
    const k = motion ? 2.4 : 60;
    camera.position.set(MathUtils.damp(camera.position.x, goal.x, k, dt), MathUtils.damp(camera.position.y, goal.y, k, dt), MathUtils.damp(camera.position.z, goal.z, k, dt));
    look.current.set(MathUtils.damp(look.current.x, aim.x, k * 1.2, dt), MathUtils.damp(look.current.y, aim.y, k * 1.2, dt), MathUtils.damp(look.current.z, aim.z, k * 1.2, dt));
    camera.lookAt(look.current);
    // Frame the room beside the copy/panels by sliding the view window instead of moving the camera.
    const wide = size.width > 900;
    const wantX = !wide || station === "work" ? 0 : station === "overview" ? -0.17 : 0.18;
    const wantY = wide ? 0 : station === "overview" ? 0.2 : 0.24;
    shift.current.x = MathUtils.damp(shift.current.x, wantX, k, dt);
    shift.current.y = MathUtils.damp(shift.current.y, wantY, k, dt);
    (camera as PerspectiveCamera).setViewOffset(size.width, size.height, shift.current.x * size.width, shift.current.y * size.height, size.width, size.height);
  });
  return null;
}

function Lights({ lampOn }: { lampOn: boolean }) {
  const moon = useRef<DirectionalLight>(null);
  const lamp = useRef<SpotLight>(null);
  useFrame((_, dt) => { if (lamp.current) lamp.current.intensity = MathUtils.damp(lamp.current.intensity, lampOn ? 26 : 0, 6, dt); });
  useEffect(() => {
    if (lamp.current) { lamp.current.target.position.set(0.3, 1.2, -3.1); lamp.current.target.updateMatrixWorld(); }
    if (moon.current) { moon.current.target.position.set(-1.6, 0, -1.2); moon.current.target.updateMatrixWorld(); }
  }, []);
  return (
    <>
      <ambientLight intensity={0.55} color="#8a93c9" />
      <hemisphereLight args={["#6a76b6", "#22170f", 0.85]} />
      {/* Moonlight pours through the window and casts its frame on the floor. */}
      <directionalLight ref={moon} position={[-4.2, 7.5, -11]} intensity={2.6} color="#b9c7ff" castShadow shadow-mapSize={[1024, 1024]} shadow-camera-left={-7} shadow-camera-right={7} shadow-camera-top={7} shadow-camera-bottom={-7} shadow-bias={-0.0005} />
      <spotLight ref={lamp} position={[-0.25, 2.05, -3.2]} angle={0.85} penumbra={0.7} intensity={26} distance={8} decay={1.5} color="#ffb067" castShadow shadow-mapSize={[1024, 1024]} shadow-bias={-0.0008} />
      <pointLight position={[0.7, 2, -2.9]} intensity={3} distance={3.5} decay={2} color="#7cc4ff" />
      <pointLight position={[-0.65, 3.3, -3.4]} intensity={2.5} distance={3.5} decay={2} color="#ff9a6b" />
    </>
  );
}

function Hotspot({ name, station, go, label, labelAt, position, children }: { name: Station; station: Station; go: (s: Station) => void; label: string; labelAt: [number, number, number]; position: [number, number, number]; children: ReactNode }) {
  const [hover, setHover] = useState(false);
  const group = useRef<Group>(null);
  const live = station === "overview" && hover;
  useCursor(station === "overview" && hover);
  useFrame((_, dt) => {
    const g = group.current;
    if (g) g.scale.setScalar(MathUtils.damp(g.scale.x, live ? 1.025 : 1, 9, dt));
  });
  return (
    <group
      ref={group}
      position={position}
      onPointerOver={(e: ThreeEvent<PointerEvent>) => { e.stopPropagation(); setHover(true); }}
      onPointerOut={() => setHover(false)}
      onClick={(e: ThreeEvent<MouseEvent>) => { e.stopPropagation(); if (drag.moved < 6 && station === "overview") go(name); }}
    >
      {children}
      {live && <Html position={labelAt} center className="w-tag" zIndexRange={[20, 10]}>{label}<span>→</span></Html>}
    </group>
  );
}

function Room({ station, go, motion, screen, lampOn, toggleLamp }: { station: Station; go: (s: Station) => void; motion: boolean; screen: ReactNode; lampOn: boolean; toggleLamp: () => void }) {
  const h = { station, go };
  return (
    <group>
      <Shell />
      <Desk />
      <Hotspot name="work" label="Projects" labelAt={[0, 1.55, 0.2]} position={[0.7, 1.2, -3.55]} {...h}><Monitor motion={motion} showSite={station === "work"} screen={screen} /></Hotspot>
      <Keyboard motion={motion} />
      <Mug motion={motion} />
      <Lamp on={lampOn} toggle={toggleLamp} live={station === "overview"} />
      <Chair motion={motion} />
      <Avatar motion={motion} visible={station !== "work"} onMeet={() => go("about")} />
      <Rug />
      <Hotspot name="skills" label="Skills" labelAt={[0.4, 2.9, 0]} position={[-3.72, 0, -0.4]} {...h}><Bookshelf /></Hotspot>
      <Hotspot name="experience" label="Experience" labelAt={[0.3, 0.85, 0]} position={[-3.97, 2.2, -2.5]} {...h}><Corkboard /></Hotspot>
      <Hotspot name="about" label="About me" labelAt={[0, 0.9, 0.2]} position={[2.95, 2.45, -3.97]} {...h}><Portrait /></Hotspot>
      <Hotspot name="contact" label="Contact" labelAt={[0, 0.95, 0.4]} position={[-2.3, 2.6, -4.1]} {...h}><Window /></Hotspot>
      <Neon />
      <Clock />
      <Plant motion={motion} />
    </group>
  );
}

function Shell() {
  const floor = useMemo(() => { const t = floorTexture(); t.wrapS = t.wrapT = RepeatWrapping; t.repeat.set(1.4, 1.4); return t; }, []);
  return (
    <group>
      <RoundedBox args={[8.4, 0.3, 8.4]} radius={0.06} position={[-0.1, -0.15, -0.1]} receiveShadow><meshStandardMaterial map={floor} roughness={0.75} /></RoundedBox>
      {/* Back wall built around the window opening (x -3.1…-1.5, y 1.9…3.3). */}
      <mesh position={[-3.6, 2, -4.1]} receiveShadow castShadow><boxGeometry args={[1, 4, 0.2]} /><meshStandardMaterial color={C.wallBack} /></mesh>
      <mesh position={[1.25, 2, -4.1]} receiveShadow castShadow><boxGeometry args={[5.5, 4, 0.2]} /><meshStandardMaterial color={C.wallBack} /></mesh>
      <mesh position={[-2.3, 0.95, -4.1]} receiveShadow castShadow><boxGeometry args={[1.6, 1.9, 0.2]} /><meshStandardMaterial color={C.wallBack} /></mesh>
      <mesh position={[-2.3, 3.65, -4.1]} receiveShadow castShadow><boxGeometry args={[1.6, 0.7, 0.2]} /><meshStandardMaterial color={C.wallBack} /></mesh>
      <mesh position={[-4.1, 2, -0.1]} receiveShadow castShadow><boxGeometry args={[0.2, 4, 8.4]} /><meshStandardMaterial color={C.wallLeft} /></mesh>
      {/* Skirting boards */}
      <mesh position={[0.05, 0.08, -3.98]}><boxGeometry args={[8.1, 0.16, 0.04]} /><meshStandardMaterial color={C.ink} /></mesh>
      <mesh position={[-3.98, 0.08, 0.05]}><boxGeometry args={[0.04, 0.16, 8.1]} /><meshStandardMaterial color={C.ink} /></mesh>
    </group>
  );
}

function Desk() {
  return (
    <group>
      <RoundedBox args={[3.6, 0.08, 1.2]} radius={0.02} position={[0.7, 1.16, -3.35]} castShadow receiveShadow><meshPhysicalMaterial color={C.wood} roughness={0.45} clearcoat={0.6} clearcoatRoughness={0.35} /></RoundedBox>
      {[[-0.98, -3.85], [-0.98, -2.85], [2.38, -3.85], [2.38, -2.85]].map(([x, z]) => (
        <mesh key={`${x}${z}`} position={[x, 0.55, z]} castShadow><boxGeometry args={[0.08, 1.1, 0.08]} /><meshStandardMaterial color={C.woodDark} /></mesh>
      ))}
      <RoundedBox args={[0.8, 0.95, 1.0]} radius={0.02} position={[1.9, 0.6, -3.35]} castShadow receiveShadow><meshStandardMaterial color="#2a2f3a" roughness={0.6} /></RoundedBox>
      {[0.85, 0.45].map((y) => <mesh key={y} position={[1.9, y, -2.84]}><boxGeometry args={[0.3, 0.02, 0.02]} /><meshStandardMaterial color={C.brass} metalness={1} roughness={0.3} /></mesh>)}
    </group>
  );
}

function Monitor({ motion, showSite, screen }: { motion: boolean; showSite: boolean; screen: ReactNode }) {
  const tex = useMemo(() => canvasTexture(1024, 590, () => {}), []);
  const last = useRef(-1);
  const typingTime = useRef(0);
  useFrame(({ clock }, dt) => {
    // The code only advances while someone is seated and typing.
    if (avatarState.sitting) typingTime.current += dt;
    const t = motion ? typingTime.current : 999;
    const typed = Math.min(CODE_LENGTH, Math.floor((t * 16) % (CODE_LENGTH + 90)));
    const caret = Math.floor(clock.elapsedTime * 2.2) % 2 === 0;
    const key = typed * 2 + (caret ? 1 : 0);
    if (key === last.current) return;
    last.current = key;
    const canvas = tex.image as HTMLCanvasElement;
    drawScreen(canvas.getContext("2d")!, canvas.width, canvas.height, typed, caret);
    tex.needsUpdate = true;
    keyboardPulse.typed = typed;
  });
  return (
    <group>
      <RoundedBox args={[0.5, 0.04, 0.3]} radius={0.015} position={[0, 0.02, 0.05]} castShadow><meshStandardMaterial color={C.ink} metalness={0.4} roughness={0.4} /></RoundedBox>
      <mesh position={[0, 0.28, 0]} castShadow><boxGeometry args={[0.1, 0.5, 0.06]} /><meshStandardMaterial color={C.ink} metalness={0.4} roughness={0.4} /></mesh>
      <RoundedBox args={[1.72, 1.02, 0.07]} radius={0.03} position={[0, 0.78, 0]} castShadow><meshStandardMaterial color="#10131e" metalness={0.3} roughness={0.35} /></RoundedBox>
      <mesh position={[0, 0.78, 0.037]}><planeGeometry args={[1.6, 0.92]} /><meshBasicMaterial map={tex} toneMapped={false} color={[1.15, 1.15, 1.2]} /></mesh>
      {showSite && screen && (
        // A real, clickable web page rendered onto the 3D screen.
        <Html transform position={[0, 0.78, 0.04]} distanceFactor={1} className="w-screen-wrap" zIndexRange={[30, 20]}>
          {screen}
        </Html>
      )}
    </group>
  );
}

const keyboardPulse = { typed: 0 };

function Keyboard({ motion }: { motion: boolean }) {
  const keys = useRef<InstancedMesh>(null);
  const press = useMemo(() => new Float32Array(56), []);
  const dummy = useMemo(() => new Object3D(), []);
  const base = useMemo(() => new Color("#262a33"), []);
  const hot = useMemo(() => new Color(C.orange), []);
  const tmp = useMemo(() => new Color(), []);
  const lastTyped = useRef(0);
  useFrame((_, dt) => {
    const mesh = keys.current;
    if (!mesh) return;
    if (motion && avatarState.sitting && keyboardPulse.typed !== lastTyped.current) {
      lastTyped.current = keyboardPulse.typed;
      press[Math.floor(Math.random() * 56)] = 1;
    }
    for (let i = 0; i < 56; i++) {
      press[i] = Math.max(0, press[i] - dt * 4);
      const col = i % 14, row = Math.floor(i / 14);
      dummy.position.set(-0.455 + col * 0.07, 0.045 - press[i] * 0.018, -0.105 + row * 0.07);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
      mesh.setColorAt(i, tmp.copy(base).lerp(hot, press[i]));
    }
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  });
  return (
    <group position={[0.55, 1.2, -2.95]}>
      <RoundedBox args={[1.05, 0.05, 0.34]} radius={0.02} position={[0, 0.025, 0]} castShadow receiveShadow><meshStandardMaterial color={C.ink} /></RoundedBox>
      <instancedMesh ref={keys} args={[undefined, undefined, 56]} castShadow>
        <boxGeometry args={[0.055, 0.03, 0.055]} />
        <meshStandardMaterial roughness={0.5} />
      </instancedMesh>
      <RoundedBox args={[0.12, 0.04, 0.18]} radius={0.02} position={[0.82, 0.02, 0]} castShadow><meshStandardMaterial color={C.cream} /></RoundedBox>
    </group>
  );
}

function Mug({ motion }: { motion: boolean }) {
  const steam = useRef<Group>(null);
  useFrame(({ clock }) => {
    steam.current?.children.forEach((child, i) => {
      const t = (clock.elapsedTime * 0.35 + i / 3) % 1;
      child.position.set(Math.sin(t * 6 + i) * 0.03, 0.18 + t * 0.45, 0);
      child.scale.setScalar(0.03 + t * 0.06);
      ((child as Mesh).material as MeshBasicMaterial).opacity = motion ? Math.sin(t * Math.PI) * 0.35 : 0;
    });
  });
  return (
    <group position={[1.95, 1.2, -3.0]}>
      <mesh position={[0, 0.11, 0]} castShadow><cylinderGeometry args={[0.1, 0.09, 0.22, 32]} /><meshPhysicalMaterial color={C.cream} roughness={0.3} clearcoat={1} /></mesh>
      <mesh position={[0.11, 0.11, 0]} rotation={[0, 0, Math.PI / 2]} castShadow><torusGeometry args={[0.055, 0.016, 12, 24]} /><meshPhysicalMaterial color={C.cream} roughness={0.3} clearcoat={1} /></mesh>
      <group ref={steam}>
        {[0, 1, 2].map((i) => <mesh key={i}><sphereGeometry args={[1, 10, 10]} /><meshBasicMaterial color="#ffffff" transparent depthWrite={false} opacity={0} /></mesh>)}
      </group>
    </group>
  );
}

function Lamp({ on, toggle, live }: { on: boolean; toggle: () => void; live: boolean }) {
  const [hover, setHover] = useState(false);
  useCursor(hover && live);
  return (
    <group
      position={[-0.6, 1.2, -3.55]}
      onPointerOver={(e: ThreeEvent<PointerEvent>) => { e.stopPropagation(); setHover(true); }}
      onPointerOut={() => setHover(false)}
      onClick={(e: ThreeEvent<MouseEvent>) => { e.stopPropagation(); if (live && drag.moved < 6) toggle(); }}
    >
      {hover && live && <Html position={[0.3, 1.25, 0.3]} center className="w-tag" zIndexRange={[20, 10]}>{on ? "Lights off" : "Lights on"}</Html>}
      <mesh position={[0, 0.03, 0]} castShadow><cylinderGeometry args={[0.16, 0.18, 0.06, 24]} /><meshStandardMaterial color={C.ink} metalness={0.5} roughness={0.35} /></mesh>
      <mesh position={[0.05, 0.42, 0.02]} rotation={[0, 0, -0.25]} castShadow><cylinderGeometry args={[0.014, 0.014, 0.8, 12]} /><meshStandardMaterial color={C.brass} metalness={1} roughness={0.3} /></mesh>
      <mesh position={[0.26, 0.86, 0.12]} rotation={[0.3, 0, 1.0]} castShadow><cylinderGeometry args={[0.014, 0.014, 0.5, 12]} /><meshStandardMaterial color={C.brass} metalness={1} roughness={0.3} /></mesh>
      <mesh position={[0.4, 0.86, 0.3]} rotation={[0.5, 0, -0.5]} castShadow><coneGeometry args={[0.17, 0.26, 32, 1, true]} /><meshStandardMaterial color={C.ink} roughness={0.5} side={2} /></mesh>
      <mesh position={[0.37, 0.8, 0.33]}><sphereGeometry args={[0.06, 16, 16]} /><meshBasicMaterial color={on ? [6, 4.6, 3.2] : [0.25, 0.22, 0.2]} toneMapped={false} /></mesh>
    </group>
  );
}

function Chair({ motion }: { motion: boolean }) {
  const chair = useRef<Group>(null);
  useFrame(({ clock }, dt) => { if (chair.current && motion) chair.current.rotation.y = MathUtils.damp(chair.current.rotation.y, avatarState.sitting ? 0 : Math.sin(clock.elapsedTime * 0.4) * 0.25, 3, dt); });
  return (
    <group ref={chair} position={[0.7, 0, -2.25]}>
      <RoundedBox args={[0.72, 0.12, 0.66]} radius={0.05} position={[0, 0.66, 0]} castShadow receiveShadow><meshStandardMaterial color="#2c313d" roughness={0.9} /></RoundedBox>
      <RoundedBox args={[0.72, 0.82, 0.1]} radius={0.05} position={[0, 1.12, 0.33]} rotation={[-0.12, 0, 0]} castShadow><meshStandardMaterial color="#2c313d" roughness={0.9} /></RoundedBox>
      <mesh position={[0, 0.34, 0]} castShadow><cylinderGeometry args={[0.04, 0.04, 0.6, 12]} /><meshStandardMaterial color={C.ink} metalness={0.6} roughness={0.3} /></mesh>
      {[0, 1, 2, 3, 4].map((i) => (
        <mesh key={i} position={[Math.cos((i / 5) * Math.PI * 2) * 0.22, 0.05, Math.sin((i / 5) * Math.PI * 2) * 0.22]} rotation={[0, -(i / 5) * Math.PI * 2, 0]} castShadow><boxGeometry args={[0.44, 0.04, 0.06]} /><meshStandardMaterial color={C.ink} metalness={0.6} roughness={0.3} /></mesh>
      ))}
    </group>
  );
}

function Rug() {
  return (
    <group position={[0.6, 0.006, -1.7]} rotation={[0, 0.04, 0]}>
      <RoundedBox args={[3.4, 0.02, 2.3]} radius={0.01} receiveShadow><meshStandardMaterial color="#5b5248" roughness={1} /></RoundedBox>
      <RoundedBox args={[3.1, 0.022, 2.0]} radius={0.01} receiveShadow><meshStandardMaterial color="#3f3a36" roughness={1} /></RoundedBox>
    </group>
  );
}

function Bookshelf() {
  const books = useMemo(() => {
    let seed = 7;
    const rand = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280);
    const rows = [0.08, 0.73, 1.38, 2.03];
    return SKILLS.map((skill, i) => {
      const row = Math.floor(i / 5), inRow = i % 5;
      const [bg, fg] = SPINES[i % SPINES.length];
      return { skill, w: 0.16 + rand() * 0.06, h: 0.44 + rand() * 0.12, y: rows[row], z: -0.85 + inRow * 0.36 + rand() * 0.04, tilt: inRow === 4 ? 0.18 : 0, tex: spineTexture(skill, bg, fg), bg };
    });
  }, []);
  return (
    <group>
      {[[-1.1], [1.1]].map(([z]) => <mesh key={z} position={[0, 1.33, z]} castShadow receiveShadow><boxGeometry args={[0.5, 2.66, 0.06]} /><meshStandardMaterial color={C.woodDark} /></mesh>)}
      {[0.04, 0.69, 1.34, 1.99, 2.64].map((y) => <mesh key={y} position={[0, y, 0]} castShadow receiveShadow><boxGeometry args={[0.5, 0.05, 2.2]} /><meshStandardMaterial color={C.wood} /></mesh>)}
      {books.map((b) => (
        <group key={b.skill} position={[0.02, b.y + b.h / 2, b.z]} rotation={[b.tilt, 0, 0]}>
          <mesh castShadow><boxGeometry args={[0.36, b.h, b.w]} /><meshStandardMaterial color={b.bg} roughness={0.7} /></mesh>
          <mesh position={[0.181, 0, 0]} rotation={[0, Math.PI / 2, 0]}><planeGeometry args={[b.w, b.h]} /><meshStandardMaterial map={b.tex} roughness={0.7} /></mesh>
        </group>
      ))}
      <mesh position={[0.05, 2.78, 0.6]} castShadow><sphereGeometry args={[0.12, 32, 32]} /><meshStandardMaterial color={C.brass} metalness={1} roughness={0.2} /></mesh>
    </group>
  );
}

function Corkboard() {
  const cards = useMemo(() => EXPERIENCE.map((job, i) => ({
    tex: cardTexture([job.company.replace(", Lahore", "").replace("Seven Eight Six Media Group", "786 Media"), job.role, job.period], [C.orange, "#3d5a99", "#2f6b55"][i]),
    z: [-0.42, 0.38, -0.02][i], y: [0.2, 0.18, -0.3][i], rot: [0.05, -0.06, 0.03][i],
  })), []);
  return (
    <group rotation={[0, Math.PI / 2, 0]}>
      <RoundedBox args={[1.9, 1.3, 0.07]} radius={0.02} castShadow><meshStandardMaterial color={C.woodDark} /></RoundedBox>
      <mesh position={[0, 0, 0.037]}><planeGeometry args={[1.76, 1.16]} /><meshStandardMaterial color="#b98a5a" roughness={1} /></mesh>
      {cards.map((c, i) => (
        <group key={i} position={[c.z, c.y, 0.045]} rotation={[0, 0, c.rot]}>
          <mesh castShadow><planeGeometry args={[0.7, 0.49]} /><meshStandardMaterial map={c.tex} /></mesh>
          <mesh position={[0, 0.2, 0.02]}><sphereGeometry args={[0.03, 12, 12]} /><meshStandardMaterial color={C.orange} /></mesh>
        </group>
      ))}
    </group>
  );
}

function Portrait() {
  const photo = useTexture(PROFILE.portrait);
  photo.colorSpace = "srgb";
  return (
    <group>
      <RoundedBox args={[1.12, 1.36, 0.05]} radius={0.01} castShadow><meshStandardMaterial color={C.ink} roughness={0.4} /></RoundedBox>
      <mesh position={[0, 0, 0.032]}><planeGeometry args={[0.98, 1.22]} /><meshStandardMaterial color={C.cream} emissive={C.cream} emissiveIntensity={0.25} /></mesh>
      <mesh position={[0, 0.08, 0.035]}><planeGeometry args={[0.8, 0.8]} /><meshBasicMaterial map={photo} color="#e8e2d6" /></mesh>
      
    </group>
  );
}

function Window() {
  const glow = useMemo(() => canvasTexture(256, 256, (ctx, w) => {
    const g = ctx.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2);
    g.addColorStop(0, "rgba(220,230,255,0.55)"); g.addColorStop(1, "rgba(220,230,255,0)");
    ctx.fillStyle = g; ctx.fillRect(0, 0, w, w);
  }), []);
  return (
    <group>
      {/* frame + mullions + sill */}
      {[[0, 0.72, 1.7, 0.08], [0, -0.72, 1.7, 0.08], [-0.82, 0, 0.08, 1.5], [0.82, 0, 0.08, 1.5], [0, 0, 0.05, 1.4], [0, 0, 1.6, 0.05]].map(([x, y, w, hh], i) => (
        <mesh key={i} position={[x, y, 0.02]} castShadow><boxGeometry args={[w, hh, 0.12]} /><meshStandardMaterial color="#14171f" roughness={0.5} /></mesh>
      ))}
      <mesh position={[0, -0.8, 0.18]} castShadow receiveShadow><boxGeometry args={[1.9, 0.05, 0.3]} /><meshStandardMaterial color={C.wood} roughness={0.5} /></mesh>
      <mesh position={[0, 0.9, -10]}><sphereGeometry args={[0.75, 32, 32]} /><meshBasicMaterial color={[2.2, 2.15, 2]} toneMapped={false} /></mesh>
      <mesh position={[0, 0.9, -10.2]}><planeGeometry args={[6, 6]} /><meshBasicMaterial map={glow} transparent depthWrite={false} toneMapped={false} /></mesh>
    </group>
  );
}

function Neon() {
  const tex = useMemo(() => neonTexture(), []);
  const mat = useRef<MeshBasicMaterial>(null);
  useFrame(({ clock }) => {
    // Occasional flicker, like a real tube.
    if (mat.current) mat.current.opacity = Math.sin(clock.elapsedTime * 47) > 0.985 ? 0.55 : 1;
  });
  return <mesh position={[-0.65, 3.3, -3.98]}><planeGeometry args={[1.3, 0.41]} /><meshBasicMaterial ref={mat} map={tex} color={[1.8, 1.7, 1.6]} transparent toneMapped={false} depthWrite={false} /></mesh>;
}

function Clock() {
  const hour = useRef<Mesh>(null), minute = useRef<Mesh>(null), second = useRef<Mesh>(null);
  useFrame(() => {
    const d = new Date();
    const s = d.getSeconds() + d.getMilliseconds() / 1000, m = d.getMinutes() + s / 60, hr = (d.getHours() % 12) + m / 60;
    if (second.current) second.current.rotation.z = -(s / 60) * Math.PI * 2;
    if (minute.current) minute.current.rotation.z = -(m / 60) * Math.PI * 2;
    if (hour.current) hour.current.rotation.z = -(hr / 12) * Math.PI * 2;
  });
  const hand = (ref: React.RefObject<Mesh | null>, len: number, w: number, color: string, z: number) => (
    <mesh ref={ref} position={[0, 0, z]}><boxGeometry args={[w, len, 0.01]} /><meshStandardMaterial color={color} /></mesh>
  );
  return (
    <group position={[0.7, 3.38, -3.97]}>
      <mesh rotation={[Math.PI / 2, 0, 0]} castShadow><cylinderGeometry args={[0.3, 0.3, 0.05, 64]} /><meshStandardMaterial color={C.cream} roughness={0.6} /></mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, 0.005]}><torusGeometry args={[0.3, 0.02, 12, 64]} /><meshStandardMaterial color={C.brass} metalness={1} roughness={0.25} /></mesh>
      <group position={[0, 0, 0.04]}>
        {[hand(hour, 0.3, 0.035, C.ink, 0), hand(minute, 0.42, 0.022, C.ink, 0.005), hand(second, 0.46, 0.01, C.orange, 0.01)].map((h, i) => <group key={i}>{h}</group>)}
      </group>
    </group>
  );
}

function Plant({ motion }: { motion: boolean }) {
  const leaves = useRef<Group>(null);
  useFrame(({ clock }) => {
    if (!motion) return;
    leaves.current?.children.forEach((leaf, i) => { leaf.rotation.z = Math.sin(clock.elapsedTime * 0.9 + i) * 0.06 + (leaf.userData.z as number); });
  });
  return (
    <group position={[-3.4, 0, -3.4]}>
      <mesh position={[0, 0.28, 0]} castShadow receiveShadow><cylinderGeometry args={[0.32, 0.24, 0.56, 32]} /><meshStandardMaterial color="#8c8577" roughness={0.95} /></mesh>
      <group ref={leaves} position={[0, 0.56, 0]}>
        {Array.from({ length: 9 }, (_, i) => {
          const a = (i / 9) * Math.PI * 2, z = 0.35 + (i % 3) * 0.15;
          return (
            <group key={i} rotation={[0, a, 0]} userData={{ z }}>
              <mesh position={[0, 0.55 + (i % 3) * 0.12, 0.22]} rotation={[z, 0, 0]} scale={[0.14, 0.62, 0.04]} castShadow><sphereGeometry args={[1, 12, 12]} /><meshStandardMaterial color={i % 2 ? "#2c5240" : "#36624b"} roughness={0.6} /></mesh>
            </group>
          );
        })}
      </group>
    </group>
  );
}

