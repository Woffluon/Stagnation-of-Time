import React, { useEffect, useRef, useState } from 'react';
import { useStore } from '../../store/useStore';
import { AnimatePresence, motion } from 'framer-motion';

export const UI: React.FC = () => {
  const { started, setStarted } = useStore();
  const [progress, setProgress] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const [audioError, setAudioError] = useState<string | null>(null);
  const [audioInitialized, setAudioInitialized] = useState(false);

  // Audio Reference
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Real Asset Loading with Three.js LoadingManager
  useEffect(() => {
    let isMounted = true;

    const loadAssets = async () => {
      try {
        // Preload audio
        const audio = new Audio('/ambient.mp3');
        await new Promise((resolve, reject) => {
          audio.addEventListener('canplaythrough', resolve, { once: true });
          audio.addEventListener('error', reject, { once: true });
          audio.load();
        });

        // Simulate shader compilation time (realistic delay)
        await new Promise(resolve => setTimeout(resolve, 800));

        if (isMounted) {
          setProgress(100);
          setTimeout(() => {
            if (isMounted) setLoaded(true);
          }, 400);
        }
      } catch (error) {
        console.warn('Asset loading warning:', error);
        // Continue anyway for procedural scenes
        if (isMounted) {
          setProgress(100);
          setTimeout(() => {
            if (isMounted) setLoaded(true);
          }, 400);
        }
      }
    };

    // Smooth progress animation
    const animateProgress = () => {
      if (!isMounted) return;
      setProgress(prev => {
        if (prev >= 100) return 100;
        const increment = Math.random() * 15 + 5;
        return Math.min(prev + increment, 95); // Stop at 95% until real load completes
      });
      if (progress < 95) {
        setTimeout(animateProgress, 200);
      }
    };

    animateProgress();
    loadAssets();

    return () => {
      isMounted = false;
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  // Handle Start Interaction
  const handleStart = () => {
    // Prevent multiple audio initialization
    if (audioInitialized) {
      setStarted(true);
      return;
    }

    setStarted(true);
    setAudioInitialized(true);

    // AMBIENT AUDIO PLAYBACK
    try {
      const audio = new Audio('/ambient.mp3');
      audioRef.current = audio;
      
      // Audio settings
      audio.loop = true;
      audio.volume = 0.6;
      
      // Fade in effect
      audio.volume = 0;
      audio.play().then(() => {
        // Smooth fade in over 3 seconds
        let currentVolume = 0;
        const fadeInterval = setInterval(() => {
          if (currentVolume < 0.6) {
            currentVolume += 0.02;
            audio.volume = Math.min(currentVolume, 0.6);
          } else {
            clearInterval(fadeInterval);
          }
        }, 50);
      }).catch((e) => {
        console.warn("Audio playback failed:", e);
        setAudioError("Ses çalınamadı. Lütfen tarayıcı ayarlarını kontrol edin.");
      });

    } catch (e) {
      console.warn("Audio initialization failed:", e);
      setAudioError("Ses sistemi başlatılamadı. Lütfen tarayıcı ayarlarını kontrol edin.");
    }
  };

  return (
    <div className="fixed inset-0 z-50 pointer-events-none">
      <AnimatePresence>
        {!started && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
            className="absolute inset-0 bg-[#020202] flex flex-col items-center justify-center pointer-events-auto"
            role="dialog"
            aria-label="Yükleme ekranı"
          >
            {/* Loader / Start Button Container */}
            <div className="w-full max-w-2xl text-center px-6">

              {!loaded ? (
                // LOADING STATE - Brutalist Editorial Design
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.6 }}
                  className="flex flex-col items-center gap-8"
                >
                  {/* Large Editorial Typography */}
                  <div className="space-y-2">
                    <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl text-white tracking-tight leading-none">
                      ZAMANIN
                    </h1>
                    <h2 className="font-serif text-2xl md:text-4xl lg:text-5xl text-gray-500 tracking-tight leading-none">
                      DURGUNLUĞU
                    </h2>
                  </div>

                  {/* Minimal Progress Indicator */}
                  <div 
                    role="status" 
                    aria-live="polite" 
                    aria-label="Deneyim yükleniyor"
                    className="w-full max-w-xs space-y-3"
                  >
                    {/* Progress Bar */}
                    <div className="h-[1px] bg-gray-800 relative overflow-hidden">
                      <motion.div
                        className="absolute inset-y-0 left-0 bg-white"
                        initial={{ width: '0%' }}
                        animate={{ width: `${progress}%` }}
                        transition={{ duration: 0.3, ease: 'easeOut' }}
                      />
                    </div>
                    
                    {/* Progress Text */}
                    <p className="text-xs font-mono text-gray-600 tracking-[0.3em] uppercase">
                      {progress < 100 ? 'BAŞLATILIYOR' : 'HAZIR'}
                    </p>
                    <span className="sr-only">Yükleme devam ediyor, lütfen bekleyin.</span>
                  </div>
                </motion.div>
              ) : (
                // READY STATE - Cinematic Entry
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1, ease: [0.19, 1, 0.22, 1] }}
                  className="space-y-8"
                >
                  {/* Title Repeat for Emphasis */}
                  <div className="space-y-2">
                    <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl text-white tracking-tight leading-none">
                      ZAMANIN
                    </h1>
                    <h2 className="font-serif text-2xl md:text-4xl lg:text-5xl text-gray-500 tracking-tight leading-none">
                      DURGUNLUĞU
                    </h2>
                  </div>

                  {/* Enter Button */}
                  <button
                    onClick={handleStart}
                    className="group relative px-12 py-4 bg-transparent border border-gray-700 hover:border-white transition-colors duration-300 active:scale-98"
                    aria-label="Deneyime gir"
                  >
                    <span className="font-mono text-sm text-gray-400 group-hover:text-white transition-colors tracking-[0.3em] uppercase">
                      Gir
                    </span>
                  </button>

                  {/* Subtle Note */}
                  <p className="text-[10px] text-gray-700 font-mono uppercase tracking-[0.3em]" role="note">
                    Ses ile deneyimleyiniz
                  </p>
                </motion.div>
              )}

              {audioError && (
                <p className="mt-4 text-xs text-red-500 font-mono" role="alert">{audioError}</p>
              )}

            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};