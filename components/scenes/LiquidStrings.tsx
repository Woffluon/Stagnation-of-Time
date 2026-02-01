import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { liquidVertexShader, liquidFragmentShader } from '../../utils/shaders';
import { useDisposable } from '../../hooks/useDisposable';
import type { BaseShaderUniforms } from '../../types/shaders';

const isMobile = /iPhone|iPad|Android/i.test(navigator.userAgent);
const STRING_COUNT = isMobile ? 100 : 300;
const HEIGHT = 15;

export const LiquidStrings: React.FC = () => {
  const meshRef = useRef<THREE.InstancedMesh>(null);

  const { offsets, lengths, thickness } = useMemo(() => {
    const offsets = new Float32Array(STRING_COUNT * 3);
    const lengths = new Float32Array(STRING_COUNT);
    const thickness = new Float32Array(STRING_COUNT);

    for (let i = 0; i < STRING_COUNT; i++) {
      // Randomly distributed in a 10x10 area
      offsets[i * 3] = (Math.random() - 0.5) * 15;
      offsets[i * 3 + 1] = 0; // All start from top anchor
      offsets[i * 3 + 2] = (Math.random() - 0.5) * 8;

      lengths[i] = 5 + Math.random() * HEIGHT;
      thickness[i] = 0.5 + Math.random() * 1.5;
    }
    return { offsets, lengths, thickness };
  }, []);

  const uniforms = useMemo<BaseShaderUniforms>(
    () => ({
      uTime: { value: 0 },
    }),
    []
  );

  useDisposable(meshRef);

  useFrame((state) => {
    if (meshRef.current) {
      uniforms.uTime.value = state.clock.elapsedTime;
    }
  });

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, STRING_COUNT]}>
      {/* Tall thin cylinder */}
      <cylinderGeometry args={[0.05, 0.02, 1.0, 8, 16]} />
      <shaderMaterial
        vertexShader={liquidVertexShader}
        fragmentShader={liquidFragmentShader}
        uniforms={uniforms}
        side={THREE.DoubleSide}
      />
      <instancedBufferAttribute attach="geometry-attributes-aOffset" args={[offsets, 3]} />
      <instancedBufferAttribute attach="geometry-attributes-aLength" args={[lengths, 1]} />
      <instancedBufferAttribute attach="geometry-attributes-aThickness" args={[thickness, 1]} />
    </instancedMesh>
  );
};
