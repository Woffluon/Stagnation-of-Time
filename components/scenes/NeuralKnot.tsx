import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { neuralVertexShader, neuralFragmentShader } from '../../utils/shaders';
import { useDisposable } from '../../hooks/useDisposable';

export const NeuralKnot: React.FC = () => {
  const meshRef = useRef<THREE.Mesh>(null);
  const isMobile = /iPhone|iPad|Android/i.test(navigator.userAgent);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
    }),
    []
  );

  useDisposable(meshRef);

  useFrame((state) => {
    if (meshRef.current) {
      uniforms.uTime.value = state.clock.elapsedTime;
      // Slow, heavy rotation
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.1;
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.15;
    }
  });

  return (
    // Reduced scale from 1.5 to 0.5 to fit within the 1.5vh vertical gap without overlapping neighbors
    <mesh ref={meshRef} scale={[0.5, 0.5, 0.5]}>
      {/* 
        TorusKnot with high segmentation for smooth vertex displacement 
        Mobile: 150x20 segments (3000 vertices), Desktop: 300x40 segments (12000 vertices)
      */}
      <torusKnotGeometry args={[2.5, 0.8, isMobile ? 150 : 300, isMobile ? 20 : 40, 2, 3]} />
      <shaderMaterial
        vertexShader={neuralVertexShader}
        fragmentShader={neuralFragmentShader}
        uniforms={uniforms}
        side={THREE.FrontSide}
      />
    </mesh>
  );
};