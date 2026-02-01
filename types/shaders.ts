import * as THREE from 'three';

/**
 * Type-safe shader uniform definitions
 * Ensures compile-time checking for shader uniforms
 */

export interface BaseShaderUniforms {
  uTime: THREE.IUniform<number>;
  [uniform: string]: THREE.IUniform<any>;
}

export interface AudioShaderUniforms extends BaseShaderUniforms {
  uAudio: THREE.IUniform<number>;
}

export interface RainShaderUniforms extends BaseShaderUniforms {
  uHeightRange: THREE.IUniform<number>;
}
