import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import heroBg from '../assets/sustainable-fabric.webp';

export function HeroSection() {

  // NEW: Function to handle smooth scrolling to the Mission section
  const scrollToMission = () => {
    const element = document.getElementById('mission');
    if (element) {
      const offset = 100; // Matches your Navigation offset
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section
      id="home"
      className="relative h-screen w-full overflow-hidden bg-black"
    >
      {/* 1. BACKGROUND */}
      <div
        className="absolute inset-0 w-full h-full z-0"
        style={{
          backgroundImage: `url(${heroBg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-black/60 z-10"></div>
      </div>

      {/* 2. CONTENT */}
      <div className="relative z-20 h-full flex flex-col items-center justify-center text-center px-6 max-w-5xl mx-auto">

        <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl md:text-2xl text-gray-200 font-medium mb-4 tracking-wider uppercase"
        >
          Bworth Technologies
        </motion.p>
        
        <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-5xl md:text-7xl lg:text-8xl text-white mb-8 font-serif leading-tight drop-shadow-lg"
        >
          Creating <span className="italic text-[#9caf88]">Sustainable</span> Fashion
        </motion.h1>

        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
        >
             {/* UPDATED BUTTON WITH ONCLICK EVENT */}
             <button 
                onClick={scrollToMission}
                className="bg-white text-[#1e3a5f] px-8 py-4 rounded-full font-medium text-lg hover:bg-gray-100 transition-all transform hover:scale-105 shadow-lg active:scale-95"
             >
                Explore Our Mission
             </button>
        </motion.div>
      </div>

      {/* 3. SCROLL INDICATOR */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-30 text-white/80"
      >
        <div className="flex flex-col items-center gap-2">
            <span className="text-xs uppercase tracking-widest">Scroll</span>
            <ArrowDown className="animate-bounce w-5 h-5" />
        </div>
      </motion.div>
    </section>
  );
}