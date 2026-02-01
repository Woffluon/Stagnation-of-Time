
uniform float uTime;
varying vec2 vUv;
varying vec3 vNormal;
varying vec3 vViewPosition;

void main() {
  vUv = uv;
  vec3 pos = position;

  float wave1 = sin(pos.x * 0.5 + uTime * 0.3) * 0.5;
  float wave2 = cos(pos.y * 0.3 + uTime * 0.2) * 0.5;
  float noiseH = snoise(vec3(pos.xy * 0.2, uTime * 0.1)) * 1.5;

  pos.z += wave1 + wave2 + noiseH;

  // Optimized: Reuse noiseH for normal calculation instead of 2 additional snoise calls
  vec3 p1 = pos + vec3(0.1, 0.0, 0.0);
  vec3 p2 = pos + vec3(0.0, 0.1, 0.0);
  p1.z += noiseH * 0.9; // Approximate with scaled base noise
  p2.z += noiseH * 0.9;
  
  vec3 v1 = normalize(p1 - pos);
  vec3 v2 = normalize(p2 - pos);
  vNormal = normalize(cross(v1, v2));

  vec4 modelViewPosition = modelViewMatrix * vec4(pos, 1.0);
  vViewPosition = -modelViewPosition.xyz;
  gl_Position = projectionMatrix * modelViewPosition;
}
