import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const cards = [
  {
    id: 1,
    title: "The Problem",
    text: "Founded in April 2024 in Gurugram, Bworth Technologies addresses the persistent problem of wardrobe clutter. Without proper disposal methods, used apparel often ends up in landfills, releasing harmful carbon emissions.",
    highlight: "Wardrobe Clutter"
  },
  {
    id: 2,
    title: "The Solution",
    text: "We developed an ecosystem where used apparel is repurposed through reuse, upcycling, and recycling. Our flagship Buyback program helps reduce the fashion industry's carbon footprint.",
    highlight: "Circular Economy"
  },
  {
    id: 3,
    title: "The Vision",
    text: "Bworth is more than just a company; it is a movement towards conscious consumerism. Our mission is to integrate sustainability into the fabric of fashion, preserving the planet for future generations.",
    highlight: "Conscious Consumerism"
  }
];

export function AboutSection() {
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });
  
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);

  return (
    // 'py' kam kar diya top par kyunki ab header khud padding de raha hai
    <section ref={containerRef} id="about" className="relative bg-[#0b1121] py-16 lg:pt-0 lg:pb-32">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          
          {/* --- LEFT: STICKY IMAGE --- */}
          {/* Top value adjust kiya taaki header ke saath align ho */}
          <div className="hidden lg:block sticky top-24 h-[90vh] rounded-3xl overflow-hidden shadow-2xl border border-white/10 mt-8">
            <motion.div style={{ scale }} className="w-full h-full relative">
              <img
                src="https://images.unsplash.com/photo-1556905055-8f358a7a47b2?q=80&w=2070&auto=format&fit=crop"
                alt="Bworth Technologies workspace"
                className="w-full h-full object-cover opacity-60"
              />
              <div className="absolute inset-0 bg-linear-to-t from-[#0b1121] via-transparent to-transparent"></div>
              
              <div className="absolute bottom-10 left-10">
                <p className="text-emerald-400 text-sm font-bold tracking-[0.2em] uppercase mb-2">Since 2024</p>
                <h2 className="text-4xl text-white font-serif leading-tight">Redefining <br/> Fashion Cycles.</h2>
              </div>
            </motion.div>
          </div>

          {/* --- RIGHT: THE CONTENT --- */}
          <div className="relative w-full">
            
            {/*  HEADER (THE FIX) */}
            {/* - lg:sticky lg:top-0: Desktop par bilkul top par chipkega.
                - z-20: Ensure karega ki ye cards ke upar layer ho.
                - bg-[#0b1121]: Solid background taaki cards iske piche chup jayein.
                - lg:pt-24 lg:pb-8: Height badha di taaki ye "ceiling" ka kaam kare.
            */}
            <div className="relative lg:sticky lg:top-0 z-20 bg-[#0b1121] py-4 lg:pt-24 lg:pb-8 lg:px-5 mb-8 border-b border-white/10 shadow-[0_10px_30px_-10px_#0b1121]">
               <h2 className="text-3xl lg:text-6xl font-serif text-white">About Us</h2>
               <p className="text-gray-400 mt-2 text-base lg:text-lg">Our journey from clutter to consciousness.</p>
            </div>

            {/* 2. THE CARDS */}
            <div className="flex flex-col gap-6 lg:gap-0 pb-12 lg:pb-24">
                {cards.map((card, index) => (
                  <motion.div
                    key={card.id}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 30 }}
                    viewport={{ once: true, margin: "-10%" }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    
                    className="static lg:sticky bg-white p-6 lg:p-10 rounded-2xl lg:rounded-t-3xl shadow-xl border border-gray-100 min-h-[auto] lg:min-h-[400px]"
                    
                    style={{ 
                      // CALC UPDATE:
                      // 220px base offset rakha hai. 
                      // (Header approx 180-200px lega, toh card uske just niche rukega)
                      top: `calc(220px + ${index * 90}px)`,
                      
                      background: `linear-gradient(145deg, rgba(30, 41, 59, 0.95) 0%, rgba(15, 23, 42, 1) 100%)`
                    }}
                  >
                    {/* Header Row */}
                    <div className="flex justify-between items-center mb-4 lg:mb-6">
                        <div className="flex items-center gap-3 lg:gap-4">
                            <span className="flex items-center justify-center w-8 h-8 lg:w-10 lg:h-10 rounded-full bg-emerald-500/10 text-emerald-400 font-bold border border-emerald-500/20 text-sm lg:text-base">
                                0{card.id}
                            </span>
                            <h3 className="text-xl lg:text-2xl font-bold text-white">{card.title}</h3>
                        </div>
                    </div>

                    {/* Content Body */}
                    <div className="pl-0 lg:pl-14">
                        <p className="text-base lg:text-lg text-gray-300 leading-relaxed mb-6 lg:mb-8">
                            {card.text}
                        </p>
                        <div className="inline-block bg-emerald-500/10 text-emerald-400 px-3 py-1 lg:px-4 lg:py-2 rounded-lg text-xs lg:text-sm font-semibold tracking-wide border border-emerald-500/20">
                            #{card.highlight}
                        </div>
                    </div>
                  </motion.div>
                ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}