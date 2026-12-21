import { useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import type { Group, Mesh } from "three";

function CrystalCube() {
    const cubeRef = useRef<Group>(null);
    const crystalRef = useRef<Mesh>(null);
    const [active, setActive] = useState(false);

    useFrame(({ pointer }, delta) => {
        const cube = cubeRef.current;
        const crystal = crystalRef.current;

        if (!cube || !crystal) return;

        const smoothing = Math.min(1, delta * 2.5);
        const targetScale = active ? 1.13 : 1;

        // Continuous 3D rotation
        cube.rotation.x += delta * 0.22;
        cube.rotation.y += delta * 0.32;

        // Smooth mouse-controlled tilt
        cube.rotation.x +=
            (pointer.y * 0.35 - cube.rotation.x) * smoothing * 0.15;
        cube.rotation.y +=
            (pointer.x * 0.45 - cube.rotation.y) * smoothing * 0.15;

        // Smooth click-to-enlarge effect
        const scale = cube.scale.x;
        const nextScale =
            scale + (targetScale - scale) * Math.min(1, delta * 5);

        cube.scale.setScalar(nextScale);

        // Subtle crystal movement
        crystal.position.y = Math.sin(Date.now() * 0.001) * 0.035;
    });

    return (
        <group ref={cubeRef}>
            {/* Main faceted crystal */}
            <mesh
                ref={crystalRef}
                onClick={(event) => {
                    event.stopPropagation();
                    setActive((value) => !value);
                }}
            >
                <boxGeometry args={[1.35, 1.35, 1.35]} />
                <meshPhysicalMaterial
                    color={active ? "#6deaff" : "#237bff"}
                    metalness={0.55}
                    roughness={0.12}
                    transmission={0.12}
                    thickness={1.4}
                    ior={1.45}
                    clearcoat={1}
                    clearcoatRoughness={0.08}
                    emissive={active ? "#00cfff" : "#063bff"}
                    emissiveIntensity={active ? 1.1 : 0.35}
                    transparent
                    opacity={0.92}
                />
            </mesh>

            {/* Fine outer crystal frame */}
            <mesh>
                <boxGeometry args={[1.43, 1.43, 1.43]} />
                <meshBasicMaterial
                    color="#78eaff"
                    wireframe
                    transparent
                    opacity={active ? 0.95 : 0.65}
                />
            </mesh>

            {/* Inner geometric frame */}
            <mesh rotation={[0.35, 0.35, 0.2]}>
                <boxGeometry args={[0.95, 0.95, 0.95]} />
                <meshStandardMaterial
                    color="#58caff"
                    metalness={0.8}
                    roughness={0.18}
                    emissive="#006dff"
                    emissiveIntensity={0.7}
                    wireframe
                />
            </mesh>

            {/* Glowing corner details */}
            {[
                [-0.73, 0.73, 0.73],
                [0.73, 0.73, 0.73],
                [-0.73, -0.73, 0.73],
                [0.73, -0.73, 0.73],
                [-0.73, 0.73, -0.73],
                [0.73, 0.73, -0.73],
                [-0.73, -0.73, -0.73],
                [0.73, -0.73, -0.73],
            ].map((position, index) => (
                <mesh
                    key={index}
                    position={position as [number, number, number]}
                >
                    <sphereGeometry args={[0.045, 16, 16]} />
                    <meshBasicMaterial
                        color={active ? "#ffffff" : "#54eaff"}
                    />
                </mesh>
            ))}
        </group>
    );
}

function FloatingParticles() {
    const groupRef = useRef<Group>(null);

    const particles = useMemo(
        () =>
            Array.from({ length: 45 }, (_, index) => {
                const angle = index * 2.399;
                const radius = 1.05 + ((index * 7) % 12) * 0.075;

                return {
                    position: [
                        Math.cos(angle) * radius,
                        Math.sin(angle * 1.4) * radius,
                        Math.sin(angle) * 0.8,
                    ] as [number, number, number],
                    size: index % 6 === 0 ? 0.025 : 0.012,
                };
            }),
        []
    );

    useFrame((_, delta) => {
        if (!groupRef.current) return;

        groupRef.current.rotation.y += delta * 0.055;
        groupRef.current.rotation.x += delta * 0.025;
    });

    return (
        <group ref={groupRef}>
            {particles.map((particle, index) => (
                <mesh key={index} position={particle.position}>
                    <sphereGeometry args={[particle.size, 12, 12]} />
                    <meshBasicMaterial
                        color={index % 3 === 0 ? "#b6f8ff" : "#328bff"}
                    />
                </mesh>
            ))}
        </group>
    );
}

function CrystalScene() {
    return (
        <>
            <ambientLight intensity={0.65} />

            {/* Main cool light */}
            <directionalLight
                position={[3, 4, 5]}
                intensity={2.8}
                color="#d7f4ff"
            />

            {/* Blue rim lighting */}
            <pointLight
                position={[-3, 2, 2]}
                intensity={22}
                color="#087bff"
            />

            {/* Cyan reflections */}
            <pointLight
                position={[2, -2, 3]}
                intensity={16}
                color="#00e5ff"
            />

            {/* Backlight */}
            <pointLight
                position={[0, 3, -3]}
                intensity={12}
                color="#315cff"
            />

            <CrystalCube />
            <FloatingParticles />
        </>
    );
}

export default function InteractiveOrb() {
    return (
        <Canvas
            camera={{ position: [0, 0, 4.5], fov: 40 }}
            dpr={[1, 1.5]}
            gl={{ alpha: true, antialias: true }}
            style={{ width: "100%", height: "100%" }}
        >
            <CrystalScene />
        </Canvas>
    );
}