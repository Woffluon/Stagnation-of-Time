import vertex from './vertex.glsl?raw';
import fragment from './fragment.glsl?raw';
import { withCommon } from '../common';

export const liquidVertexShader = withCommon(vertex);
export const liquidFragmentShader = withCommon(fragment);
