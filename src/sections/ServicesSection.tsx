import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Swal from 'sweetalert2';
import { DateTime } from 'luxon';

gsap.registerPlugin(ScrollTrigger);

const services = [
  { name: 'Maternity Photography', image: '/images/wedding_1.jpg' },
  { name: 'Birthday Photography', image: '/images/corporate_1.jpg' },
  { name: 'Couple & Wedding', image: '/images/event_1.jpg' },
  { name: 'Traditional Shoots', image: '/images/product_1.jpg' },
];

export function ServicesSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [hoveredService, setHoveredService] = useState<number | null>(null);
  const currentDate = DateTime.now().toFormat('MMMM yyyy');

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.service-card', {
        y: 80,
        opacity: 0,
        stagger: 0.15,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          toggleActions: 'play none none reverse',
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleBookNow = (service: string) => {
    Swal.fire({
      title: 'Book Your Session',
      text: `You're booking ${service} for ${currentDate}`,
      icon: 'info',
      showCancelButton: true,
      confirmButtonText: 'Proceed',
      cancelButtonText: 'Cancel',
      confirmButtonColor: '#000',
      background: '#fff',
      color: '#000',
      customClass: {
        popup: 'rounded-2xl',
        confirmButton: 'px-6 py-2 rounded-full',
        cancelButton: 'px-6 py-2 rounded-full',
      },
    }).then((result) => {
      if (result.isConfirmed) {
        Swal.fire({
          title: 'Coming Soon!',
          text: 'Our booking system will be live shortly.',
          icon: 'success',
          confirmButtonColor: '#000',
          timer: 3000,
          timerProgressBar: true,
        });
      }
    });
  };

  return (
    <section
      ref={sectionRef}
      className="relative w-full py-32 overflow-hidden bg-neutral-900"
      style={{ zIndex: 1 }}
    >
      <div className="max-w-7xl mx-auto px-8">
        <h2
          className="display-font text-white mb-16"
          style={{ fontSize: 'clamp(2.5rem, 5vw, 5rem)' }}
        >
          OUR SERVICES
        </h2>
        <p className="text-white/60 text-xl mb-16 max-w-2xl">
          {currentDate} — From maternity to milestones, we capture your most precious moments with artistic precision at our Hubballi studio.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className="service-card relative group cursor-pointer overflow-hidden rounded-xl aspect-[3/4]"
              onMouseEnter={() => setHoveredService(index)}
              onMouseLeave={() => setHoveredService(null)}
              onClick={() => handleBookNow(service.name)}
            >
              <img
                src={service.image}
                alt={service.name}
                className={`w-full h-full object-cover transition-all duration-700 ${
                  hoveredService === index ? 'scale-110 grayscale-0' : 'scale-100 grayscale'
                }`}
              />
              <div
                className={`absolute inset-0 bg-black transition-opacity duration-500 ${
                  hoveredService === index ? 'opacity-40' : 'opacity-60'
                }`}
              />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <h3 className="text-white text-xl font-bold mb-2">{service.name}</h3>
                <button className="text-white/80 text-sm tracking-wider uppercase border border-white/40 px-4 py-2 rounded-full hover:bg-white hover:text-black transition-all duration-300 opacity-0 group-hover:opacity-100">
                  Book Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
