import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { Experience } from './components/Experience';
import { UI } from './components/ui/UI';
import { logGPUInfo } from './utils/gpuMemory';
import metadata from './metadata.json';

const App: React.FC = () => {
  const [contextLost, setContextLost] = React.useState(false);
  const [showLandscapeWarning, setShowLandscapeWarning] = React.useState(false);

  // Log project metadata on mount
  React.useEffect(() => {
    console.log(`%c${metadata.name}`, 'font-size: 16px; font-weight: bold; color: #88ccff;');
    console.log(`%c${metadata.description}`, 'font-size: 12px; color: #aaa;');
    
    // Log GPU info for development/debugging (useful for gallery/exhibition scenarios)
    setTimeout(() => logGPUInfo(), 1000);
  }, []);

  // Landscape orientation warning (JavaScript fallback)
  React.useEffect(() => {
    const checkOrientation = () => {
      const isLandscape = window.innerHeight < 500 && window.innerWidth > window.innerHeight;
      setShowLandscapeWarning(isLandscape);
    };
    
    window.addEventListener('resize', checkOrientation);
    window.addEventListener('orientationchange', checkOrientation);
    checkOrientation();
    
    return () => {
      window.removeEventListener('resize', checkOrientation);
      window.removeEventListener('orientationchange', checkOrientation);
    };
  }, []);
  
  return (
    <div className="relative w-full h-screen bg-[#010101] overflow-hidden">

      {/* User Interface (Loading, Start, Audio) */}
      <UI />

      <Canvas
        dpr={/iPhone|iPad|Android/i.test(navigator.userAgent) ? 1 : [1, 1.5]} // Clamp to 1 on mobile
        onCreated={({ gl }) => {
          if (!gl) {
            console.error("WebGL context creation failed");
            return;
          }
          const handleContextLost = (event: Event) => {
            event.preventDefault();
            setContextLost(true);
            console.warn('WebGL Context Lost. Attempting to recover...');
          };

          const handleContextRestored = () => {
            console.log('WebGL Context Restored. Reloading to ensure stability...');
            window.location.reload();
          };

          gl.domElement.addEventListener('webglcontextlost', handleContextLost, false);
          gl.domElement.addEventListener('webglcontextrestored', handleContextRestored, false);
        }}
        gl={{
          antialias: !/iPhone|iPad|Android/i.test(navigator.userAgent), // Disable antialias on mobile
          powerPreference: "high-performance",
          alpha: false,
          stencil: false,
          depth: true
        }}
        camera={{ position: [0, 0, 5], fov: 35 }}
        fallback={
          <div role="alert" className="fixed inset-0 flex flex-col items-center justify-center text-white bg-black z-50 px-6 text-center">
            <h2 className="text-2xl font-bold mb-4">WebGL Desteği Gerekli</h2>
            <p className="text-gray-400 max-w-md">
              Bu deneyim WebGL gerektiriyor. Lütfen modern bir tarayıcı (Chrome, Firefox, Safari) kullanın veya donanım hızlandırmayı etkinleştirin.
            </p>
          </div>
        }
      >
        <Suspense fallback={null}>
          <Experience />
        </Suspense>
      </Canvas>

      {/* Fixed Noise Overlay - Stays on top of everything */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.06] mix-blend-overlay bg-[url('/noise.svg')] bg-repeat z-40" />

      {/* Vignette Overlay */}
      <div className="fixed inset-0 pointer-events-none z-30 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.4)_100%)]" />

      {/* WebGL Context Loss Overlay */}
      {contextLost && (
        <div className="fixed inset-0 bg-black text-white flex items-center justify-center z-50">
          <div className="text-center">
            <div className="text-xl mb-2">Bağlantı Kesildi</div>
            <div className="text-sm text-gray-400">Yeniden yükleniyor...</div>
          </div>
        </div>
      )}

      {/* Landscape Warning Overlay */}
      {showLandscapeWarning && (
        <div className="fixed inset-0 bg-[#020202] text-white flex items-center justify-center z-[9999] px-5">
          <p className="font-serif text-center text-lg sm:text-xl leading-relaxed">
            Lütfen en iyi deneyim için cihazınızı dikey konuma getirin.
          </p>
        </div>
      )}
    </div>
  );
};

export default App;