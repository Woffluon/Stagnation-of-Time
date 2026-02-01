import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { easing } from 'maath';
import { eyeVertexShader, eyeFragmentShader } from '../../utils/shaders';
import { useDisposable } from '../../hooks/useDisposable';
import type { AudioShaderUniforms } from '../../types/shaders';

interface MeltingEyeProps {
  mouse: React.MutableRefObject<THREE.Vector2>;
}

export const MeltingEye: React.FC<MeltingEyeProps> = ({ mouse }) => {
  const meshRef = useRef<THREE.Mesh>(null);

  // Custom Shader Material Uniforms
  const uniforms = useMemo<AudioShaderUniforms>(
    () => ({
      uTime: { value: 0 },
      uAudio: { value: 0 },
    }),
    []
  );

  useDisposable(meshRef);

  useFrame((state, delta) => {
    if (!meshRef.current) return;

    // Update Uniforms
    uniforms.uTime.value = state.clock.elapsedTime;

    // Simulate Audio Pulse
    const heartbeat = (Math.sin(state.clock.elapsedTime * 4) + 1) * 0.5;
    const spike = Math.pow(Math.sin(state.clock.elapsedTime * 3), 20);
    uniforms.uAudio.value = THREE.MathUtils.lerp(uniforms.uAudio.value, spike + heartbeat * 0.2, 0.1);

    // Look Logic
    const targetRotation = new THREE.Vector3(
      0,
      -mouse.current.x * 0.6,
      0
    );

    easing.dampE(
      meshRef.current.rotation,
      [targetRotation.x, targetRotation.y, targetRotation.z],
      0.8,
      delta
    );
  });

  return (
    // Position fixed to 0,0,0 to align with Stage center
    <mesh ref={meshRef} position={[0, 0, 0]}>
      <icosahedronGeometry args={[1.3, 32]} />
      <shaderMaterial
        vertexShader={eyeVertexShader}
        fragmentShader={eyeFragmentShader}
        uniforms={uniforms}
        side={THREE.FrontSide}
      />
    </mesh>
  );
};