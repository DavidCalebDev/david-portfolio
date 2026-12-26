"use client";

import { useRef, useMemo, useState, useEffect } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

function WireframeCluster() {
    const groupRef = useRef<THREE.Group>(null);
    const innerRef = useRef<THREE.Mesh>(null);
    const outerRef = useRef<THREE.Mesh>(null);
    const mouse = useRef({ x: 0, y: 0 });
    const { viewport } = useThree();

    useEffect(() => {
        const handleMove = (e: PointerEvent) => {
            mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
            mouse.current.y = (e.clientY / window.innerHeight) * 2 - 1;
        };
        window.addEventListener("pointermove", handleMove);
        return () => window.removeEventListener("pointermove", handleMove);
    }, []);

    useFrame(() => {
        if (!groupRef.current || !innerRef.current || !outerRef.current) return;
        const targetY = mouse.current.x * 0.6;
        const targetX = mouse.current.y * 0.4;
        groupRef.current.rotation.y += (targetY - groupRef.current.rotation.y) * 0.04;
        groupRef.current.rotation.x += (targetX - groupRef.current.rotation.x) * 0.04;
        innerRef.current.rotation.z += 0.0015;
        outerRef.current.rotation.z -= 0.001;
    });

    const offsetX = viewport.width < 7 ? 0 : 2.3;
    const scale = viewport.width < 7 ? 0.75 : 1;

    return (
        <group ref={groupRef} position={[offsetX, 0, 0]} scale={scale}>
            <mesh ref={innerRef}>
                <icosahedronGeometry args={[2.1, 1]} />
                <meshBasicMaterial color="#7c5cff" wireframe transparent opacity={0.55} />
            </mesh>
            <mesh ref={outerRef}>
                <icosahedronGeometry args={[2.6, 0]} />
                <meshBasicMaterial color="#3ad6d9" wireframe transparent opacity={0.25} />
            </mesh>
        </group>
    );
}

function ParticleField() {
    const pointsRef = useRef<THREE.Points>(null);
    const positions = useMemo(() => {
        const count = 220;
        const arr = new Float32Array(count * 3);
        for (let i = 0; i < count * 3; i++) arr[i] = (Math.random() - 0.5) * 18;
        return arr;
    }, []);

    useFrame(() => {
        if (pointsRef.current) pointsRef.current.rotation.y += 0.0004;
    });

    return (
        <points ref={pointsRef}>
            <bufferGeometry>
                <bufferAttribute attach="attributes-position" args={[positions, 3]} />
            </bufferGeometry>
            <pointsMaterial color="#f3f2f7" size={0.02} transparent opacity={0.5} />
        </points>
    );
}

export default function HeroScene() {
    const [mounted, setMounted] = useState(false);
    const [supportsWebGL, setSupportsWebGL] = useState(true);
    const [visible, setVisible] = useState(true);
    const [phone, setPhone] = useState(false);
    const box = useRef<HTMLDivElement>(null);

    // Draw only while the hero is on screen.
    useEffect(() => {
        if (!box.current) return;
        const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
        observer.observe(box.current);
        return () => observer.disconnect();
    }, [mounted, supportsWebGL]);

    useEffect(() => {
        setMounted(true);
        setPhone(window.matchMedia("(max-width: 767px)").matches);
        try {
            const canvas = document.createElement("canvas");
            const gl = canvas.getContext("webgl") || canvas.getContext("experimental-webgl");
            if (!gl) setSupportsWebGL(false);
        } catch {
            setSupportsWebGL(false);
        }
    }, []);

    // Graceful fallback: static gradient glow for devices without WebGL, or before mount (avoids hydration mismatch)
    if (!mounted || !supportsWebGL) {
        return (
            <div
                className="absolute inset-0 pointer-events-none"
                style={{
                    background: "radial-gradient(circle at 70% 40%, rgba(124,92,255,0.25), transparent 55%)",
                }}
            />
        );
    }

    return (
        <div ref={box} className="absolute inset-0 pointer-events-none">
            <Canvas frameloop={visible ? "always" : "never"} camera={{ position: [0, 0, 7], fov: 45 }} dpr={phone ? 1 : [1, 1.5]} gl={{ antialias: !phone, alpha: true, powerPreference: "low-power" }}>
                <WireframeCluster />
                <ParticleField />
            </Canvas>
        </div>
    );
}
