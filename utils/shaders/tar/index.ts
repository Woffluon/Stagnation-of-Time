import vertex from './vertex.glsl?raw';
import fragment from './fragment.glsl?raw';
import { withCommon } from '../common';

export const tarVertexShader = withCommon(vertex);
export const tarFragmentShader = withCommon(fragment);
