
import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import type { Group, Mesh } from "three";

const RING_COUNT =
  typeof window !== "undefined" && window.innerWidth < 768 ? 8 : 12;

const RING_SPACING = 2.4;
const TUNNEL_LENGTH = RING_COUNT * RING_SPACING;
const RING_SEGMENTS =
  typeof window !== "undefined" && window.innerWidth < 768 ? 48 : 100;

type PointerPosition = {
  x: number;
  y: number;
};

function TunnelRings() {
  const tunnelRef = useRef<Group>(null);

  const rings = useMemo(
    () =>
      Array.from({ length: RING_COUNT }, (_, i) => ({
        z: 3 - i * RING_SPACING,
        radius: 2.6 + (i % 3) * 0.18,
        rotation: i % 2 === 0 ? 0 : 0.12,
      })),
    []
  );

  useFrame(({ clock }, delta) => {
    const tunnel = tunnelRef.current;
    if (!tunnel) return;

    tunnel.children.forEach((ring, index) => {
      ring.position.z += delta * 1.6;

      if (ring.position.z > 5) {
        ring.position.z -= TUNNEL_LENGTH;
      }

      ring.rotation.z =
        rings[index].rotation +
        Math.sin(clock.elapsedTime * 0.3 + index * 0.4) * 0.025;
    });
  });

  return (
    <group ref={tunnelRef}>
      {rings.map((ring, index) => (
        <group
          key={index}
          position={[0, 0, ring.z]}
          rotation={[0, 0, ring.rotation]}
        >
          <mesh>
            <torusGeometry args={[ring.radius, 0.018, 8, RING_SEGMENTS]} />
            <meshBasicMaterial
              color={index % 2 === 0 ? "#087bff" : "#00dfff"}
              transparent
              opacity={0.65}
            />
          </mesh>

          <mesh>
            <torusGeometry args={[ring.radius * 0.92, 0.008, 6, RING_SEGMENTS]} />
            <meshBasicMaterial
              color="#67caff"
              transparent
              opacity={0.28}
            />
          </mesh>
        </group>
      ))}
    </group>
  );
}


const PARTICLE_COUNT =
  typeof window !== "undefined" && window.innerWidth < 768 ? 60 : 140;

const particles = Array.from({ length: PARTICLE_COUNT }, () => ({
  x: (Math.random() - 0.5) * 8,
  y: (Math.random() - 0.5) * 6,
  z: -Math.random() * 28,
  size: 0.008 + Math.random() * 0.025,
  speed: 1.4 + Math.random() * 2.2,
}));

function FlyingParticles() {
  const particlesRef = useRef<Group>(null);

  useFrame((_, delta) => {
    const group = particlesRef.current;
    if (!group) return;

    group.children.forEach((particle, index) => {
      particle.position.z += particles[index].speed * delta;

      if (particle.position.z > 5) {
        particle.position.z = -28;
        particle.position.x = (Math.random() - 0.5) * 8;
        particle.position.y = (Math.random() - 0.5) * 6;
      }
    });
  });

  return (
    <group ref={particlesRef}>
      {particles.map((particle, index) => (
        <mesh
          key={index}
          position={[particle.x, particle.y, particle.z]}
        >
          <sphereGeometry args={[particle.size, 8, 8]} />
          <meshBasicMaterial
            color={index % 3 === 0 ? "#a3f3ff" : "#398aff"}
            transparent
            opacity={0.8}
          />
        </mesh>
      ))}
    </group>
  );
}

function TunnelGlow() {
  const glowRef = useRef<Mesh>(null);

  useFrame(({ clock }) => {
    const mesh = glowRef.current;
    if (!mesh) return;

    const material = mesh.material;

    if (!Array.isArray(material)) {
      material.opacity =
        0.06 + ((Math.sin(clock.elapsedTime * 1.4) + 1) / 2) * 0.08;
    }
  });

  return (
    <mesh ref={glowRef} position={[0, 0, -8]}>
      <circleGeometry args={[2.8, 64]} />
      <meshBasicMaterial
        color="#075bff"
        transparent
        opacity={0.1}
        depthWrite={false}
      />
    </mesh>
  );
}

function Scene() {
  const pointerRef = useRef<PointerPosition>({ x: 0, y: 0 });

  useEffect(() => {
    const updatePointer = (event: PointerEvent) => {
      pointerRef.current = {
        x: (event.clientX / window.innerWidth - 0.5) * 2,
        y: -(event.clientY / window.innerHeight - 0.5) * 2,
      };
    };

    window.addEventListener("pointermove", updatePointer, {
      passive: true,
    });

    return () => {
      window.removeEventListener("pointermove", updatePointer);
    };
  }, []);

  useFrame(({ camera }, delta) => {
    const { x, y } = pointerRef.current;
    const smooth = 1 - Math.exp(-delta * 2.2);

    // Camera position follows the mouse smoothly.
    camera.position.x += (x * 0.55 - camera.position.x) * smooth;
    camera.position.y += (y * 0.35 - camera.position.y) * smooth;

    // Look in the direction of the mouse to create camera rotation.
    camera.lookAt(x * 0.8, y * 0.5, -5);
  });

  return (
    <>
      <ambientLight intensity={0.5} />

      <pointLight
        position={[0, 1, 1]}
        intensity={12}
        color="#00cfff"
      />

      <pointLight
        position={[-3, 0, -4]}
        intensity={8}
        color="#315cff"
      />

      <TunnelRings />
      <FlyingParticles />
      <TunnelGlow />
    </>
  );
}

export default function Landing3DScene() {
  return (
    <div className="absolute inset-0">
      <Canvas
        camera={{
          position: [0, 0, 5.5],
          fov: 55,
          near: 0.1,
          far: 100,
        }}
        dpr={[1, window.innerWidth < 768 ? 1 : 1.5]}
        gl={{
          alpha: true,
          antialias: window.innerWidth >= 768,
          powerPreference: "high-performance",
        }}
        style={{
          width: "100%",
          height: "100%",
          background: "transparent",
        }}
      >
        <Scene />
      </Canvas>
    </div>
  );
}
