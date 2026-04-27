import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function ManifestoSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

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

      tl.from(textRef.current, {
        scale: 0.7,
        opacity: 0,
        duration: 0.4,
        ease: 'none',
      }, 0);

      tl.from(imageRef.current, {
        opacity: 0,
        scale: 1.1,
        duration: 0.4,
        ease: 'none',
      }, 0);

      tl.to(textRef.current, {
        y: '-30%',
        opacity: 0,
        duration: 0.3,
        ease: 'none',
      }, 0.7);
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full h-screen overflow-hidden bg-black flex items-center justify-center"
      style={{ zIndex: 20 }}
    >
      {/* Image clipped inside text effect - using background-clip */}
      <div ref={textRef} className="relative z-10 text-center">
        <h2
          className="display-font text-stroke text-white"
          style={{
            fontSize: 'clamp(4rem, 12vw, 14rem)',
            WebkitTextStroke: '3px white',
            WebkitTextFillColor: 'transparent',
            backgroundImage: 'url(/images/aesthetic_face.jpg)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            WebkitBackgroundClip: 'text',
            backgroundClip: 'text',
          }}
        >
          WE CAPTURE
        </h2>
      </div>

      {/* Background image for depth */}
      <div
        ref={imageRef}
        className="absolute inset-0 opacity-30"
      >
        <img
          src="/images/aesthetic_face.jpg"
          alt="Capture"
          className="w-full h-full object-cover grayscale"
        />
      </div>
    </section>
  );
}
