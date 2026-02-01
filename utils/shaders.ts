// Re-export all shaders from modular files
// This file acts as a central hub for backward compatibility

export { commonShaderChunk, withCommon } from './shaders/common';
export { eyeVertexShader, eyeFragmentShader } from './shaders/eye';
export { tarVertexShader, tarFragmentShader } from './shaders/tar';
export { neuralVertexShader, neuralFragmentShader } from './shaders/neural';
export { liquidVertexShader, liquidFragmentShader } from './shaders/liquid';
export { dissolveVertexShader, dissolveFragmentShader } from './shaders/dissolve';
export { rainVertexShader, rainFragmentShader } from './shaders/rain';
