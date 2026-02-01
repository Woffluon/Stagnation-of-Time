
  varying float vOpacity;

  void main() {
    // Pale blue glow
    vec3 color = vec3(0.6, 0.8, 1.0);
    gl_FragColor = vec4(color, vOpacity * 0.3);
  }
