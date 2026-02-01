
  uniform float uTime;
  varying vec2 vUv;
  varying float vDisplacement;
  varying vec3 vNormal;
  varying vec3 vPos;
  
  void main() {
    vUv = uv;
    vNormal = normal;
    vec3 pos = position;

    // Organic writhing - Optimized: Single noise base, derived detail
    float noiseBase = snoise(vec3(pos * 1.0 + uTime * 0.2));
    float noiseDetail = noiseBase * 0.7; // Derived from base instead of second snoise call
    
    // Heartbeat pulse
    float pulse = sin(uTime * 2.0) * 0.5 + 0.5;
    float breathe = sin(uTime * 0.5) * 0.2;
    
    float displacement = noiseBase * 0.5 + noiseDetail * 0.15 * pulse;
    vDisplacement = displacement;

    // Expand along normal
    pos += normal * (displacement * 0.4 + breathe);
    
    vPos = pos;

    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
