import vertex from './vertex.glsl?raw';
import fragment from './fragment.glsl?raw';
import { withCommon } from '../common';

export const rainVertexShader = withCommon(vertex);
export const rainFragmentShader = withCommon(fragment);
