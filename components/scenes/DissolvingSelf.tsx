import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { dissolveVertexShader, dissolveFragmentShader } from '../../utils/shaders';
import { useDisposable } from '../../hooks/useDisposable';
import type { BaseShaderUniforms } from '../../types/shaders';

export const DissolvingSelf: React.FC = () => {
  const meshRef = useRef<THREE.Mesh>(null);
  const particlesRef = useRef<THREE.Points>(null);
  const isMobile = /iPhone|iPad|Android/i.test(navigator.userAgent);

  const uniforms = useMemo<BaseShaderUniforms>(
    () => ({
      uTime: { value: 0 },
    }),
    []
  );

  useDisposable(meshRef);
  useDisposable(particlesRef);

  // Particle System Data - Reduced for mobile
  const particleCount = isMobile ? 800 : 2000;
  const positions = useMemo(() => {
    const pos = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      // Sphere distribution
      const r = 2 + Math.random() * 4;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = r * Math.cos(phi);
    }
    return pos;
  }, []);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (meshRef.current) {
      uniforms.uTime.value = t;
      meshRef.current.rotation.y = t * 0.1;
    }
    if (particlesRef.current) {
      particlesRef.current.rotation.y = -t * 0.05;
      // Pulse scale
      const s = 1 + Math.sin(t * 0.5) * 0.1;
      particlesRef.current.scale.set(s, s, s);
    }
  });

  return (
    <group>
      {/* The Core Self - Dissolving - Mobile: 16 subdivisions, Desktop: 32 */}
      <mesh ref={meshRef}>
        <icosahedronGeometry args={[1.5, isMobile ? 16 : 32]} />
        <shaderMaterial
          vertexShader={dissolveVertexShader}
          fragmentShader={dissolveFragmentShader}
          uniforms={uniforms}
          side={THREE.FrontSide}
          transparent
        />
      </mesh>

      {/* Scattered Memories/Fragments */}
      <points ref={particlesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={particleCount}
            array={positions}
            itemSize={3}
            args={[positions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.03}
          color="#ff5500"
          transparent
          opacity={0.6}
          blending={THREE.AdditiveBlending}
        />
      </points>

      {/* Inner Black Hole Light (Negative) */}
      <pointLight position={[0, 0, 0]} intensity={0.5} color="#ff3300" distance={5} />
    </group>
  );
};
