
  uniform float uTime;
  varying vec2 vUv;
  varying vec3 vPos;
  varying vec3 vNormal;
  
  void main() {
    // Generate noise for dissolve pattern - Single snoise call for performance
    float n = snoise(vec3(vPos * 3.0 + uTime * 0.1));
    
    // Threshold oscilates or increases
    float threshold = sin(uTime * 0.2) * 0.4 + 0.1;
    
    // Discard fragments to create holes
    if (n < threshold) discard;
    
    // Edge glow around dissolve
    float edge = smoothstep(threshold, threshold + 0.1, n);
    vec3 glowColor = vec3(1.0, 0.5, 0.2); // Burning edge
    
    // Base color
    vec3 black = vec3(0.0, 0.0, 0.0);
    vec3 darkGrey = vec3(0.1, 0.1, 0.1);
    
    // Fresnel
    vec3 normal = normalize(vNormal);
    vec3 viewDir = vec3(0.0, 0.0, 1.0);
    float fresnel = pow(1.0 - max(dot(normal, viewDir), 0.0), 3.0);
    
    vec3 finalColor = mix(glowColor, black, edge);
    finalColor += darkGrey * fresnel;

    gl_FragColor = vec4(finalColor, 1.0);
  }
