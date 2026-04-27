import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const showcaseImages = [
  { src: '/images/showcase_1.jpg', title: 'Birthday Magic' },
  { src: '/images/showcase_2.jpg', title: 'Maternity Glow' },
  { src: '/images/showcase_3.jpg', title: 'Temple Couple' },
  { src: '/images/showcase_4.jpg', title: 'Traditional Grace' },
];

export function ShowcaseSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '+=200%',
          pin: true,
          scrub: 0.8,
        },
      });

      tl.from(textRef.current, {
        opacity: 0,
        x: -100,
        duration: 0.2,
        ease: 'none',
      }, 0);

      tl.to(gridRef.current, {
        y: '-40%',
        duration: 0.6,
        ease: 'none',
      }, 0.2);

      tl.to(textRef.current, {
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
      style={{ zIndex: 30 }}
    >
      {/* Vertical Text */}
      <div
        ref={textRef}
        className="absolute left-[5%] top-1/2 -translate-y-1/2 z-10"
      >
        <h2
          className="display-font text-white vertical-text"
          style={{ fontSize: '15vh', fontWeight: 900 }}
        >
          SHOWCASE
        </h2>
      </div>

      {/* Image Grid */}
      <div
        ref={gridRef}
        className="absolute right-0 top-0 w-[60%] h-[160%] grid grid-cols-2 gap-4 p-8 pt-[20vh]"
        style={{ willChange: 'transform' }}
      >
        {showcaseImages.map((img, index) => (
          <div
            key={index}
            className="relative group overflow-hidden cursor-pointer image-hover"
          >
            <img
              src={img.src}
              alt={img.title}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-500 flex items-center justify-center">
              <span className="text-white text-lg tracking-widest uppercase opacity-0 group-hover:opacity-100 transition-opacity duration-500 border border-white px-6 py-3 rounded-full">
                View Project
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
