import { Canvas, useFrame } from "@react-three/fiber";
import {
  OrbitControls,
  Stars,
  useTexture,
  Html
} from "@react-three/drei";
import { EffectComposer, Bloom } from "@react-three/postprocessing";
import { useRef } from "react";
import * as THREE from "three";
import { motion } from "framer-motion";

/* 🌍 EARTH */
function Earth() {
  const meshRef = useRef();
  const texture = useTexture("/earth.png");

  useFrame(() => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.0015;
    }
  });

  return (
    <>
      <mesh ref={meshRef}>
        <sphereGeometry args={[2, 128, 128]} />
        <meshStandardMaterial map={texture} />
      </mesh>

      {/* glow */}
      <mesh>
        <sphereGeometry args={[2.2, 128, 128]} />
        <meshBasicMaterial
          color="#3b82f6"
          transparent
          opacity={0.15}
        />
      </mesh>
    </>
  );
}

/* 🌐 ORBIT */
function OrbitLine({ radius, speed, color }) {
  const ref = useRef();

  useFrame(() => {
    if (ref.current) {
      ref.current.rotation.y += speed;
      ref.current.rotation.x += speed * 0.5;
    }
  });

  const curve = new THREE.EllipseCurve(
    0,
    0,
    radius,
    radius * 0.6,
    0,
    2 * Math.PI
  );

  const points = curve.getPoints(150);
  const geometry = new THREE.BufferGeometry().setFromPoints(points);

  return (
    <line ref={ref}>
      <primitive object={geometry} attach="geometry" />
      <lineBasicMaterial color={color} />
    </line>
  );
}

/* 🔵 NODE */
function Node({ radius, speed, label, color }) {
  const ref = useRef();
  let angle = Math.random() * Math.PI * 2;

  useFrame(() => {
    angle += speed;

    if (ref.current) {
      ref.current.position.x = Math.cos(angle) * radius;
      ref.current.position.z = Math.sin(angle) * radius;
    }
  });

  return (
    <group ref={ref}>
      <mesh>
        <sphereGeometry args={[0.1, 32, 32]} />
        <meshBasicMaterial color={color} />
      </mesh>

      <Html distanceFactor={10}>
        <div style={{ color: "white", fontSize: "12px" }}>
          {label}
        </div>
      </Html>
    </group>
  );
}

/* 🎥 CAMERA */
function CameraAnimation() {
  useFrame((state) => {
    const t = state.clock.getElapsedTime();

    state.camera.position.x = Math.sin(t * 0.15) * 6;
    state.camera.position.z = Math.cos(t * 0.15) * 6;
    state.camera.position.y = Math.sin(t * 0.1) * 1.2;

    state.camera.lookAt(0, 0, 0);
  });

  return null;
}

/* 🌌 MAIN */
function GlobeIntro() {
  return (
    <div
      style={{
        position: "fixed",   // ✅ VERY IMPORTANT (fixes your layout issue)
        top: 0,
        left: 0,
        width: "100vw",
        height: "100vh",
        background: "black",
        zIndex: 9999,
        overflow: "hidden"
      }}
    >
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2 }}
        style={{ width: "100%", height: "100%" }}
      >
        <Canvas camera={{ position: [0, 0, 6] }}>
          {/* lights */}
          <ambientLight intensity={0.3} />
          <pointLight position={[5, 5, 5]} intensity={2} />
          <pointLight position={[-5, -5, -5]} color="#00ffff" />

          {/* stars */}
          <Stars radius={150} depth={60} count={5000} />

          <CameraAnimation />
          <Earth />

          {/* orbits */}
          <OrbitLine radius={3} speed={0.002} color="#00ffff" />
          <OrbitLine radius={3.3} speed={0.0015} color="#f97316" />
          <OrbitLine radius={3.6} speed={0.001} color="#ffffff" />

          {/* nodes */}
          <Node radius={3} speed={0.01} label="A" color="#3b82f6" />
          <Node radius={3.3} speed={0.008} label="B" color="#f97316" />
          <Node radius={3.6} speed={0.006} label="S" color="#22c55e" />

          <OrbitControls enableZoom={false} />

          <EffectComposer>
            <Bloom intensity={1.2} luminanceThreshold={0.2} />
          </EffectComposer>
        </Canvas>
      </motion.div>

      {/* TITLE */}
      <motion.h1
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.5 }}
        style={{
          position: "absolute",
          top: "40%",
          width: "100%",
          textAlign: "center",
          fontSize: "64px",
          fontWeight: "800",
          background: "linear-gradient(to right, #60a5fa, #34d399)",
          WebkitBackgroundClip: "text",
          color: "transparent"
        }}
      >
        ChainMetrics
      </motion.h1>

      {/* vignette */}
      <div
        style={{
          position: "absolute",
          width: "100%",
          height: "100%",
          background:
            "radial-gradient(circle, transparent 40%, rgba(0,0,0,0.8))"
        }}
      />
    </div>
  );
}

export default GlobeIntro;