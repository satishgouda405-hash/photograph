import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  useFloating,
  useHover,
  useFocus,
  useInteractions,
  FloatingArrow,
  arrow,
  offset,
  flip,
  shift,
} from '@floating-ui/react';

gsap.registerPlugin(ScrollTrigger);

const navLinks = [
  { label: 'GALLERY', href: '#showcase' },
  { label: 'ABOUT', href: '#engine' },
  { label: 'SERVICES', href: '#services' },
  { label: 'BOOK NOW', href: '#contact' },
];

function TooltipLink({ label, href }: { label: string; href: string }) {
  const [isOpen, setIsOpen] = useState(false);
  const arrowRef = useRef(null);

  const { refs, floatingStyles, context } = useFloating({
    open: isOpen,
    onOpenChange: setIsOpen,
    middleware: [
      offset(10),
      flip(),
      shift(),
      arrow({ element: arrowRef }),
    ],
  });

  const hover = useHover(context);
  const focus = useFocus(context);
  const { getReferenceProps, getFloatingProps } = useInteractions([hover, focus]);

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <a
        ref={refs.setReference}
        href={href}
        onClick={handleClick}
        className="relative text-white text-sm font-medium tracking-wider hover:opacity-70 transition-opacity"
        {...getReferenceProps()}
      >
        {label}
        <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-[1px] bg-white transition-all duration-300 group-hover:w-full" />
      </a>
      {isOpen && (
        <div
          ref={refs.setFloating}
          style={floatingStyles}
          className="bg-white text-black text-xs px-3 py-2 rounded-lg shadow-lg z-50"
          {...getFloatingProps()}
        >
          Navigate to {label}
          <FloatingArrow ref={arrowRef} context={context} className="fill-white" />
        </div>
      )}
    </>
  );
}

export function Navigation() {
  const navRef = useRef<HTMLElement>(null);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!navRef.current) return;

    gsap.from(navRef.current, {
      y: -100,
      opacity: 0,
      duration: 1,
      ease: 'power3.out',
      delay: 0.5,
    });
  }, []);

  return (
    <nav
      ref={navRef}
      className={`fixed top-0 left-0 w-full h-20 flex items-center justify-between px-8 z-[100] transition-all duration-500 ${
        isScrolled ? 'bg-black/80 backdrop-blur-md' : 'bg-transparent'
      }`}
    >
      <a href="#" className="text-white font-black text-xl tracking-tight mix-difference">
        ANAND STUDIO
      </a>

      <div className="hidden md:flex items-center gap-10 mix-difference">
        {navLinks.map((link) => (
          <TooltipLink key={link.label} label={link.label} href={link.href} />
        ))}
      </div>
    </nav>
  );
}
