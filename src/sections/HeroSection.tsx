import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function HeroSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const leftDoorRef = useRef<HTMLDivElement>(null);
  const rightDoorRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!isLoaded || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '+=150%',
          pin: true,
          scrub: 0.8,
        },
      });

      tl.to(leftDoorRef.current, {
        rotateY: -120,
        duration: 1,
        ease: 'none',
      }, 0);

      tl.to(rightDoorRef.current, {
        rotateY: 120,
        duration: 1,
        ease: 'none',
      }, 0);

      tl.to(textRef.current, {
        opacity: 0,
        y: -50,
        duration: 0.5,
        ease: 'none',
      }, 0.3);

      tl.to(overlayRef.current, {
        opacity: 0,
        duration: 0.3,
        ease: 'none',
      }, 0.7);
    }, sectionRef);

    return () => ctx.revert();
  }, [isLoaded]);

  return (
    <section
      ref={sectionRef}
      className="relative w-full h-screen overflow-hidden bg-black"
      style={{ zIndex: 50 }}
    >
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="/images/hero_bg.jpg"
          alt="Dark Room"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40" />
      </div>

      {/* 3D Door Container */}
      <div className="absolute inset-0 flex items-center justify-center perspective-1000">
        <div className="relative w-full h-full preserve-3d">
          {/* Left Door */}
          <div
            ref={leftDoorRef}
            className="absolute left-0 top-0 w-1/2 h-full overflow-hidden preserve-3d"
            style={{ transformOrigin: 'left center', backfaceVisibility: 'hidden' }}
          >
            <div
              className="absolute inset-0"
              style={{
                backgroundImage: 'url(/images/hero_bg.jpg)',
                backgroundSize: '200% 100%',
                backgroundPosition: 'left center',
                filter: 'brightness(0.3)',
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent" />
          </div>

          {/* Right Door */}
          <div
            ref={rightDoorRef}
            className="absolute right-0 top-0 w-1/2 h-full overflow-hidden preserve-3d"
            style={{ transformOrigin: 'right center', backfaceVisibility: 'hidden' }}
          >
            <div
              className="absolute inset-0"
              style={{
                backgroundImage: 'url(/images/hero_bg.jpg)',
                backgroundSize: '200% 100%',
                backgroundPosition: 'right center',
                filter: 'brightness(0.3)',
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-l from-black/60 to-transparent" />
          </div>
        </div>
      </div>

      {/* Text Overlay */}
      <div
        ref={textRef}
        className="absolute inset-0 flex flex-col items-center justify-center z-10 pointer-events-none"
      >
        <h1 className="display-font text-white text-center" style={{ fontSize: 'clamp(3rem, 8vw, 10rem)' }}>
          ANAND STUDIO
        </h1>
        <p className="text-white/70 text-lg mt-6 tracking-widest uppercase">
          Hubballi's Premier Photography Studio · Est. Since 2015
        </p>
      </div>

      {/* Fade Overlay */}
      <div ref={overlayRef} className="absolute inset-0 bg-black z-20 pointer-events-none" />
    </section>
  );
}
