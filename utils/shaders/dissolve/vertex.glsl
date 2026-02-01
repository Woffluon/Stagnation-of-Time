
  uniform float uTime;
  varying vec2 vUv;
  varying vec3 vPos;
  varying vec3 vNormal;
  
  void main() {
    vUv = uv;
    vNormal = normal;
    vPos = position;
    
    // Subtle turbulence - Reuse single snoise call for performance
    float noise = snoise(vec3(position * 2.0 + uTime * 0.1));
    vec3 pos = position + normal * noise * 0.05;

    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
