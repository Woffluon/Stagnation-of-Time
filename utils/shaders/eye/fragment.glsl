
uniform float uTime;

varying vec2 vUv;
varying vec3 vNormal;
varying vec3 vViewPosition;
varying float vDisplacement;

void main() {
  vec3 viewDir = normalize(vViewPosition);
  vec3 normal = normalize(vNormal);
  
  vec2 p = vUv - vec2(0.5);
  float r = length(p);
  float angle = atan(p.y, p.x);

  float pupilSize = 0.08 + sin(uTime * 0.5) * 0.01;
  float pupilEdge = smoothstep(pupilSize, pupilSize + 0.01, r);

  float irisSize = 0.22;
  float irisNoise = snoise(vec3(p * 20.0, uTime * 0.1)) * 0.1;
  float irisEdge = smoothstep(irisSize + irisNoise, irisSize + irisNoise + 0.02, r);

  float f = snoise(vec3(angle * 5.0, r * 5.0, uTime * 0.2));
  vec3 irisColor = mix(vec3(0.1, 0.05, 0.0), vec3(0.4, 0.1, 0.0), f); 

  vec3 scleraColor = vec3(0.8, 0.8, 0.75); 
  float veins = smoothstep(0.4, 0.6, snoise(vec3(p * 30.0, uTime * 0.05)));
  scleraColor = mix(scleraColor, vec3(0.5, 0.0, 0.0), veins * 0.3);

  float skinMask = smoothstep(0.25, 0.4, r);

  vec3 eyeColor = mix(vec3(0.0), irisColor, pupilEdge);
  eyeColor = mix(eyeColor, scleraColor, irisEdge);

  vec3 tarColor = vec3(0.02, 0.02, 0.03); 
  float fresnel = pow(1.0 - dot(viewDir, normal), 3.0);
  float oilSheen = snoise(vec3(vUv * 10.0, uTime * 0.2));
  
  vec3 skinFinal = tarColor + vec3(0.1, 0.1, 0.15) * fresnel * 2.0;

  vec3 finalColor = mix(eyeColor, skinFinal, skinMask);
  finalColor *= 1.0 - r * 1.5;

  gl_FragColor = vec4(finalColor, 1.0);
}
