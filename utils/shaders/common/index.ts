import common from './common.glsl?raw';

export const commonShaderChunk = common;
export const withCommon = (shader: string) => common + '\n' + shader;
