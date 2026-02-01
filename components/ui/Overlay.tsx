import React, { useRef } from 'react';
import { useScroll, Scroll } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import { useStore } from '../../store/useStore';
import * as THREE from 'three';

interface TextSectionProps {
  top: string;
  targetOffset: number;
  align?: 'left' | 'right' | 'center';
  children: React.ReactNode;
}

const TextSection: React.FC<TextSectionProps> = ({ top, targetOffset, align = 'center', children }) => {
  const ref = useRef<HTMLDivElement>(null);
  const scroll = useScroll();

  useFrame(() => {
    if (!ref.current) return;

    // Snappy Focus Logic
    const distance = Math.abs(scroll.offset - targetOffset);
    const visibility = 1.0 - THREE.MathUtils.smoothstep(0.02, 0.15, distance);
    const opacity = visibility < 0.01 ? 0 : visibility;
    const blur = opacity > 0.8 ? 0 : (1 - opacity) * 15;

    ref.current.style.opacity = opacity.toString();
    ref.current.style.filter = `blur(${blur}px)`;

    // Reduced parallax for tighter coupling with 3D
    const yShift = (scroll.offset - targetOffset) * 50;
    ref.current.style.transform = `translateY(${yShift}px)`;
  });

  let alignClass = "items-center text-center";
  let paddingClass = "px-6";
  
  if (align === 'left') {
    alignClass = "items-start text-left";
    paddingClass = "pl-8 md:pl-16 lg:pl-24 pr-6";
  }
  if (align === 'right') {
    alignClass = "items-end text-right";
    paddingClass = "pr-8 md:pr-16 lg:pr-24 pl-6";
  }

  return (
    <div
      ref={ref}
      className={`absolute w-full flex flex-col justify-center ${alignClass}`}
      style={{
        top: top,
        height: '100vh',
        opacity: 0,
        willChange: 'opacity, filter, transform',
        textShadow: '0 2px 8px rgba(0,0,0,0.8)'
      }}
    >
      <div className={`max-w-2xl ${paddingClass} pointer-events-auto`}>
        {children}
      </div>
    </div>
  );
};

// 4. KISIM: ÇÖZÜLÜŞ - Tamamen 2D, metin odaklı
interface DissolutionSectionProps {
  top: string;
  targetOffset: number;
}

const DissolutionSection: React.FC<DissolutionSectionProps> = ({ top, targetOffset }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const line1Ref = useRef<HTMLParagraphElement>(null);
  const line2Ref = useRef<HTMLParagraphElement>(null);
  const scroll = useScroll();

  useFrame(() => {
    if (!containerRef.current || !titleRef.current || !line1Ref.current || !line2Ref.current) return;

    const distance = Math.abs(scroll.offset - targetOffset);
    
    // Çok yavaş fade in (0.8'den sonra görünmeye başlar)
    const visibility = distance < 0.15 ? 1.0 - (distance / 0.15) : 0;
    
    // Container opacity
    containerRef.current.style.opacity = visibility.toString();

    if (visibility > 0) {
      // Zaman bazlı animasyonlar (scroll'a bağlı değil, gerçek zamana bağlı)
      const elapsed = performance.now() * 0.0001; // Çok yavaş

      // Başlık: Letter spacing yavaşça açılıyor
      const letterSpacing = 0.3 + Math.sin(elapsed * 0.5) * 0.15;
      titleRef.current.style.letterSpacing = `${letterSpacing}em`;

      // Satırlar: Birbirinden yavaşça uzaklaşıyor
      const lineSpacing = 2.5 + Math.sin(elapsed * 0.3) * 0.8;
      line1Ref.current.style.marginBottom = `${lineSpacing}rem`;

      // Kontrast azalması (opacity değil, color ile)
      const contrast = 0.5 + Math.sin(elapsed * 0.2) * 0.15;
      const grayValue = Math.floor(180 + contrast * 40);
      titleRef.current.style.color = `rgb(${grayValue}, ${grayValue}, ${grayValue})`;
      
      const textGray = Math.floor(140 + contrast * 30);
      line1Ref.current.style.color = `rgb(${textGray}, ${textGray}, ${textGray})`;
      line2Ref.current.style.color = `rgb(${textGray}, ${textGray}, ${textGray})`;

      // Hafif yatay kayma (neredeyse fark edilmez)
      const drift = Math.sin(elapsed * 0.15) * 2;
      containerRef.current.style.transform = `translateX(${drift}px)`;
    }
  });

  return (
    <div
      ref={containerRef}
      className="absolute w-full h-screen flex items-center justify-start"
      style={{
        top: top,
        opacity: 0,
        willChange: 'opacity, transform',
        pointerEvents: 'none'
      }}
    >
      {/* Arka plan: Çok hafif grain efekti */}
      <div 
        className="absolute inset-0 opacity-[0.015]"
        style={{
          backgroundImage: 'url(/noise.svg)',
          backgroundSize: '200px 200px',
          mixBlendMode: 'overlay'
        }}
      />

      {/* İnce dikey çizgi (sol tarafta, çok soluk) */}
      <div 
        className="absolute left-[15vw] top-[20vh] bottom-[20vh] w-[1px]"
        style={{
          background: 'linear-gradient(to bottom, transparent, rgba(200,200,200,0.08) 50%, transparent)',
        }}
      />

      {/* Metin container */}
      <div className="pl-[20vw] pr-[10vw] max-w-4xl">
        <section aria-labelledby="dissolution-title">
          <h1 
            ref={titleRef}
            id="dissolution-title" 
            className="text-4xl sm:text-6xl md:text-8xl mb-8 font-light tracking-[0.3em] transition-all duration-[3000ms] ease-out"
            style={{
              color: 'rgb(200, 200, 200)',
              fontFamily: 'Cinzel, serif',
              fontWeight: 300
            }}
          >
            ÇÖZÜLÜŞ
          </h1>
          
          <div className="text-xl sm:text-2xl md:text-3xl leading-loose font-light">
            <p 
              ref={line1Ref}
              className="mb-10 transition-all duration-[4000ms] ease-out"
              style={{
                color: 'rgb(160, 160, 160)',
                fontFamily: 'Playfair Display, serif'
              }}
            >
              Acı dindiğinde sessizlik kalır.
            </p>
            <p 
              ref={line2Ref}
              className="transition-all duration-[4000ms] ease-out"
              style={{
                color: 'rgb(160, 160, 160)',
                fontFamily: 'Playfair Display, serif'
              }}
            >
              Renksiz ve sınırsız bir boşluk.
            </p>
          </div>
        </section>
      </div>

      {/* Sağ alt köşe: Çok küçük, soluk nokta */}
      <div 
        className="absolute bottom-[15vh] right-[15vw] w-1 h-1 rounded-full"
        style={{
          backgroundColor: 'rgba(180, 180, 180, 0.2)',
          boxShadow: '0 0 20px 2px rgba(180, 180, 180, 0.1)'
        }}
      />
    </div>
  );
};

export const Overlay: React.FC = () => {
  const started = useStore((state) => state.started);

  if (!started) return null;

  return (
    // pointer-events-none ensures user can still drag the scene if needed, though scroll controls handles scroll
    <Scroll html style={{ width: '100%', height: '100%', pointerEvents: 'none' }}>
      <div className="w-full h-full text-gray-200 font-serif antialiased selection:bg-red-900 selection:text-white">

        {/* SCENE 1: OBSERVATION */}
        <TextSection top="0vh" targetOffset={0} align="left">
          <section aria-labelledby="scene-1-title">
            <h1 id="scene-1-title" className="text-3xl sm:text-5xl md:text-7xl mb-6 font-bold tracking-tighter text-cyan-400/90 mix-blend-screen">
              GÖZETLENME
            </h1>
            <p className="text-base sm:text-xl md:text-2xl text-gray-400 leading-relaxed">
              Bakış sınırları eritir.
              <br />
              Kimlik inceleme altında akışkan hale gelir.
            </p>
          </section>
        </TextSection>

        {/* SCENE 2: ENTANGLEMENT */}
        <TextSection top="100vh" targetOffset={0.333} align="right">
          <section aria-labelledby="scene-2-title">
            <h1 id="scene-2-title" className="text-3xl sm:text-5xl md:text-7xl mb-6 font-bold text-red-500/80 mix-blend-screen">
              DOLANIŞMA
            </h1>
            <p className="text-base sm:text-xl md:text-2xl text-gray-300 leading-relaxed">
              Düşünceler sıkılaşır.
              <br />
              Çözmeye çalıştıkça düğüm daha da derinleşir.
            </p>
          </section>
        </TextSection>

        {/* SCENE 3: VISCOSITY */}
        <TextSection top="200vh" targetOffset={0.666} align="center">
          <section aria-labelledby="scene-3-title">
            <h1 id="scene-3-title" className="text-3xl sm:text-5xl md:text-7xl mb-6 font-bold text-blue-200/80">
              YAPIŞKANLIK
            </h1>
            <p className="text-base sm:text-xl md:text-2xl text-gray-300 leading-relaxed">
              Zaman katran gibi akar.
              <br />
              Var olmak bir direnç eylemidir.
            </p>
          </section>
        </TextSection>

        {/* SCENE 4: DISSOLUTION - 2D ONLY */}
        <DissolutionSection top="300vh" targetOffset={1.0} />

        <div className="absolute top-[90vh] w-full flex flex-col items-center gap-2 pointer-events-none">
          <span className="text-sm sm:text-xs text-gray-600 font-mono uppercase tracking-[0.3em]">
            Aşağı Kaydır
          </span>
          <svg 
            className="w-5 h-5 sm:w-4 sm:h-4 text-gray-600 animate-bounce" 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>

      </div>
    </Scroll>
  );
};