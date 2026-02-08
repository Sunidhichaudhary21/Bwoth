import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const products = [
  {
    id: 1,
    title: "Textile Recycling",
    category: "Zero Waste",
    desc: "We collect post-consumer apparel and process it into raw fibers. These fibers are then spun into new, high-quality yarns, closing the loop on fashion waste.",
    image: "https://images.unsplash.com/photo-1544441893-675973e31985?q=80&w=2070&auto=format&fit=crop",
    color: "from-emerald-500 to-green-500"
  },
  {
    id: 2,
    title: "Upcycled Collections",
    category: "Premium Fashion",
    desc: "Our design team reimagines vintage fabrics into limited-edition, premium garments. Each piece tells a unique story and saves roughly 5kg of CO2 emissions.",
    image: "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?q=80&w=1974&auto=format&fit=crop",
    color: "from-orange-500 to-amber-500"
  },
  {
    id: 3,
    title: "Corporate Buyback",
    category: "B2B Solutions",
    desc: "We partner with major retail brands to set up in-store collection bins and reverse logistics, helping companies meet their sustainability goals effortlessly.",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069&auto=format&fit=crop",
    color: "from-blue-500 to-indigo-500"
  }
];

export function ProductsSection() {
  const targetRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: targetRef,
  });

  const x = useTransform(scrollYProgress, [0, 1], ["1%", "-35%"]);

  return (
    <section ref={targetRef} id="products" className="relative h-[300vh] bg-[#0b1121]">
      
      {/* --- STICKY CONTAINER --- */}
      <div className="sticky top-0 flex h-screen items-center overflow-hidden">
        
        {/* Background Title & Progress Bar */}
        {/* Changed: w-full, left-0, and px-6 (mobile) / px-10 (desktop) */}
        <div className="absolute top-8 lg:top-20 left-0 w-full px-6 lg:px-10 z-10">
            <h2 className="text-white/80 text-3xl md:text-4xl lg:text-5xl font-serif">
                Our Services & Product <span className="text-primary-500">.</span>
            </h2>
            <p className="text-white/40 mt-2 flex items-center gap-2 text-sm lg:text-base">
                Scroll to explore <ArrowRight className="w-4 h-4" />
            </p>

            {/* Changed: w-full to cover the display */}
            <div className="mt-6 h-0.5 w-full bg-white/10 rounded-full overflow-hidden">
                <motion.div
                    style={{ scaleX: scrollYProgress }} 
                    className="h-full bg-linear-to-r from-[#39539c] to-[#0b1121] origin-left"
                />
            </div>
        </div>

        {/* --- HORIZONTAL TRACK --- */}
        <motion.div style={{ x }} className="flex gap-6 lg:gap-10 pl-6 lg:pl-10">
          
          {products.map((product) => (
            <div
              key={product.id}
              className="group top-22 relative h-[65vh] lg:h-[70vh] w-[85vw] md:w-[60vw] lg:w-[45vw] shrink-0 overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur-md transition-colors hover:border-white/20"
            >
                {/* Image Section */}
                <div className="h-3/5 w-full overflow-hidden relative">
                    <div className="absolute top-4 left-4 z-10 px-4 py-1 rounded-full bg-black/50 backdrop-blur-sm border border-white/10 text-xs font-medium text-white uppercase tracking-wider">
                        {product.category}
                    </div>
                    <img 
                        src={product.image} 
                        alt={product.title} 
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-linear-to-t from-[#0b1121] to-transparent opacity-80"></div>
                </div>

                {/* Content Section */}
                <div className="absolute bottom-0 w-full p-6 md:p-12 flex flex-col justify-end h-2/5">
                    <div className={`w-12 h-1 mb-4 lg:mb-6 rounded-full bg-linear-to-r ${product.color}`}></div>
                    
                    <h3 className="text-2xl md:text-3xl lg:text-4xl font-serif text-white mb-2 lg:mb-4">
                        {product.title}
                    </h3>
                    
                    <p className="text-gray-400 text-sm md:text-lg leading-relaxed line-clamp-3 md:line-clamp-none">
                        {product.desc}
                    </p>

                    <button className="mt-6 md:mt-8 flex items-center gap-2 text-white/70 hover:text-white transition-colors text-xs md:text-sm uppercase tracking-widest font-bold group/btn">
                        Learn More 
                        <ArrowRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-2" />
                    </button>
                </div>
            </div>
          ))}

        </motion.div>
      </div>
    </section>
  );
}