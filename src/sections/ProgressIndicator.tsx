import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const sections = [
  { id: 'hero', label: 'Dark Room' },
  { id: 'engine', label: 'Engine' },
  { id: 'showcase', label: 'Showcase' },
  { id: 'manifesto', label: 'Manifesto' },
  { id: 'aesthetic', label: 'Aesthetic' },
  { id: 'interaction', label: 'Interaction' },
  { id: 'services', label: 'Services' },
  { id: 'fluidity', label: 'Fluidity' },
  { id: 'contact', label: 'Contact' },
];

export function ProgressIndicator() {
  const indicatorRef = useRef<HTMLDivElement>(null);
  const dotsRef = useRef<(HTMLButtonElement | null)[]>([]);
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!indicatorRef.current) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: document.body,
        start: 'top top',
        end: 'bottom bottom',
        onUpdate: (self) => {
          if (progressRef.current) {
            progressRef.current.style.height = `${self.progress * 100}%`;
          }

          const activeIndex = Math.floor(self.progress * sections.length);
          dotsRef.current.forEach((dot, index) => {
            if (dot) {
              dot.style.transform = index === activeIndex ? 'scale(1.5)' : 'scale(1)';
              dot.style.opacity = index === activeIndex ? '1' : '0.5';
            }
          });
        },
      });
    }, indicatorRef);

    return () => ctx.revert();
  }, []);

  const handleClick = (index: number) => {
    const sectionIds = ['hero', 'engine', 'showcase', 'manifesto', 'aesthetic', 'interaction', 'services', 'fluidity', 'contact'];
    const element = document.getElementById(sectionIds[index]);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div
      ref={indicatorRef}
      className="fixed right-6 top-1/2 -translate-y-1/2 z-[90] hidden lg:flex flex-col items-center gap-4"
    >
      {/* Progress Line */}
      <div className="absolute top-0 bottom-0 w-[2px] bg-white/20">
        <div
          ref={progressRef}
          className="w-full bg-white transition-all duration-100"
          style={{ height: '0%' }}
        />
      </div>

      {/* Dots */}
      {sections.map((section, index) => (
        <button
          key={section.id}
          ref={(el) => { dotsRef.current[index] = el; }}
          onClick={() => handleClick(index)}
          className="relative w-3 h-3 rounded-full bg-white transition-all duration-300 hover:scale-125"
          title={section.label}
        />
      ))}
    </div>
  );
}
