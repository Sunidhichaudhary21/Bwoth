import { motion } from 'framer-motion';
import { ShoppingBag, Globe, Recycle, ArrowUpRight } from 'lucide-react';

export function BuybackSection() {
  return (
    <section id="buyback" className="relative py-24 lg:py-32 bg-[#0b1121] text-white overflow-hidden">
      
      {/* Subtle Background Blob */}
      <div className="absolute top-0 right-0 w-150 h-150 bg-primary/5 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        
        {/* Simple Header */}
        <div className="max-w-3xl mb-16">
            <span className="text-emerald-500 font-bold tracking-[0.2em] uppercase text-sm mb-4 block">
                Our Solution
            </span>
            <h2 className="text-4xl lg:text-5xl font-serif leading-tight text-white">
                A Comprehensive Solution for <br/> <span className="text-emerald-400">Unwanted Clothing.</span>
            </h2>
        </div>

        {/* --- THE BENTO GRID --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            
            {/* CARD 1: THE BUYBACK OFFER (Spans 2 columns) */}
            <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="col-span-1 lg:col-span-2 bg-white/5 backdrop-blur-xl border border-white/10 p-8 lg:p-12 rounded-3xl hover:bg-white/10 transition-colors duration-500 group"
            >
                <div className="w-12 h-12 bg-blue-500/20 rounded-full flex items-center justify-center text-blue-400 mb-8 group-hover:scale-110 transition-transform">
                    <ShoppingBag className="w-6 h-6" />
                </div>
                
                <h3 className="text-2xl lg:text-3xl font-serif mb-6">We Buy It All Back.</h3>
                
                <div className="space-y-6 text-gray-400 text-lg leading-relaxed">
                    <p>
                        <strong className="text-white">Firstly,</strong> we buy back anything you've purchased from us. This ensures your Bworth clothes have a longer lifecycle and never become waste.
                    </p>
                    <p>
                        <strong className="text-white">Secondly,</strong> we purchase your old, unwanted clothes—regardless of brand or condition. We see value where others see clutter. It’s a convenient way to declutter while recouping some of your investment.
                    </p>
                </div>
            </motion.div>

            {/* CARD 2: LANDFILL PREVENTION (Spans 1 column) */}
            <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="col-span-1 bg-linear-to-br from-emerald-900/40 to-black border border-white/10 p-8 lg:p-12 rounded-3xl relative overflow-hidden group"
            >
                <div className="absolute top-0 right-0 p-8 opacity-20 group-hover:opacity-40 transition-opacity">
                    <Globe className="w-32 h-32 text-emerald-500" />
                </div>

                <div className="relative z-10 h-full flex flex-col justify-between">
                    <div className="w-12 h-12 bg-emerald-500/20 rounded-full flex items-center justify-center text-emerald-400 mb-8">
                        <Globe className="w-6 h-6" />
                    </div>
                    
                    <div>
                        <h3 className="text-2xl font-serif mb-4">Zero Landfill.</h3>
                        <p className="text-gray-400 leading-relaxed">
                            Our efforts prevent old clothes from ending up in landfills, mitigating harmful pollution and environmental damage.
                        </p>
                    </div>
                </div>
            </motion.div>

            {/* CARD 3: LIFECYCLE ENHANCEMENT (Full Width) */}
            <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="col-span-1 md:col-span-2 lg:col-span-3 bg-white/5 backdrop-blur-xl border border-white/10 p-8 lg:p-12 rounded-3xl flex flex-col lg:flex-row gap-12 items-center"
            >
                <div className="lg:w-1/2">
                    <div className="w-12 h-12 bg-purple-500/20 rounded-full flex items-center justify-center text-purple-400 mb-8">
                        <Recycle className="w-6 h-6" />
                    </div>
                    <h3 className="text-2xl lg:text-3xl font-serif mb-4">Enhancing the Lifecycle.</h3>
                    <p className="text-gray-400 text-lg leading-relaxed mb-8">
                        We reduce the demand for new textiles by giving old clothes a new life through <span className="text-white font-semibold">Reuse, Recycling, and Upcycling</span>. This promotes a circular economy where products are continuously repurposed, minimizing waste and conserving resources.
                    </p>
                    
                    <button className="flex items-center gap-2 text-white font-bold uppercase tracking-widest text-sm hover:text-purple-400 transition-colors">
                        Join the Movement <ArrowUpRight className="w-4 h-4" />
                    </button>
                </div>

                {/* Simple Visual for Lifecycle */}
                <div className="lg:w-1/2 w-full h-64 rounded-2xl overflow-hidden relative">
                    <img 
                        src="https://images.unsplash.com/photo-1532453288672-3a27e9be9efd?q=80&w=1964&auto=format&fit=crop" 
                        alt="Circular Economy" 
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-primary/20 mix-blend-multiply"></div>
                </div>
            </motion.div>

        </div>
      </div>
    </section>
  );
}