import vertex from './vertex.glsl?raw';
import fragment from './fragment.glsl?raw';
import { withCommon } from '../common';

export const neuralVertexShader = withCommon(vertex);
export const neuralFragmentShader = withCommon(fragment);
