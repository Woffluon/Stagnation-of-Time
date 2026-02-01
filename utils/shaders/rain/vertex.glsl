
  uniform float uTime;
  uniform float uHeightRange;
  
  attribute vec3 aOffset;
  attribute float aSpeed;
  attribute float aScale;
  
  varying float vOpacity;

  void main() {
    vec3 pos = position;
    
    // Scale thickness
    pos.x *= aScale;
    pos.z *= aScale;
    
    // Upward movement
    float y = aOffset.y + uTime * aSpeed;
    
    // Wrap within height range (centered at 0)
    // Map y to [-uHeightRange/2, uHeightRange/2]
    float h = uHeightRange;
    y = mod(y, h) - h * 0.5;
    
    pos.x += aOffset.x;
    pos.y += y;
    pos.z += aOffset.z;
    
    // Fade at edges
    float normalizedY = (y + h * 0.5) / h; // 0 to 1
    vOpacity = sin(normalizedY * 3.14159); // Fade in and out smoothly
    
    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;
  }
