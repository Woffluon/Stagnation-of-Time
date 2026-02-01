import React from 'react';
import { EffectComposer, DepthOfField, Noise, Vignette, ChromaticAberration } from '@react-three/postprocessing';
import { BlendFunction } from 'postprocessing';
import * as THREE from 'three';

export const Effects: React.FC = () => {
  const isMobile = /iPhone|iPad|Android/i.test(navigator.userAgent);

  return (
    <EffectComposer enableNormalPass={!isMobile} multisampling={isMobile ? 0 : 4}>
      {!isMobile && (
        <>
          {/* 
            CINEMATIC CLARITY UPDATE:
            - focusDistance: 0.0 (Focuses roughly on the origin/camera target).
            - focalLength: 0.02 (Standard wide angle, keeps more in focus).
            - bokehScale: 2.0 (Reduced from 5.0). Only very far objects blur.
          */}
          <DepthOfField
            focusDistance={0.0}
            focalLength={0.02}
            bokehScale={1.5}
            height={360}
          />
          {/* Reduced aberration to reduce the "dizzy" feeling, kept for style */}
          <ChromaticAberration
            offset={new THREE.Vector2(0.002, 0.002)}
            radialModulation={true}
            modulationOffset={0.7}
          />
        </>
      )}

      {/* Grain kept subtle for texture - Reduced opacity on mobile */}
      <Noise
        opacity={isMobile ? 0.03 : 0.06}
        blendFunction={BlendFunction.OVERLAY}
      />

      {/* Heavy vignette for atmosphere - Reduced darkness on mobile */}
      <Vignette
        eskil={false}
        offset={0.1}
        darkness={isMobile ? 0.5 : 0.7}
      />
    </EffectComposer>
  );
};