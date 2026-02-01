import path from 'path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import glsl from 'vite-plugin-glsl';
import viteCompression from 'vite-plugin-compression';
import { visualizer } from 'rollup-plugin-visualizer';

export default defineConfig(({ mode }) => {
  return {
    server: {
      port: 3000,
      host: '0.0.0.0',
    },
    plugins: [
      react(),
      glsl({
        watch: true,
      }),
      viteCompression({
        algorithm: 'brotliCompress',
        ext: '.br',
        threshold: 10240,
      }),
      mode === 'production' && visualizer({
        filename: './dist/stats.html',
        open: true,
        gzipSize: true,
        brotliSize: true,
      })
    ].filter(Boolean),
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      }
    },
    esbuild: {
      drop: mode === 'production' ? ['debugger'] : [],
      pure: mode === 'production' ? ['console.log'] : [],
    },
    build: {
      // Source maps: production'da kapalı, development'ta açık
      sourcemap: mode === 'production' ? false : true,
      
      // Asset inline limit: 4KB altı inline edilir
      assetsInlineLimit: 4096,
      
      // Chunk size warning limit: Three.js ve postprocessing için artırıldı
      chunkSizeWarningLimit: 1000,
      
      rollupOptions: {
        output: {
          // Asset dosya isimlendirme stratejisi
          assetFileNames: 'assets/[name].[hash][extname]',
          chunkFileNames: 'chunks/[name].[hash].js',
          entryFileNames: '[name].[hash].js',
          
          // Source map path düzeltmesi
          sourcemapPathTransform: (relativeSourcePath) => {
            return relativeSourcePath.replace(/^\.\.\//, '');
          },
          
          // Code splitting: vendor chunk'ları ayrılıyor
          manualChunks: {
            'vendor-react': ['react', 'react-dom', 'framer-motion'],
            'vendor-three': ['three', '@react-three/fiber', '@react-three/drei', 'maath'],
            'vendor-post': ['postprocessing', '@react-three/postprocessing'],
            'vendor-state': ['zustand'],
          }
        }
      }
    }
  };
});
