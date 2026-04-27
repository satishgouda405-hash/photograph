import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const interactionImages = [
  '/images/interaction_1.jpg',
  '/images/interaction_2.jpg',
  '/images/interaction_3.jpg',
  '/images/interaction_4.jpg',
  '/images/interaction_5.jpg',
];

export function InteractionSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current || !containerRef.current) return;

    const ctx = gsap.context(() => {
      const totalWidth = containerRef.current!.scrollWidth - window.innerWidth;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '+=250%',
          pin: true,
          scrub: 0.8,
        },
      });

      tl.to(containerRef.current, {
        x: -totalWidth,
        duration: 1,
        ease: 'none',
      }, 0);

      tl.to(textRef.current, {
        x: '20%',
        duration: 1,
        ease: 'none',
      }, 0);
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full h-screen overflow-hidden bg-black"
      style={{ zIndex: 5 }}
    >
      {/* Parallax Text Overlay */}
      <div
        ref={textRef}
        className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none"
        style={{ willChange: 'transform' }}
      >
        <h2
          className="display-font text-white/10"
          style={{
            fontSize: 'clamp(4rem, 15vw, 20rem)',
            mixBlendMode: 'overlay',
          }}
        >
          INTERACTION
        </h2>
      </div>

      {/* Horizontal Scroll Container */}
      <div
        ref={containerRef}
        className="absolute top-1/2 -translate-y-1/2 left-0 flex gap-8 h-[60vh] items-center px-[10vw]"
        style={{ willChange: 'transform', width: 'fit-content' }}
      >
        {interactionImages.map((src, index) => (
          <div
            key={index}
            className="relative flex-shrink-0 h-full aspect-[3/4] overflow-hidden group cursor-pointer image-hover"
          >
            <img
              src={src}
              alt={`Interaction ${index + 1}`}
              className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-500" />
          </div>
        ))}
      </div>
    </section>
  );
}
