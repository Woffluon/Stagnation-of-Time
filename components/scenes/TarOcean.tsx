import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { tarVertexShader, tarFragmentShader } from '../../utils/shaders';
import * as THREE from 'three';
import { useDisposable } from '../../hooks/useDisposable';
import type { BaseShaderUniforms } from '../../types/shaders';

export const TarOcean: React.FC = () => {
  const meshRef = useRef<THREE.Mesh>(null);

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
    // Rotate x to make it a floor
    <mesh ref={meshRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, -2, 0]}>
      <planeGeometry args={[40, 40, 64, 64]} />
      <shaderMaterial
        vertexShader={tarVertexShader}
        fragmentShader={tarFragmentShader}
        uniforms={uniforms}
        side={THREE.DoubleSide}
      />
    </mesh>
  );
};
