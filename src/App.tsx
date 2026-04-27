import { useEffect, Suspense, lazy } from 'react';
import { motion } from 'framer-motion';
import { useLenis } from './hooks/useLenis';
import { useCustomCursor } from './hooks/useCustomCursor';
import { Navigation } from './sections/Navigation';
import { ProgressIndicator } from './sections/ProgressIndicator';
import { HeroSection } from './sections/HeroSection';
import { EngineSection } from './sections/EngineSection';
import { ShowcaseSection } from './sections/ShowcaseSection';
import { ManifestoSection } from './sections/ManifestoSection';
import { AestheticSection } from './sections/AestheticSection';
import { InteractionSection } from './sections/InteractionSection';
import { ServicesSection } from './sections/ServicesSection';
import { FluiditySection } from './sections/FluiditySection';
import { ContactSection } from './sections/ContactSection';
import { StudioTypesSection } from './sections/StudioTypesSection';

const ThreeScene = lazy(() => import('./sections/ThreeScene').then(m => ({ default: m.ThreeScene })));

function App() {
  useLenis();
  useCustomCursor();

  useEffect(() => {
    const initAOS = async () => {
      const AOS = await import('aos');
      AOS.default.init({
        duration: 1000,
        once: true,
        offset: 100,
      });
    };
    initAOS();
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.5, ease: 'easeOut' }}
      className="relative"
    >
      <Navigation />
      <ProgressIndicator />

      <main className="relative">
        <div id="hero" className="relative">
          <Suspense fallback={null}>
            <ThreeScene />
          </Suspense>
          <div className="relative z-10">
            <HeroSection />
          </div>
        </div>

        <div id="engine">
          <EngineSection />
        </div>

        <div id="showcase">
          <ShowcaseSection />
        </div>

        <div id="manifesto">
          <ManifestoSection />
        </div>

        <div id="aesthetic">
          <AestheticSection />
        </div>

        <div id="interaction">
          <InteractionSection />
        </div>

        <div id="services">
          <ServicesSection />
        </div>

        <div id="studio-types">
          <StudioTypesSection />
        </div>

        <div id="fluidity">
          <FluiditySection />
        </div>

        <div id="contact">
          <ContactSection />
        </div>
      </main>

      <footer className="bg-black py-12 text-center">
        <p className="text-white/40 text-sm tracking-wider">
          ANAND STUDIO © 2025 · HUBBALLI, KARNATAKA · ALL RIGHTS RESERVED.
        </p>
      </footer>
    </motion.div>
  );
}

export default App;