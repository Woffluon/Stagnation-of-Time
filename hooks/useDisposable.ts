import { useEffect, RefObject } from 'react';
import * as THREE from 'three';

/**
 * Custom hook for automatic Three.js resource disposal
 * Handles geometry, material, and instanced attribute cleanup on component unmount
 * Supports both single materials and material arrays
 * Properly disposes instanced buffer attributes for InstancedMesh
 */
export function useDisposable(ref: RefObject<THREE.Mesh | THREE.InstancedMesh | THREE.Points>) {
  useEffect(() => {
    return () => {
      if (!ref.current) return;

      const object = ref.current;

      // Dispose geometry
      if (object.geometry) {
        // For InstancedMesh, dispose custom instanced attributes
        if (object instanceof THREE.InstancedMesh) {
          const geometry = object.geometry;
          const attributes = geometry.attributes;
          
          // Dispose custom instanced buffer attributes (aOffset, aLength, aSpeed, etc.)
          Object.keys(attributes).forEach(key => {
            if (key.startsWith('a') && key !== 'position' && key !== 'normal' && key !== 'uv') {
              const attribute = attributes[key];
              if (attribute instanceof THREE.InstancedBufferAttribute) {
                geometry.deleteAttribute(key);
              }
            }
          });
        }
        
        object.geometry.dispose();
      }

      // Dispose material(s)
      const material = object.material;
      if (Array.isArray(material)) {
        material.forEach(m => disposeMaterial(m));
      } else if (material) {
        disposeMaterial(material);
      }
    };
  }, [ref]);
}

/**
 * Helper function to dispose material and its textures
 */
function disposeMaterial(material: THREE.Material) {
  material.dispose();
  
  // Dispose any textures attached to material
  Object.values(material).forEach(value => {
    if (value instanceof THREE.Texture) {
      value.dispose();
    }
  });
}
