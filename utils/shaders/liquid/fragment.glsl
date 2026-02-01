
  uniform float uTime;
  varying vec2 vUv;
  varying vec3 vNormal;
  varying float vPulse;

  void main() {
    vec3 normal = normalize(vNormal);
    vec3 viewDir = vec3(0.0, 0.0, 1.0); 

    // Black Oil Look
    vec3 baseColor = vec3(0.02, 0.02, 0.03);
    
    // High Gloss Specular
    float fresnel = pow(1.0 - max(dot(normal, viewDir), 0.0), 2.0);
    float spec = pow(max(dot(normal, vec3(0.0, 1.0, 0.0)), 0.0), 30.0);
    
    // Pulse Highlights (Fluid moving down)
    float flowHighlight = smoothstep(0.8, 1.0, vPulse);
    
    vec3 finalColor = baseColor + vec3(0.3) * fresnel + vec3(0.6) * spec;
    finalColor += vec3(0.1, 0.1, 0.2) * flowHighlight;

    gl_FragColor = vec4(finalColor, 1.0);
  }
