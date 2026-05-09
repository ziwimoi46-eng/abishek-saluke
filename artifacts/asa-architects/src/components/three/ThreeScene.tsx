import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Stars } from "@react-three/drei";
import * as THREE from "three";

function FloatingWireframe({ position, rotation, scale, speed }: {
  position: [number, number, number];
  rotation: [number, number, number];
  scale: number;
  speed: number;
}) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame(() => {
    if (!ref.current) return;
    ref.current.rotation.x += speed * 0.003;
    ref.current.rotation.y += speed * 0.005;
    ref.current.rotation.z += speed * 0.002;
  });
  return (
    <mesh ref={ref} position={position} rotation={rotation} scale={scale}>
      <boxGeometry args={[1, 1, 1]} />
      <meshBasicMaterial color="#c8a96e" wireframe opacity={0.35} transparent />
    </mesh>
  );
}

function FloatingTorus({ position, speed }: { position: [number, number, number]; speed: number }) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame(() => {
    if (!ref.current) return;
    ref.current.rotation.x += speed * 0.002;
    ref.current.rotation.z += speed * 0.004;
  });
  return (
    <mesh ref={ref} position={position} scale={0.7}>
      <torusGeometry args={[1, 0.3, 8, 24]} />
      <meshBasicMaterial color="#a07840" wireframe opacity={0.25} transparent />
    </mesh>
  );
}

function FloatingOcta({ position, speed }: { position: [number, number, number]; speed: number }) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame(() => {
    if (!ref.current) return;
    ref.current.rotation.x += speed * 0.004;
    ref.current.rotation.y += speed * 0.003;
  });
  return (
    <mesh ref={ref} position={position} scale={0.8}>
      <octahedronGeometry args={[1]} />
      <meshBasicMaterial color="#c8a96e" wireframe opacity={0.3} transparent />
    </mesh>
  );
}

function Particles({ count = 700 }: { count?: number }) {
  const mesh = useRef<THREE.Points>(null);
  const { positions, colors } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 20;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 12;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 10;
      const warm = 0.5 + Math.random() * 0.3;
      colors[i * 3] = warm;
      colors[i * 3 + 1] = warm * 0.7;
      colors[i * 3 + 2] = warm * 0.3;
    }
    return { positions, colors };
  }, [count]);

  useFrame((state) => {
    if (!mesh.current) return;
    mesh.current.rotation.y = state.clock.elapsedTime * 0.02;
    mesh.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.01) * 0.05;
  });

  return (
    <points ref={mesh}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.04} vertexColors transparent opacity={0.7} sizeAttenuation />
    </points>
  );
}

function CameraRig({ mouseX, mouseY }: { mouseX: number; mouseY: number }) {
  useFrame((state) => {
    state.camera.position.x += (mouseX * 0.5 - state.camera.position.x) * 0.05;
    state.camera.position.y += (-mouseY * 0.3 - state.camera.position.y) * 0.05;
    state.camera.lookAt(0, 0, 0);
  });
  return null;
}

function ArchLines() {
  const lines = useMemo(() => {
    const result = [];
    for (let i = 0; i < 6; i++) {
      const points = [
        new THREE.Vector3(-8, -3 + i * 1.2, -5),
        new THREE.Vector3(8, -3 + i * 1.2, -5),
      ];
      const geometry = new THREE.BufferGeometry().setFromPoints(points);
      result.push({ geometry, key: i });
    }
    return result;
  }, []);

  return (
    <>
      {lines.map(({ geometry, key }) => (
        <line key={key} geometry={geometry}>
          <lineBasicMaterial color="#c8a96e" opacity={0.06} transparent />
        </line>
      ))}
    </>
  );
}

export default function ThreeScene({ mouseX, mouseY }: { mouseX: number; mouseY: number }) {
  return (
    <Canvas
      camera={{ position: [0, 0, 6], fov: 60 }}
      style={{ position: "absolute", inset: 0 }}
      gl={{ antialias: true, alpha: true }}
    >
      <color attach="background" args={["#080810"]} />
      <ambientLight intensity={0.15} color="#c8a96e" />
      <pointLight position={[4, 4, 3]} intensity={1.2} color="#c8a96e" distance={15} />
      <pointLight position={[-4, -2, 2]} intensity={0.6} color="#a07840" distance={12} />
      <pointLight position={[0, -4, 4]} intensity={0.4} color="#805030" distance={10} />
      <CameraRig mouseX={mouseX} mouseY={mouseY} />
      <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.5}>
        <FloatingWireframe position={[-3.5, 1.5, -2]} rotation={[0.3, 0.5, 0.1]} scale={1.4} speed={0.8} />
      </Float>
      <Float speed={1.2} rotationIntensity={0.2} floatIntensity={0.4}>
        <FloatingWireframe position={[3.2, -1.2, -1]} rotation={[0.8, 0.2, 0.4]} scale={0.9} speed={1.2} />
      </Float>
      <Float speed={0.8} rotationIntensity={0.4} floatIntensity={0.6}>
        <FloatingTorus position={[2.5, 2, -3]} speed={0.7} />
      </Float>
      <Float speed={1.1} rotationIntensity={0.3} floatIntensity={0.5}>
        <FloatingOcta position={[-2.8, -1.8, -1.5]} speed={1.0} />
      </Float>
      <Particles count={700} />
      <ArchLines />
      <Stars radius={50} depth={30} count={300} factor={2} saturation={0} fade speed={0.5} />
    </Canvas>
  );
}
