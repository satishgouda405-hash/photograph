import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function AestheticSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const textLeftRef = useRef<HTMLSpanElement>(null);
  const textRightRef = useRef<HTMLSpanElement>(null);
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

      // Split text animation
      tl.from(textLeftRef.current, {
        x: -80,
        opacity: 0,
        duration: 0.3,
        ease: 'none',
      }, 0);

      tl.from(textRightRef.current, {
        x: 80,
        opacity: 0,
        duration: 0.3,
        ease: 'none',
      }, 0);

      tl.from(imageRef.current, {
        scale: 1.3,
        duration: 0.5,
        ease: 'none',
      }, 0);

      tl.to([textLeftRef.current, textRightRef.current], {
        opacity: 0,
        y: -50,
        duration: 0.2,
        ease: 'none',
      }, 0.8);

      tl.to(imageRef.current, {
        opacity: 0,
        duration: 0.2,
        ease: 'none',
      }, 0.8);
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full h-screen overflow-hidden bg-black"
      style={{ zIndex: 10 }}
    >
      {/* Left Side - Text */}
      <div className="absolute left-0 top-0 w-1/2 h-full flex items-center justify-center z-10">
        <div className="text-center overflow-hidden">
          <h2
            className="display-font text-white"
            style={{ fontSize: 'clamp(3rem, 6vw, 7rem)' }}
          >
            <span ref={textLeftRef} className="inline-block">AES</span>
            <span ref={textRightRef} className="inline-block">THETIC</span>
          </h2>
        </div>
      </div>

      {/* Right Side - Image */}
      <div
        ref={imageRef}
        className="absolute right-0 top-0 w-1/2 h-full overflow-hidden"
        style={{ willChange: 'transform' }}
      >
        <img
          src="/images/aesthetic_face.jpg"
          alt="Aesthetic"
          className="w-full h-full object-cover grayscale"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-transparent to-transparent" />
      </div>
    </section>
  );
}
