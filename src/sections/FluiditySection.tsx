import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const marqueeImages = [
  '/images/fluidity_bottle.jpg',
  '/images/fluidity_product.jpg',
  '/images/product_1.jpg',
  '/images/fluidity_bottle.jpg',
  '/images/fluidity_product.jpg',
  '/images/product_1.jpg',
];

export function FluiditySection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const row1Ref = useRef<HTMLDivElement>(null);
  const row2Ref = useRef<HTMLDivElement>(null);
  const row3Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.to(row1Ref.current, {
        x: '-30%',
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1,
        },
      });

      gsap.to(row2Ref.current, {
        x: '30%',
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1,
        },
      });

      gsap.to(row3Ref.current, {
        x: '-20%',
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const renderRow = (images: string[], ref: React.RefObject<HTMLDivElement | null>, reverse = false) => (
    <div
      ref={ref}
      className={`flex gap-6 ${reverse ? '' : ''}`}
      style={{ willChange: 'transform', width: 'fit-content' }}
    >
      {[...images, ...images].map((src, index) => (
        <div
          key={index}
          className="flex-shrink-0 w-[300px] h-[300px] overflow-hidden rounded-lg"
        >
          <img
            src={src}
            alt={`Product ${index + 1}`}
            className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
          />
        </div>
      ))}
    </div>
  );

  return (
    <section
      ref={sectionRef}
      className="relative w-full py-32 overflow-hidden bg-white"
      style={{ zIndex: 1 }}
    >
      <div className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none">
        <h2
          className="display-font text-black"
          style={{
            fontSize: 'clamp(4rem, 12vw, 16rem)',
            mixBlendMode: 'overlay',
            opacity: 0.3,
          }}
        >
          FLUIDITY
        </h2>
      </div>

      <div className="flex flex-col gap-8">
        <div className="overflow-hidden">
          {renderRow(marqueeImages, row1Ref)}
        </div>
        <div className="overflow-hidden">
          {renderRow(marqueeImages, row2Ref, true)}
        </div>
        <div className="overflow-hidden">
          {renderRow(marqueeImages, row3Ref)}
        </div>
      </div>
    </section>
  );
}
