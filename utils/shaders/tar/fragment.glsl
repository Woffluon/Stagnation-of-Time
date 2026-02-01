
varying vec2 vUv;
varying vec3 vNormal;
varying vec3 vViewPosition;

void main() {
  vec3 viewDir = normalize(vViewPosition);
  vec3 normal = normalize(vNormal);

  vec3 baseColor = vec3(0.005, 0.005, 0.01);
  float fresnel = pow(1.0 - dot(viewDir, normal), 4.0);
  vec3 reflectionColor = vec3(0.3, 0.35, 0.45); 
  float surfNoise = snoise(vec3(vUv * 5.0, 0.0)) * 0.02;

  vec3 finalColor = baseColor + reflectionColor * (fresnel + surfNoise);
  
  float dist = length(vViewPosition);
  float fogFactor = smoothstep(10.0, 40.0, dist);
  finalColor = mix(finalColor, vec3(0.0), fogFactor);

  gl_FragColor = vec4(finalColor, 1.0);
}
