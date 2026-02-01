import vertex from './vertex.glsl?raw';
import fragment from './fragment.glsl?raw';
import { withCommon } from '../common';

export const dissolveVertexShader = withCommon(vertex);
export const dissolveFragmentShader = withCommon(fragment);
