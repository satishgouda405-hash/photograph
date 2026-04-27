import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Swal from 'sweetalert2';

gsap.registerPlugin(ScrollTrigger);

export function ContactSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.contact-text', {
        y: 50,
        opacity: 0,
        stagger: 0.1,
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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    Swal.fire({
      title: 'Message Sent!',
      text: 'Thank you for reaching out. We will get back to you within 24 hours.',
      icon: 'success',
      confirmButtonColor: '#000',
      timer: 3000,
      timerProgressBar: true,
    });
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <section
      ref={sectionRef}
      className="relative w-full py-32 overflow-hidden bg-white"
      style={{ zIndex: 1 }}
    >
      <div className="max-w-7xl mx-auto px-8">
        <h2
          className="contact-text display-font text-black mb-8"
          style={{ fontSize: 'clamp(3rem, 8vw, 8rem)' }}
        >
          BOOK YOUR SESSION
        </h2>
        <p className="contact-text text-black/60 text-xl mb-16">
          Contact Anand Studio — Hubballi's most trusted photography destination with a 4.8★ Google rating.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-black/60 text-sm mb-2 uppercase tracking-wider">Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-transparent border-b-2 border-black/20 py-3 text-black focus:outline-none focus:border-black transition-colors"
                  placeholder="Your name"
                  required
                />
              </div>
              <div>
                <label className="block text-black/60 text-sm mb-2 uppercase tracking-wider">Email</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full bg-transparent border-b-2 border-black/20 py-3 text-black focus:outline-none focus:border-black transition-colors"
                  placeholder="your@email.com"
                  required
                />
              </div>
              <div>
                <label className="block text-black/60 text-sm mb-2 uppercase tracking-wider">Message</label>
                <textarea
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full bg-transparent border-b-2 border-black/20 py-3 text-black focus:outline-none focus:border-black transition-colors resize-none"
                  rows={4}
                  placeholder="Tell us about your session — maternity, birthday, couple shoot..."
                  required
                />
              </div>
              <button
                type="submit"
                className="bg-black text-white px-8 py-4 rounded-full text-lg tracking-wider hover:bg-black/80 transition-colors"
              >
                SEND MESSAGE
              </button>
            </form>
          </div>

          <div className="space-y-8">
            <div className="contact-text">
              <h3 className="text-black font-bold mb-2">Email</h3>
              <p className="text-black/60">anandstudio.hbl@gmail.com</p>
            </div>
            <div className="contact-text">
              <h3 className="text-black font-bold mb-2">Phone</h3>
              <p className="text-black/60">+91 98456 76097</p>
            </div>
            <div className="contact-text">
              <h3 className="text-black font-bold mb-2">Location</h3>
              <p className="text-black/60">Opp. ZUDIO, Shirur Park, Vidya Nagar, Hubballi, Karnataka 580021</p>
            </div>
            <div className="contact-text">
              <h3 className="text-black font-bold mb-2">Studio Hours</h3>
              <p className="text-black/60">Open Daily: 10AM - 9:30 PM</p>
              <p className="text-black/60">After-hours available for urgent needs</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
