import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function EngineSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    let progress = 0;

    const drawMask = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = '#000DFF';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      const centerX = canvas.width * progress;

      ctx.globalCompositeOperation = 'destination-out';
      
      ctx.beginPath();
      for (let y = 0; y <= canvas.height; y += 10) {
        const x = centerX + Math.sin(y * 0.01 + progress * 10) * 80 * (1 - progress) + 
                  Math.sin(y * 0.03) * 40;
        if (y === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.lineTo(canvas.width, canvas.height);
      ctx.lineTo(canvas.width, 0);
      ctx.closePath();
      ctx.fill();

      ctx.globalCompositeOperation = 'source-over';
    };

    const ctx2 = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '+=150%',
          pin: true,
          scrub: 0.8,
          onUpdate: (self) => {
            progress = self.progress;
            drawMask();
          },
        },
      });

      tl.from(textRef.current, {
        y: 100,
        opacity: 0,
        duration: 0.3,
        ease: 'none',
      }, 0);

      tl.from(imageRef.current, {
        scale: 1.2,
        duration: 0.5,
        ease: 'none',
      }, 0);
    }, sectionRef);

    drawMask();

    return () => {
      ctx2.revert();
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full h-screen overflow-hidden"
      style={{ zIndex: 40, backgroundColor: '#000DFF' }}
    >
      <div
        ref={imageRef}
        className="absolute inset-0"
        style={{ willChange: 'transform' }}
      >
        <img
          src="/images/engine_liquid.jpg"
          alt="Engineering Moments"
          className="w-full h-full object-cover"
        />
      </div>

      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full"
        style={{ willChange: 'transform' }}
      />

      <div
        ref={textRef}
        className="absolute inset-0 flex flex-col items-start justify-center pl-[10%] z-10"
      >
        <h2
          className="engine-text-line display-font text-white"
          style={{ fontSize: 'clamp(2rem, 5vw, 6rem)', transform: 'skewX(-5deg)' }}
        >
          WE ENGINEER
        </h2>
        <h2
          className="engine-text-line display-font text-white mt-2"
          style={{ fontSize: 'clamp(2rem, 5vw, 6rem)', transform: 'skewX(-5deg)' }}
        >
          MOMENTS
        </h2>
      </div>
    </section>
  );
}
