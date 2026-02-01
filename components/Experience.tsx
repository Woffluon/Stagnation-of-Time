import React, { useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { ScrollControls, useScroll } from '@react-three/drei';
import * as THREE from 'three';
import { SCENE_CONFIG } from '../constants/scene';
const MeltingEye = React.lazy(() => import('./scenes/MeltingEye').then(module => ({ default: module.MeltingEye })));
const TarOcean = React.lazy(() => import('./scenes/TarOcean').then(module => ({ default: module.TarOcean })));
const NeuralKnot = React.lazy(() => import('./scenes/NeuralKnot').then(module => ({ default: module.NeuralKnot })));
const FluidSurface = React.lazy(() => import('./scenes/FluidSurface').then(module => ({ default: module.FluidSurface })));
import { Effects } from './effects/Effects';
import { Overlay } from './ui/Overlay';
import { useStore } from '../store/useStore';

const SceneContent: React.FC = () => {
  const scroll = useScroll();
  const { camera } = useThree();
  const mouseRef = useRef(new THREE.Vector2(0, 0));
  const isMobile = /iPhone|iPad|Android/i.test(navigator.userAgent);

  const touchRef = useRef({ x: 0, y: 0, active: false });

  // 1. Touch Event Handling (Mobile Support)
  React.useEffect(() => {
    const handleTouch = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        touchRef.current.active = true;
        const touch = e.touches[0];
        // Normalize touch coordinates to -1..1
        touchRef.current.x = (touch.clientX / window.innerWidth) * 2 - 1;
        touchRef.current.y = -(touch.clientY / window.innerHeight) * 2 + 1;
      }
    };

    window.addEventListener('touchmove', handleTouch, { passive: true });
    window.addEventListener('touchstart', handleTouch, { passive: true });

    return () => {
      window.removeEventListener('touchmove', handleTouch);
      window.removeEventListener('touchstart', handleTouch);
    };
  }, []);

  // 2. Responsive FOV & Keyboard Scroll
  React.useEffect(() => {
    // A. Responsive FOV
    const handleResize = () => {
      if (camera instanceof THREE.PerspectiveCamera) {
        const aspect = window.innerWidth / window.innerHeight;
        // Wide screens need wider FOV for better composition
        const targetFov = aspect > 1.5 ? 40 : 35;
        if (camera.fov !== targetFov) {
          camera.fov = targetFov;
          camera.updateProjectionMatrix();
        }
      }
    };
    window.addEventListener('resize', handleResize);
    handleResize(); // Initial check

    // B. Keyboard Scroll
    const handleKey = (e: KeyboardEvent) => {
      if (!scroll.el) return;
      const step = window.innerHeight * 0.1; // 10% screen height
      if (e.key === 'ArrowDown') {
        scroll.el.scrollTop += step;
      } else if (e.key === 'ArrowUp') {
        scroll.el.scrollTop -= step;
      }
    };
    window.addEventListener('keydown', handleKey);

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('keydown', handleKey);
    };
  }, [camera, scroll]);

  useFrame((state) => {
    // 3. Mouse/Touch Tracking (Smooth Transition)
    const targetX = touchRef.current.active ? touchRef.current.x : state.mouse.x;
    const targetY = touchRef.current.active ? touchRef.current.y : state.mouse.y;

    mouseRef.current.x = THREE.MathUtils.lerp(mouseRef.current.x, targetX, 0.05);
    mouseRef.current.y = THREE.MathUtils.lerp(mouseRef.current.y, targetY, 0.05);

    // --- CAMERA RIG ---
    const totalTravel = SCENE_CONFIG.VERTICAL_SPACING * 3;
    const targetCamY = -(scroll.offset * totalTravel);

    // Smooth camera Y movement
    const camYDiff = Math.abs(camera.position.y - targetCamY);
    const currentY = camYDiff > 0.001 
      ? THREE.MathUtils.lerp(camera.position.y, targetCamY, 0.08)
      : camera.position.y;

    // Responsive parallax & camera distance
    const parallaxStrength = isMobile 
      ? SCENE_CONFIG.PARALLAX_STRENGTH.MOBILE 
      : SCENE_CONFIG.PARALLAX_STRENGTH.DESKTOP;
    const cameraDistance = isMobile 
      ? SCENE_CONFIG.CAMERA_DISTANCE.MOBILE 
      : SCENE_CONFIG.CAMERA_DISTANCE.DESKTOP;

    const parallaxX = mouseRef.current.x * parallaxStrength;
    const breatheZ = Math.sin(state.clock.elapsedTime * 0.4) * SCENE_CONFIG.BREATHE_AMPLITUDE;

    // Dynamic Fog
    if (state.scene.fog) {
      const fogDensity = SCENE_CONFIG.FOG_DENSITY.MIN + scroll.offset * (SCENE_CONFIG.FOG_DENSITY.MAX - SCENE_CONFIG.FOG_DENSITY.MIN);
      const currentFogDensity = (state.scene.fog as THREE.FogExp2).density;
      const fogDiff = Math.abs(currentFogDensity - fogDensity);
      
      if (fogDiff > 0.0001) {
        (state.scene.fog as THREE.FogExp2).density = THREE.MathUtils.lerp(currentFogDensity, fogDensity, 0.1);
      }
    }

    // CAMERA POSITION
    camera.position.set(
      parallaxX,
      currentY + SCENE_CONFIG.CAMERA_OFFSET,
      cameraDistance + breatheZ
    );

    // CAMERA TARGET
    camera.lookAt(0, currentY, 0);
  });

  return (
    <>
      <ambientLight intensity={0.2} />

      {/* SCENE 1: OBSERVATION (Y = 0) */}
      <group position={[0, 0, 0]}>
        <group position={[0, 0, 0]} scale={isMobile ? 0.8 : 1}>
          <MeltingEye mouse={mouseRef} />
        </group>
        <TarOcean />
        <pointLight position={[-3, 2, 5]} intensity={1.5} color="#aaddff" distance={15} />
      </group>

      {/* SCENE 2: ENTANGLEMENT (Y = -18) */}
      <group position={[0, -SCENE_CONFIG.VERTICAL_SPACING, 0]}>
        <group scale={isMobile ? 0.7 : 1}>
          <NeuralKnot />
        </group>
        <pointLight position={[4, 2, 4]} intensity={2} color="#ff0000" distance={10} />
        <pointLight position={[-4, -2, -2]} intensity={1} color="#440000" distance={10} />
      </group>

      {/* SCENE 3: VISCOSITY (Y = -36) - FLUID SURFACE */}
      <group position={[0, -SCENE_CONFIG.VERTICAL_SPACING * 2, 0]}>
        <FluidSurface mouse={mouseRef} />
        <pointLight position={[0, 5, 5]} intensity={2} color="#88ccff" distance={20} />
        <pointLight position={[0, -3, 0]} intensity={1} color="#001133" distance={15} />
        <ambientLight intensity={0.15} color="#002244" />
      </group>

      {/* SCENE 4: DISSOLUTION - NO 3D SCENE, PURE 2D IN OVERLAY */}
      {/* Kamera bu noktaya geldiğinde sadece boş, karanlık bir sahne */}
      <group position={[0, -SCENE_CONFIG.VERTICAL_SPACING * 3, 0]}>
        {/* Hiçbir 3D obje yok - sadece minimal ambient */}
        <ambientLight intensity={0.05} color="#0a0a0a" />
      </group>
    </>
  );
};

export const Experience: React.FC = () => {
  const started = useStore((state) => state.started);
  const isMobile = /iPhone|iPad|Android/i.test(navigator.userAgent);

  return (
    <>
      {/* Arka plan rengini ve sisi kesinleştiriyoruz */}
      <color attach="background" args={['#010101']} />
      <fogExp2 attach="fog" args={['#010101', 0.035]} />

      <ScrollControls pages={4} damping={isMobile ? 0.5 : 0.3} enabled={started}>
        <SceneContent />
        <Overlay />
      </ScrollControls>

      <Effects />
    </>
  );
};