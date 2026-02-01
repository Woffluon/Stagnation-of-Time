import vertex from './vertex.glsl?raw';
import fragment from './fragment.glsl?raw';
import { withCommon } from '../common';

export const eyeVertexShader = withCommon(vertex);
export const eyeFragmentShader = withCommon(fragment);
