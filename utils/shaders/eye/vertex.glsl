
uniform float uTime;
uniform float uAudio;

varying vec2 vUv;
varying vec3 vNormal;
varying vec3 vViewPosition;
varying float vDisplacement;

void main() {
  vUv = uv;
  vec3 pos = position;

  // Heavy melting effect - Optimized: Single noise call, reused
  float noiseVal = snoise(vec3(pos.x * 2.0, pos.y * 1.5 + uTime * 0.2, pos.z * 2.0));
  float gravity = -1.0 * (0.5 - pos.y) * 0.5; 
  float audioDistort = uAudio * 0.5 * noiseVal; // Reuse noiseVal instead of second snoise

  float displacement = noiseVal * 0.3 + gravity + audioDistort;
  vDisplacement = displacement;

  float distFromCenter = distance(vUv, vec2(0.5, 0.5));
  float mask = smoothstep(0.1, 0.6, distFromCenter); 

  pos += normal * displacement * mask * 0.5;
  pos.y -= mask * 0.2 * sin(uTime * 0.5);

  vec4 modelViewPosition = modelViewMatrix * vec4(pos, 1.0);
  vViewPosition = -modelViewPosition.xyz;
  vNormal = normalMatrix * normal;

  gl_Position = projectionMatrix * modelViewPosition;
}
