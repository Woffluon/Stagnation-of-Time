
  uniform float uTime;
  varying float vDisplacement;
  varying vec3 vNormal;
  varying vec3 vPos;

  void main() {
    // Flesh/Vein Palette
    vec3 deepRed = vec3(0.3, 0.0, 0.02);
    vec3 darkVoid = vec3(0.01, 0.01, 0.01);
    vec3 brightVein = vec3(0.8, 0.1, 0.1);

    // Color mixing based on displacement
    float mixVal = smoothstep(-0.3, 0.4, vDisplacement);
    vec3 baseColor = mix(darkVoid, deepRed, mixVal);
    
    // Add pulsing veins
    float veinPattern = sin(vPos.x * 10.0 + vPos.y * 10.0 + uTime);
    baseColor += brightVein * smoothstep(0.9, 1.0, veinPattern) * 0.2;

    // Specular / Wetness
    vec3 normal = normalize(vNormal);
    vec3 lightDir = normalize(vec3(1.0, 1.0, 2.0));
    float spec = pow(max(dot(normal, lightDir), 0.0), 16.0);
    
    vec3 finalColor = baseColor + vec3(0.4) * spec;

    gl_FragColor = vec4(finalColor, 1.0);
  }
