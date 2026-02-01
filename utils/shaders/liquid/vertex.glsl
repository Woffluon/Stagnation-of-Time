
  uniform float uTime;
  
  attribute vec3 aOffset;
  attribute float aLength;
  attribute float aThickness;
  
  varying vec2 vUv;
  varying vec3 vNormal;
  varying float vPulse;

  void main() {
    vUv = uv;
    vec3 pos = position;
    
    // pos.y goes from -0.5 to 0.5
    // Map to 0.0 to 1.0 (Top to Bottom)
    float normalizedY = 0.5 - pos.y;
    
    // Make them look like dripping fluid
    // Thicker at top, accumulating at bottom
    float dripShape = smoothstep(0.0, 0.2, normalizedY) * 
                      (1.0 + 2.0 * smoothstep(0.8, 1.0, normalizedY));
                      
    // Peristaltic movement
    float pulse = sin(normalizedY * 10.0 - uTime * 2.0);
    vPulse = pulse;
    
    // Apply thickness modulation
    float widthMod = aThickness * (0.5 + 0.5 * dripShape + 0.1 * pulse);
    pos.x *= widthMod;
    pos.z *= widthMod;
    
    // Scale length
    pos.y *= aLength;
    
    // Add Wiggle
    float wiggle = snoise(vec3(aOffset.x, normalizedY * 2.0 + uTime * 0.5, aOffset.z));
    pos.x += wiggle * 0.2;
    pos.z += wiggle * 0.2;
    
    // Apply Instance Offset
    pos += aOffset;

    vNormal = normalize(normalMatrix * normal); // Approximation for simplicity
    
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
