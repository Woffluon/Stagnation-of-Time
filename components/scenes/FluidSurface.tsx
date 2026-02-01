import React, { useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { useDisposable } from '../../hooks/useDisposable';

const isMobile = /iPhone|iPad|Android/i.test(navigator.userAgent);

// Vertex Shader - Fluid displacement with mouse interaction
const vertexShader = `
  uniform float uTime;
  uniform vec2 uMouse;
  uniform float uMouseInfluence;
  
  varying vec2 vUv;
  varying float vElevation;
  varying vec3 vNormal;
  
  // Smooth noise function
  vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec2 mod289(vec2 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec3 permute(vec3 x) { return mod289(((x*34.0)+1.0)*x); }

  float snoise(vec2 v) {
    const vec4 C = vec4(0.211324865405187, 0.366025403784439, -0.577350269189626, 0.024390243902439);
    vec2 i  = floor(v + dot(v, C.yy));
    vec2 x0 = v -   i + dot(i, C.xx);
    vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
    vec4 x12 = x0.xyxy + C.xxzz;
    x12.xy -= i1;
    i = mod289(i);
    vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));
    vec3 m = max(0.5 - vec3(dot(x0,x0), dot(x12.xy,x12.xy), dot(x12.zw,x12.zw)), 0.0);
    m = m*m;
    m = m*m;
    vec3 x = 2.0 * fract(p * C.www) - 1.0;
    vec3 h = abs(x) - 0.5;
    vec3 ox = floor(x + 0.5);
    vec3 a0 = x - ox;
    m *= 1.79284291400159 - 0.85373472095314 * (a0*a0 + h*h);
    vec3 g;
    g.x  = a0.x  * x0.x  + h.x  * x0.y;
    g.yz = a0.yz * x12.xz + h.yz * x12.yw;
    return 130.0 * dot(m, g);
  }
  
  void main() {
    vUv = uv;
    vec3 pos = position;
    
    // Multi-octave noise for organic water movement
    float noise1 = snoise(uv * 3.0 + uTime * 0.15);
    float noise2 = snoise(uv * 6.0 - uTime * 0.1) * 0.5;
    float noise3 = snoise(uv * 12.0 + uTime * 0.05) * 0.25;
    
    float elevation = (noise1 + noise2 + noise3) * 0.4;
    
    // Mouse interaction - create ripples
    vec2 mouseUv = uMouse * 0.5 + 0.5; // Convert from -1,1 to 0,1
    float distToMouse = length(uv - mouseUv);
    float mouseWave = sin(distToMouse * 15.0 - uTime * 3.0) * exp(-distToMouse * 3.0);
    elevation += mouseWave * uMouseInfluence * 0.6;
    
    // Slow breathing motion
    elevation += sin(uTime * 0.5 + uv.x * 2.0) * 0.1;
    
    pos.z += elevation;
    vElevation = elevation;
    
    // Calculate normal for lighting
    vec3 tangent = vec3(1.0, 0.0, 0.0);
    vec3 bitangent = vec3(0.0, 1.0, 0.0);
    vNormal = normalize(cross(tangent, bitangent));
    
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

// Fragment Shader - Water-like appearance
const fragmentShader = `
  uniform float uTime;
  uniform vec2 uMouse;
  
  varying vec2 vUv;
  varying float vElevation;
  varying vec3 vNormal;
  
  void main() {
    // Deep water colors
    vec3 deepColor = vec3(0.02, 0.05, 0.15);
    vec3 surfaceColor = vec3(0.3, 0.5, 0.7);
    vec3 highlightColor = vec3(0.6, 0.8, 1.0);
    
    // Color based on elevation
    float elevationFactor = (vElevation + 0.5) * 0.5;
    vec3 waterColor = mix(deepColor, surfaceColor, elevationFactor);
    
    // Add highlights on peaks
    float highlight = smoothstep(0.3, 0.6, vElevation);
    waterColor = mix(waterColor, highlightColor, highlight * 0.4);
    
    // Subtle shimmer
    float shimmer = sin(vUv.x * 30.0 + uTime * 2.0) * sin(vUv.y * 30.0 - uTime * 1.5);
    shimmer = shimmer * 0.5 + 0.5;
    waterColor += shimmer * 0.05;
    
    // Fresnel-like edge glow
    float edge = 1.0 - abs(vElevation);
    waterColor += edge * 0.1 * vec3(0.4, 0.6, 0.8);
    
    // Depth fade at edges
    float alpha = smoothstep(0.0, 0.1, vUv.x) * smoothstep(1.0, 0.9, vUv.x) *
                  smoothstep(0.0, 0.1, vUv.y) * smoothstep(1.0, 0.9, vUv.y);
    
    gl_FragColor = vec4(waterColor, alpha * 0.95);
  }
`;

interface FluidSurfaceProps {
  mouse: React.MutableRefObject<THREE.Vector2>;
}

export const FluidSurface: React.FC<FluidSurfaceProps> = ({ mouse }) => {
  const meshRef = useRef<THREE.Mesh>(null);
  const { viewport } = useThree();
  
  // Smooth mouse tracking
  const smoothMouse = useRef(new THREE.Vector2(0, 0));
  const mouseInfluence = useRef(0);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(0, 0) },
      uMouseInfluence: { value: 0 },
    }),
    []
  );

  useDisposable(meshRef);

  useFrame((state: any) => {
    if (!meshRef.current) return;

    uniforms.uTime.value = state.clock.elapsedTime;

    // Smooth mouse interpolation with inertia
    smoothMouse.current.lerp(mouse.current, 0.05);
    uniforms.uMouse.value.copy(smoothMouse.current);

    // Mouse influence fades over time
    const mouseDelta = mouse.current.distanceTo(smoothMouse.current);
    const targetInfluence = Math.min(mouseDelta * 10, 1);
    mouseInfluence.current = THREE.MathUtils.lerp(
      mouseInfluence.current,
      targetInfluence,
      0.1
    );
    uniforms.uMouseInfluence.value = mouseInfluence.current;

    // Gentle rotation
    meshRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.1) * 0.05;
  });

  // Responsive sizing
  const size = Math.max(viewport.width, viewport.height) * 1.2;
  const segments = isMobile ? 64 : 128;

  return (
    <mesh ref={meshRef} rotation={[-Math.PI / 2.2, 0, 0]} position={[0, -1.5, 0]}>
      <planeGeometry args={[size, size, segments, segments]} />
      <shaderMaterial
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
        side={THREE.DoubleSide}
        transparent
        depthWrite={false}
      />
    </mesh>
  );
};
