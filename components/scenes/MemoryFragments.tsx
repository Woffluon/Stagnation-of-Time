import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useDisposable } from '../../hooks/useDisposable';

const isMobile = /iPhone|iPad|Android/i.test(navigator.userAgent);

// Vertex Shader - Floating fragments with distortion
const vertexShader = `
  uniform float uTime;
  uniform float uIndex;
  
  varying vec2 vUv;
  varying float vDistortion;
  
  // Simple noise
  float hash(float n) { return fract(sin(n) * 43758.5453123); }
  
  float noise(vec3 x) {
    vec3 p = floor(x);
    vec3 f = fract(x);
    f = f * f * (3.0 - 2.0 * f);
    float n = p.x + p.y * 57.0 + 113.0 * p.z;
    return mix(
      mix(mix(hash(n + 0.0), hash(n + 1.0), f.x),
          mix(hash(n + 57.0), hash(n + 58.0), f.x), f.y),
      mix(mix(hash(n + 113.0), hash(n + 114.0), f.x),
          mix(hash(n + 170.0), hash(n + 171.0), f.x), f.y), f.z);
  }
  
  void main() {
    vUv = uv;
    vec3 pos = position;
    
    // Each fragment has unique motion based on index
    float offset = uIndex * 0.5;
    
    // Floating motion
    float floatY = sin(uTime * 0.3 + offset) * 0.5;
    float floatX = cos(uTime * 0.2 + offset * 1.5) * 0.3;
    
    pos.x += floatX;
    pos.y += floatY;
    
    // Distortion based on position
    float distortion = noise(pos * 2.0 + uTime * 0.1);
    pos += normal * distortion * 0.1;
    
    vDistortion = distortion;
    
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

// Fragment Shader - Fading memory aesthetic
const fragmentShader = `
  uniform float uTime;
  uniform float uIndex;
  uniform vec3 uColor;
  
  varying vec2 vUv;
  varying float vDistortion;
  
  void main() {
    // Vignette effect
    vec2 center = vUv - 0.5;
    float dist = length(center);
    float vignette = 1.0 - smoothstep(0.3, 0.5, dist);
    
    // Pulsing opacity
    float pulse = sin(uTime * 0.5 + uIndex) * 0.5 + 0.5;
    float alpha = vignette * (0.3 + pulse * 0.4);
    
    // Color variation based on distortion
    vec3 color = uColor + vDistortion * 0.2;
    
    // Edge glow
    float edge = 1.0 - vignette;
    color += edge * 0.3 * uColor;
    
    gl_FragColor = vec4(color, alpha);
  }
`;

interface MemoryFragmentsProps {
  mouse: React.MutableRefObject<THREE.Vector2>;
}

export const MemoryFragments: React.FC<MemoryFragmentsProps> = ({ mouse }) => {
  const groupRef = useRef<THREE.Group>(null);
  const fragmentCount = isMobile ? 12 : 24;

  // Generate fragment data
  const fragments = useMemo(() => {
    const frags: Array<{
      position: THREE.Vector3;
      rotation: THREE.Euler;
      scale: number;
      color: THREE.Color;
      speed: number;
    }> = [];

    const colors = [
      new THREE.Color(0xff5500), // Orange
      new THREE.Color(0xffaa00), // Yellow-orange
      new THREE.Color(0xff3300), // Red
      new THREE.Color(0xffcc66), // Light orange
      new THREE.Color(0x996633), // Brown
    ];

    for (let i = 0; i < fragmentCount; i++) {
      const angle = (i / fragmentCount) * Math.PI * 2;
      const radius = 3 + Math.random() * 4;
      
      frags.push({
        position: new THREE.Vector3(
          Math.cos(angle) * radius,
          (Math.random() - 0.5) * 6,
          Math.sin(angle) * radius
        ),
        rotation: new THREE.Euler(
          Math.random() * Math.PI,
          Math.random() * Math.PI,
          Math.random() * Math.PI
        ),
        scale: 0.5 + Math.random() * 1.5,
        color: colors[Math.floor(Math.random() * colors.length)],
        speed: 0.5 + Math.random() * 0.5,
      });
    }

    return frags;
  }, [fragmentCount]);

  useDisposable(groupRef as any);

  useFrame((state: any) => {
    if (!groupRef.current) return;

    // Slow rotation influenced by mouse
    groupRef.current.rotation.y = state.clock.elapsedTime * 0.05 + mouse.current.x * 0.3;
    groupRef.current.rotation.x = mouse.current.y * 0.2;

    // Individual fragment rotations
    groupRef.current.children.forEach((child: any, i: number) => {
      if (child instanceof THREE.Mesh) {
        const speed = fragments[i].speed;
        child.rotation.x += 0.001 * speed;
        child.rotation.y += 0.002 * speed;
      }
    });
  });

  return (
    <group ref={groupRef}>
      {fragments.map((frag: any, i: number) => (
        <Fragment
          key={i}
          index={i}
          position={frag.position}
          rotation={frag.rotation}
          scale={frag.scale}
          color={frag.color}
        />
      ))}
      
      {/* Central void light */}
      <pointLight position={[0, 0, 0]} intensity={1.5} color="#ff6633" distance={8} />
    </group>
  );
};

// Individual Fragment Component
interface FragmentProps {
  index: number;
  position: THREE.Vector3;
  rotation: THREE.Euler;
  scale: number;
  color: THREE.Color;
}

const Fragment: React.FC<FragmentProps> = ({ index, position, rotation, scale, color }) => {
  const meshRef = useRef<THREE.Mesh>(null);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uIndex: { value: index },
      uColor: { value: color },
    }),
    [index, color]
  );

  useDisposable(meshRef);

  useFrame((state: any) => {
    if (meshRef.current) {
      uniforms.uTime.value = state.clock.elapsedTime;
    }
  });

  // Random geometry types for variety
  const geometryType = index % 3;
  const geometry = useMemo(() => {
    if (geometryType === 0) return <boxGeometry args={[1, 1, 0.1]} />;
    if (geometryType === 1) return <planeGeometry args={[1.2, 1.2]} />;
    return <circleGeometry args={[0.6, 6]} />;
  }, [geometryType]);

  return (
    <mesh
      ref={meshRef}
      position={position}
      rotation={rotation}
      scale={scale}
    >
      {geometry}
      <shaderMaterial
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
        side={THREE.DoubleSide}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </mesh>
  );
};
