/**
 * GPU Memory Monitoring Utility
 * Provides GPU renderer information for development/debugging
 * Useful for tracking memory usage in long-running gallery/exhibition scenarios
 */

export interface GPUMemoryInfo {
  renderer: string;
  vendor: string;
}

/**
 * Get GPU renderer and vendor information
 * Returns null if WebGL context or extension is not available
 */
export function getGPUMemoryInfo(): GPUMemoryInfo | null {
  const canvas = document.querySelector('canvas');
  if (!canvas) return null;

  const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
  if (!gl) return null;

  const ext = gl.getExtension('WEBGL_debug_renderer_info');
  if (!ext) return null;

  return {
    renderer: gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) as string,
    vendor: gl.getParameter(ext.UNMASKED_VENDOR_WEBGL) as string,
  };
}

/**
 * Log GPU info to console (development only)
 */
export function logGPUInfo(): void {
  const info = getGPUMemoryInfo();
  if (info) {
    console.log('[GPU Info]', info);
  } else {
    console.warn('[GPU Info] Unable to retrieve GPU information');
  }
}
