import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { rainVertexShader, rainFragmentShader } from '../../utils/shaders';
import { useDisposable } from '../../hooks/useDisposable';
import type { RainShaderUniforms } from '../../types/shaders';

const isMobile = /iPhone|iPad|Android/i.test(navigator.userAgent);
const RAIN_PARTICLE_COUNT = isMobile ? 500 : 1500;
// Reduced from 20 to 7. This ensures the rain stays local to Stage 3 and doesn't bleed into Stage 2.
const RAIN_HEIGHT_RANGE = 7;

export const UpwardRain: React.FC = () => {
  const meshRef = useRef<THREE.InstancedMesh>(null);

  // Generate attribute data for instances
  const { offsets, speeds, scales } = useMemo(() => {
    const offsets = new Float32Array(RAIN_PARTICLE_COUNT * 3);
    const speeds = new Float32Array(RAIN_PARTICLE_COUNT);
    const scales = new Float32Array(RAIN_PARTICLE_COUNT);

    for (let i = 0; i < RAIN_PARTICLE_COUNT; i++) {
      // X and Z scattered randomly in a volume
      offsets[i * 3] = (Math.random() - 0.5) * 20;
      // Y distributed along height
      offsets[i * 3 + 1] = (Math.random() - 0.5) * RAIN_HEIGHT_RANGE;
      offsets[i * 3 + 2] = (Math.random() - 0.5) * 10;

      // Random speed for upward movement
      speeds[i] = Math.random() * 2.0 + 0.5;

      // Random thickness
      scales[i] = Math.random() * 0.5 + 0.5;
    }
    return { offsets, speeds, scales };
  }, []);

  const uniforms = useMemo<RainShaderUniforms>(
    () => ({
      uTime: { value: 0 },
      uHeightRange: { value: RAIN_HEIGHT_RANGE }
    }),
    []
  );

  useDisposable(meshRef);

  useFrame((state) => {
    if (meshRef.current) {
      // All movement logic is in the vertex shader for performance
      uniforms.uTime.value = state.clock.elapsedTime;
    }
  });

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, RAIN_PARTICLE_COUNT]}>
      {/* Elongated Cylinder/Capsule for the droplet */}
      <cylinderGeometry args={[0.02, 0.02, 1.0, 6]} />

      <shaderMaterial
        vertexShader={rainVertexShader}
        fragmentShader={rainFragmentShader}
        uniforms={uniforms}
        transparent={true}
        depthWrite={false} // Better for dense transparent particles
        side={THREE.DoubleSide}
      />

      {/* Attach attributes to geometry so shader can access them */}
      <instancedBufferAttribute attach="geometry-attributes-aOffset" args={[offsets, 3]} />
      <instancedBufferAttribute attach="geometry-attributes-aSpeed" args={[speeds, 1]} />
      <instancedBufferAttribute attach="geometry-attributes-aScale" args={[scales, 1]} />
    </instancedMesh>
  );
};