import React, { useRef, useEffect, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Billboard } from '@react-three/drei';
import * as THREE from 'three';
import { useDisposable } from '../../hooks/useDisposable';

export const TheVoid: React.FC = () => {
  const sphereRef = useRef<THREE.Mesh>(null);
  const glowMeshRef = useRef<THREE.Mesh>(null);

  useDisposable(sphereRef);
  useDisposable(glowMeshRef);

  // Cache texture creation with useMemo
  const glowTexture = useMemo(() => createGlowTexture(), []);

  useEffect(() => {
    // Assign cached texture to material
    if (glowMeshRef.current) {
      const material = glowMeshRef.current.material as THREE.MeshBasicMaterial;
      material.map = glowTexture;
      material.needsUpdate = true;
    }

    return () => {
      // Dispose programmatically created texture on unmount
      glowTexture.dispose();
    };
  }, [glowTexture]);

  useFrame((state) => {
    if (sphereRef.current) {
      // Subtle breathing scale
      const scale = 1 + Math.sin(state.clock.elapsedTime * 2) * 0.05;
      sphereRef.current.scale.set(scale, scale, scale);
    }
  });

  return (
    <group>
      {/* The Singularity */}
      <mesh ref={sphereRef}>
        <sphereGeometry args={[0.3, 32, 32]} />
        <meshBasicMaterial color="white" />
      </mesh>

      {/* Inner Light */}
      <pointLight intensity={2} distance={10} decay={2} color="white" />

      {/* Halo / Glow Effect using Billboard to always face camera */}
      <Billboard>
        <mesh ref={glowMeshRef} position={[0, 0, -0.1]}>
          <planeGeometry args={[4, 4]} />
          <meshBasicMaterial
            color="#ffffff"
            transparent
            opacity={0.3}
            depthWrite={false}
          />
        </mesh>
      </Billboard>
    </group>
  );
};

// Helper to create a soft glow texture programmatically
function createGlowTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const gradient = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
    gradient.addColorStop(0, 'rgba(255, 255, 255, 1)');
    gradient.addColorStop(0.2, 'rgba(255, 255, 255, 0.4)');
    gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 64, 64);
  }
  const texture = new THREE.CanvasTexture(canvas);
  return texture;
}
