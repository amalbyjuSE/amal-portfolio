"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
  ContactShadows,
  Environment,
  Float,
  Lightformer,
  MeshTransmissionMaterial,
  RoundedBox,
} from "@react-three/drei";
import { Suspense, useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { createGradientBlobMaterial } from "./three/gradientBlob";
import { createPanelTexture } from "./three/panels";
import { createScreen } from "./three/screen";
import { useIsDark } from "./useTheme";

export type SceneVariant = "glass" | "liquid" | "panels" | "laptop";

function Rig({ strength = 0.5 }: { strength?: number }) {
  const { camera, pointer } = useThree();
  const target = useMemo(() => new THREE.Vector3(), []);
  useFrame((_, dt) => {
    target.set(pointer.x * strength, pointer.y * strength * 0.6, camera.position.z);
    camera.position.lerp(target, Math.min(1, dt * 2));
    camera.lookAt(0, 0, 0);
  });
  return null;
}

function StudioEnv() {
  return (
    <Environment resolution={256} frames={1}>
      <Lightformer form="rect" intensity={3} color="#ffffff" position={[0, 5, -6]} scale={[12, 3, 1]} />
      <Lightformer form="rect" intensity={2} color="#ffffff" position={[-6, 1, 2]} rotation-y={Math.PI / 2} scale={[8, 3, 1]} />
      <Lightformer form="rect" intensity={1.8} color="#ffd8c7" position={[6, -1, 2]} rotation-y={-Math.PI / 2} scale={[8, 3, 1]} />
      <Lightformer form="ring" intensity={2.5} color="#ff5a1f" position={[0, -4, 4]} scale={3} />
    </Environment>
  );
}

function Clay({ color, children, ...props }: { color: string; children: React.ReactNode } & React.ComponentProps<"mesh">) {
  return (
    <mesh {...props} castShadow>
      {children}
      <meshPhysicalMaterial color={color} roughness={0.35} clearcoat={1} clearcoatRoughness={0.25} sheen={0.6} sheenColor="#ffffff" />
    </mesh>
  );
}

function GlassComposition({ dark }: { dark: boolean }) {
  const bg = useMemo(() => new THREE.Color(dark ? "#26221f" : "#f3f1ec"), [dark]);
  const g = useRef<THREE.Group>(null);
  useFrame((s) => {
    if (!g.current) return;
    const t = s.clock.elapsedTime;
    g.current.rotation.y = Math.sin(t * 0.25) * 0.35;
    g.current.rotation.x = Math.cos(t * 0.2) * 0.12;
  });
  return (
    <group ref={g} scale={1.15}>
      <Float speed={1.6} rotationIntensity={0.6} floatIntensity={0.8}>
        <Clay color="#b8b2a7" position={[-1.1, 0.7, -1.2]} rotation={[0.4, 0.2, 0.8]}>
          <capsuleGeometry args={[0.32, 1.1, 16, 32]} />
        </Clay>
      </Float>
      <Float speed={1.3} rotationIntensity={0.8} floatIntensity={1}>
        <Clay color="#ff5a1f" position={[1.2, -0.6, -1]} rotation={[1.1, 0.3, 0]}>
          <torusGeometry args={[0.55, 0.22, 32, 64]} />
        </Clay>
      </Float>
      <Float speed={1.9} rotationIntensity={0.5} floatIntensity={0.9}>
        <Clay color="#ff8a5c" position={[1, 1.05, -1.5]}>
          <sphereGeometry args={[0.38, 48, 48]} />
        </Clay>
      </Float>
      <Float speed={1.5} rotationIntensity={0.7} floatIntensity={0.7}>
        <RoundedBox args={[0.8, 0.8, 0.8]} radius={0.18} smoothness={6} position={[-1.2, -0.85, -0.8]} rotation={[0.6, 0.7, 0]} castShadow>
          <meshPhysicalMaterial color="#ffb08f" roughness={0.3} clearcoat={1} clearcoatRoughness={0.2} />
        </RoundedBox>
      </Float>
      <Float speed={1.2} rotationIntensity={0.2} floatIntensity={0.5}>
        <mesh>
          <sphereGeometry args={[1.15, 96, 96]} />
          <MeshTransmissionMaterial
            samples={6}
            resolution={512}
            thickness={1.2}
            roughness={0.02}
            transmission={1}
            ior={1.3}
            chromaticAberration={0.25}
            anisotropy={0.15}
            distortion={0.2}
            distortionScale={0.35}
            temporalDistortion={0.08}
            clearcoat={1}
            backside
            backsideThickness={0.6}
            background={bg}
            color="#ffffff"
          />
        </mesh>
      </Float>
    </group>
  );
}

function Liquid() {
  const material = useMemo(() => createGradientBlobMaterial(), []);
  useEffect(() => () => material.dispose(), [material]);
  const mesh = useRef<THREE.Mesh>(null);
  useFrame((s) => {
    material.uniforms.uTime.value = s.clock.elapsedTime;
    if (mesh.current) {
      mesh.current.rotation.y = s.clock.elapsedTime * 0.12;
      mesh.current.rotation.z = Math.sin(s.clock.elapsedTime * 0.2) * 0.2;
    }
  });
  return (
    <Float speed={1.2} rotationIntensity={0.2} floatIntensity={0.6}>
      <mesh ref={mesh} material={material} scale={1.55}>
        <icosahedronGeometry args={[1, 96]} />
      </mesh>
      <mesh position={[1.75, 1.05, -0.4]}>
        <sphereGeometry args={[0.2, 48, 48]} />
        <meshPhysicalMaterial color="#ff5a1f" roughness={0.25} clearcoat={1} />
      </mesh>
      <mesh position={[-1.8, -0.95, 0.3]} rotation={[0.9, 0.3, 0]}>
        <torusGeometry args={[0.2, 0.08, 24, 48]} />
        <meshPhysicalMaterial color="#b8b2a7" roughness={0.25} clearcoat={1} />
      </mesh>
    </Float>
  );
}

function Panels() {
  const dark = useIsDark();
  const textures = useMemo(
    () => (["analytics", "social", "editor"] as const).map((k) => createPanelTexture(k, dark)),
    [dark],
  );
  useEffect(() => () => textures.forEach((t) => t.dispose()), [textures]);
  const g = useRef<THREE.Group>(null);
  useFrame((s) => {
    if (!g.current) return;
    const t = s.clock.elapsedTime;
    g.current.rotation.y = -0.45 + Math.sin(t * 0.3) * 0.18;
    g.current.rotation.x = 0.12 + Math.cos(t * 0.25) * 0.05;
  });
  const layout = [
    { p: [-0.75, 0.55, -0.6], r: 0.06 },
    { p: [0.55, -0.1, 0], r: -0.04 },
    { p: [-0.35, -0.85, 0.65], r: 0.03 },
  ] as const;
  return (
    <group ref={g} scale={1.25}>
      {layout.map((l, i) => (
        <Float key={i} speed={1.4 + i * 0.3} rotationIntensity={0.15} floatIntensity={0.6}>
          <group position={l.p as unknown as [number, number, number]} rotation-z={l.r}>
            <RoundedBox args={[2.06, 1.44, 0.06]} radius={0.08} smoothness={4} castShadow>
              <meshPhysicalMaterial color={dark ? "#1c1c1e" : "#ffffff"} roughness={0.15} clearcoat={1} transmission={0.2} thickness={0.5} />
            </RoundedBox>
            <mesh position={[0, 0, 0.032]}>
              <planeGeometry args={[1.98, 1.36]} />
              <meshBasicMaterial map={textures[i]} toneMapped={false} transparent />
            </mesh>
          </group>
        </Float>
      ))}
      <Float speed={2} floatIntensity={1.2}>
        <mesh position={[1.45, 0.9, 0.5]} castShadow>
          <sphereGeometry args={[0.2, 48, 48]} />
          <meshPhysicalMaterial color="#ff5a1f" roughness={0.3} clearcoat={1} />
        </mesh>
      </Float>
      <Float speed={1.7} floatIntensity={1}>
        <mesh position={[-1.55, -0.2, 0.9]} rotation={[0.8, 0.4, 0]} castShadow>
          <torusGeometry args={[0.16, 0.07, 24, 48]} />
          <meshPhysicalMaterial color="#b8b2a7" roughness={0.3} clearcoat={1} />
        </mesh>
      </Float>
    </group>
  );
}

function Keys({ color }: { color: string }) {
  const ref = useRef<THREE.InstancedMesh>(null);
  const cols = 13;
  const rows = 5;
  useEffect(() => {
    if (!ref.current) return;
    const m = new THREE.Matrix4();
    let k = 0;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        m.makeTranslation(-1.38 + c * 0.23, 0, -0.62 + r * 0.22);
        ref.current.setMatrixAt(k++, m);
      }
    }
    ref.current.instanceMatrix.needsUpdate = true;
  }, []);
  return (
    <instancedMesh ref={ref} args={[undefined, undefined, cols * rows]} position={[0, 0.07, -0.05]}>
      <boxGeometry args={[0.19, 0.025, 0.18]} />
      <meshStandardMaterial color={color} roughness={0.55} />
    </instancedMesh>
  );
}

function Laptop({ active, dark }: { active: boolean; dark: boolean }) {
  const lid = useRef<THREE.Group>(null);
  const root = useRef<THREE.Group>(null);
  const screen = useMemo(() => createScreen(), []);
  const state = useRef({ open: 0, power: 0, typed: 0 });
  useEffect(() => () => screen.dispose(), [screen]);
  const shell = dark ? "#2b2b2e" : "#d9d8d4";

  useFrame((s, dt) => {
    const st = state.current;
    st.open = THREE.MathUtils.damp(st.open, active ? 1 : 0, 2.4, dt);
    const opened = st.open > 0.92;
    st.power = THREE.MathUtils.damp(st.power, opened ? 1 : 0, 3, dt);
    st.typed = opened ? (st.typed + dt * 0.11) % 1.35 : 0;
    screen.draw(Math.min(1, st.typed), st.power);
    if (lid.current) lid.current.rotation.x = -st.open * 1.78;
    if (root.current) {
      const t = s.clock.elapsedTime;
      root.current.rotation.y = THREE.MathUtils.damp(root.current.rotation.y, -0.42 + Math.sin(t * 0.3) * 0.08 + s.pointer.x * 0.2, 2.5, dt);
      root.current.rotation.x = THREE.MathUtils.damp(root.current.rotation.x, -s.pointer.y * 0.06, 2.5, dt);
    }
  });

  return (
    <group ref={root} position={[0, -0.75, 0]}>
      <Float speed={1.2} rotationIntensity={0.05} floatIntensity={0.25}>
        <RoundedBox args={[3.4, 0.12, 2.3]} radius={0.05} smoothness={6} castShadow>
          <meshPhysicalMaterial color={shell} metalness={0.75} roughness={0.32} clearcoat={0.4} />
        </RoundedBox>
        <mesh position={[0, 0.061, -0.1]} rotation-x={-Math.PI / 2}>
          <planeGeometry args={[3.1, 1.2]} />
          <meshStandardMaterial color={dark ? "#1a1a1c" : "#c4c3bf"} roughness={0.7} />
        </mesh>
        <Keys color={dark ? "#111112" : "#1c1c1e"} />
        <RoundedBox args={[1.15, 0.006, 0.62]} radius={0.003} position={[0, 0.062, 0.78]}>
          <meshPhysicalMaterial color={dark ? "#333336" : "#cfcecb"} metalness={0.5} roughness={0.25} clearcoat={1} />
        </RoundedBox>
        <group ref={lid} position={[0, 0.06, -1.15]}>
          <group position={[0, 0.05, 1.15]}>
            <RoundedBox args={[3.4, 0.08, 2.3]} radius={0.03} smoothness={6} castShadow>
              <meshPhysicalMaterial color={shell} metalness={0.75} roughness={0.32} clearcoat={0.4} />
            </RoundedBox>
            <mesh position={[0, -0.043, 0]} rotation-x={Math.PI / 2}>
              <planeGeometry args={[3.28, 2.18]} />
              <meshBasicMaterial color="#050506" />
            </mesh>
            <mesh position={[0, -0.045, 0.02]} rotation-x={Math.PI / 2}>
              <planeGeometry args={[3.08, 1.92]} />
              <meshBasicMaterial map={screen.texture} toneMapped={false} />
            </mesh>
            <mesh position={[0, 0.043, 0]} rotation-x={-Math.PI / 2}>
              <circleGeometry args={[0.16, 48]} />
              <meshPhysicalMaterial color="#ff5a1f" metalness={0.4} roughness={0.25} clearcoat={1} />
            </mesh>
          </group>
        </group>
      </Float>
      <ContactShadows position={[0, -0.1, 0]} opacity={dark ? 0.75 : 0.45} scale={9} blur={2.4} far={2.5} color="#000000" />
    </group>
  );
}

export default function Scene3D({ variant = "glass", active = true }: { variant?: SceneVariant; active?: boolean }) {
  const dark = useIsDark();
  return (
    <Canvas
      frameloop={active || variant === "laptop" ? "always" : "never"}
      dpr={[1, 1.75]}
      camera={{ position: variant === "laptop" ? [0, 2.6, 6.4] : [0, 0, 6], fov: variant === "laptop" ? 36 : 45 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      onCreated={({ camera }) => variant === "laptop" && camera.lookAt(0, 0.15, 0)}
    >
      <Suspense fallback={null}>
        <ambientLight intensity={dark ? 0.35 : 0.7} />
        <directionalLight position={[4, 5, 3]} intensity={dark ? 1.8 : 2.4} />
        <StudioEnv />
        {variant === "glass" && <GlassComposition dark={dark} />}
        {variant === "liquid" && <Liquid />}
        {variant === "panels" && <Panels />}
        {variant === "laptop" && <Laptop active={active} dark={dark} />}
        {variant !== "laptop" && <Rig />}
      </Suspense>
    </Canvas>
  );
}
