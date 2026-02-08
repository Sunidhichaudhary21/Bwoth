import { useRef } from 'react';
import { motion, useScroll, useTransform, type Variants } from 'framer-motion'; // Imported Variants
import { ArrowDown } from 'lucide-react';
import heroBg from '../assets/sustainable-fabric.webp';

export function HeroSection() {
  const ref = useRef(null);

  const { scrollY } = useScroll();
  const backgroundY = useTransform(scrollY, [0, 1000], [0, 300]);
  const textY = useTransform(scrollY, [0, 1000], [0, 500]);

  const scrollToMission = () => {
    const element = document.getElementById('mission');
    if (element) {
      const offset = 100;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
  };

  // FIX: Added ': Variants' type to tell TS this is an animation object
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        delayChildren: 0.2,
      },
    },
  };

  // FIX: Added ': Variants' type and 'as const' to the ease array
  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { 
        duration: 0.8, 
        // 'as const' tells TS this is exactly 4 numbers, not a random list
        ease: [0.22, 1, 0.36, 1] as const 
      } 
    },
  };

  return (
    <section
      id="home"
      ref={ref}
      className="relative h-screen w-full overflow-hidden bg-black"
    >
      {/* --- 1. PARALLAX BACKGROUND --- */}
      <motion.div
        className="absolute inset-0 w-full h-[120%] z-0"
        style={{
          y: backgroundY,
          backgroundImage: `url(${heroBg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-black/60 z-10"></div>
      </motion.div>

      {/* --- 2. TEXT CONTENT --- */}
      <motion.div 
        className="relative z-20 h-full flex flex-col items-center justify-center text-center px-6 max-w-5xl mx-auto"
        style={{ y: textY }}
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.p
            variants={itemVariants}
            className="text-xl md:text-2xl text-white/80 font-light mb-6 tracking-[0.2em] uppercase"
        >
          Bworth Technologies
        </motion.p>
        
        <motion.h1 
            variants={itemVariants}
            className="text-5xl md:text-7xl lg:text-8xl text-white mb-10 font-serif leading-tight drop-shadow-2xl"
        >
          Creating <span className="italic text-[#9caf88] relative inline-block">
            Sustainable
            <motion.span 
              initial={{ width: 0 }}
              animate={{ width: '100%' }}
              transition={{ delay: 1, duration: 1.5, ease: "circOut" }}
              className="absolute bottom-2 left-0 h-1 bg-[#9caf88]/40 rounded-full"
            />
          </span> Fashion
        </motion.h1>

        <motion.div variants={itemVariants}>
             <button 
                onClick={scrollToMission}
                className="group relative px-8 py-4 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white font-medium text-lg overflow-hidden transition-all duration-300 hover:bg-white hover:text-[#1e3a5f] hover:scale-105 hover:shadow-[0_0_20px_rgba(255,255,255,0.3)]"
             >
                <span className="relative z-10">Explore Our Mission</span>
             </button>
        </motion.div>
      </motion.div>

      {/* --- 3. SCROLL INDICATOR --- */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-30 text-white/60"
      >
        <div className="flex flex-col items-center gap-3">
            <span className="text-[10px] uppercase tracking-[0.3em]">Scroll</span>
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
            >
              <ArrowDown className="w-5 h-5" />
            </motion.div>
        </div>
      </motion.div>
    </section>
  );
}