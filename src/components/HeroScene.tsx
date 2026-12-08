"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows, Environment, Float, Lightformer, RoundedBox } from "@react-three/drei";
import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { createLayerTexture, type LayerKind } from "./three/layers";
import { useIsDark } from "./useTheme";

const KINDS: LayerKind[] = ["code", "wire", "ui"];

function Layer({
  kind,
  index,
  spread,
  dark,
}: {
  kind: LayerKind;
  index: number;
  spread: React.RefObject<number>;
  dark: boolean;
}) {
  const texture = useMemo(() => createLayerTexture(kind), [kind]);
  useEffect(() => () => texture.dispose(), [texture]);
  const ref = useRef<THREE.Group>(null);
  const [hover, setHover] = useState(false);
  const lift = useRef(0);

  useFrame((_, dt) => {
    if (!ref.current) return;
    lift.current = THREE.MathUtils.damp(lift.current, hover ? 0.28 : 0, 6, dt);
    const offset = index - 1;
    ref.current.position.y = offset * (0.18 + spread.current * 0.72) + lift.current;
    ref.current.position.x = offset * 0.12 * spread.current;
    ref.current.position.z = -offset * 0.12 * spread.current;
  });

  return (
    <group
      ref={ref}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHover(true);
      }}
      onPointerOut={() => setHover(false)}
    >
      <RoundedBox args={[3.3, 0.07, 2.1]} radius={0.035} smoothness={4} castShadow receiveShadow>
        <meshPhysicalMaterial
          color={dark ? "#1c1c1e" : "#ffffff"}
          roughness={0.25}
          metalness={0.05}
          clearcoat={1}
          clearcoatRoughness={0.2}
        />
      </RoundedBox>
      <mesh position={[0, 0.0365, 0]} rotation-x={-Math.PI / 2}>
        <planeGeometry args={[3.2, 2]} />
        <meshBasicMaterial map={texture} toneMapped={false} transparent />
      </mesh>
    </group>
  );
}

function Stack({ dark }: { dark: boolean }) {
  const root = useRef<THREE.Group>(null);
  const spread = useRef(0);
  useFrame((s, dt) => {
    const t = s.clock.elapsedTime;
    const wave = 0.5 - 0.5 * Math.cos(t * 0.55);
    const target = wave * wave * (3 - 2 * wave);
    spread.current = THREE.MathUtils.damp(spread.current, target, 4, dt);
    if (root.current) {
      root.current.rotation.y = THREE.MathUtils.damp(
        root.current.rotation.y,
        -0.55 + Math.sin(t * 0.2) * 0.12 + s.pointer.x * 0.25,
        2.5,
        dt,
      );
      root.current.rotation.x = THREE.MathUtils.damp(root.current.rotation.x, -s.pointer.y * 0.08, 2.5, dt);
    }
  });
  return (
    <group ref={root}>
      <Float speed={1.2} rotationIntensity={0.08} floatIntensity={0.35}>
        {KINDS.map((k, i) => (
          <Layer key={k} kind={k} index={i} spread={spread} dark={dark} />
        ))}
      </Float>
      <Float speed={2} floatIntensity={1.4}>
        <mesh position={[1.9, 1.25, 0.6]} castShadow>
          <sphereGeometry args={[0.2, 64, 64]} />
          <meshPhysicalMaterial color="#ff5a1f" roughness={0.2} clearcoat={1} clearcoatRoughness={0.1} />
        </mesh>
      </Float>
      <Float speed={1.5} floatIntensity={1.1} rotationIntensity={1.2}>
        <mesh position={[-2.05, 0.75, 0.3]} rotation={[0.35, 0.5, 0]} castShadow>
          <torusGeometry args={[0.2, 0.065, 32, 64]} />
          <meshPhysicalMaterial color={dark ? "#f3f2ee" : "#141416"} roughness={0.25} clearcoat={1} />
        </mesh>
      </Float>
      <ContactShadows position={[0, -1.15, 0]} opacity={dark ? 0.7 : 0.35} scale={9} blur={2.8} far={3} color="#000000" />
    </group>
  );
}

export default function HeroScene() {
  const dark = useIsDark();
  const host = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    if (!host.current) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { rootMargin: "100px" });
    io.observe(host.current);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={host} className="h-full w-full">
      <Canvas
        frameloop={visible ? "always" : "never"}
        dpr={[1, 1.75]}
        camera={{ position: [0, 4.4, 6.6], fov: 34 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        onCreated={({ camera }) => camera.lookAt(0, 0.05, 0)}
      >
        <Suspense fallback={null}>
          <ambientLight intensity={dark ? 0.4 : 0.75} />
          <directionalLight position={[3, 6, 4]} intensity={dark ? 1.6 : 2.2} />
          <Environment resolution={256} frames={1}>
            <Lightformer form="rect" intensity={3} color="#ffffff" position={[0, 5, -5]} scale={[12, 3, 1]} />
            <Lightformer form="rect" intensity={1.6} color="#ffd8c7" position={[-6, 2, 2]} rotation-y={Math.PI / 2} scale={[8, 3, 1]} />
            <Lightformer form="rect" intensity={1.6} color="#ffffff" position={[6, 1, 2]} rotation-y={-Math.PI / 2} scale={[8, 3, 1]} />
          </Environment>
          <Stack dark={dark} />
        </Suspense>
      </Canvas>
    </div>
  );
}
