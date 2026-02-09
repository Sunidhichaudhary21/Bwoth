import { motion } from 'framer-motion';
import { Cog } from 'lucide-react';

export function BrandAssociationSection() {
  return (
    <section id="brands" className="relative py-24 lg:py-32 bg-[#050914] overflow-hidden text-white border-t border-white/5">
      
      {/* --- BACKGROUND AMBIANCE (Green Industrial Theme) --- */}
      {/* 1. The Rotating Gear (Symbol of Industry) - Now Green */}
      <motion.div 
        animate={{ rotate: 360 }}
        transition={{ duration: 120, repeat: Infinity, ease: "linear" }}
        className="absolute top-0 right-[-20%] lg:right-[-10%] w-150 h-150 lg:w-250 lg:h-250 text-emerald-500/5 pointer-events-none z-0 opacity-50"
      >
        <Cog className="w-full h-full" />
      </motion.div>

      {/* 2. Green Glow */}
      <div className="absolute top-1/4 left-0 w-125 h-125 bg-emerald-600/10 rounded-full blur-[120px] pointer-events-none z-0"></div>


      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        
        {/* --- HEADER (Centered & Green) --- */}
        <div className="mb-8 lg:mb-12 text-center">

            <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="text-5xl lg:text-7xl font-serif text-white leading-tight"
            >
                Brand <span className="text-transparent bg-clip-text bg-linear-to-r from-emerald-200 via-green-400 to-emerald-600">Association</span>
            </motion.h2>
        </div>

        {/* --- THE CONTENT (Centered Paragraphs) --- */}
        {/* Removed grid, using max-w-4xl mx-auto for centering */}
        <div className="max-w-7xl mx-auto space-y-12">
            
            {/* Paragraph 1 */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="relative pl-4 lg:pl-6 border-l-2 border-white/10"
            >
                <p className="text-lg lg:text-xl text-gray-300 leading-relaxed font-light">
                    We are thrilled to announce our collaboration with <strong className="text-white font-serif">"Make in India"</strong> and various <strong className="text-white font-serif">"Made in India"</strong> brands, bringing you an exceptional range of products that celebrate the spirit of Indian craftsmanship and innovation. This partnership underscores our commitment to supporting local businesses and promoting indigenous talent. By joining hands with these brands, we aim to offer our customers high-quality, authentic Indian products that reflect the rich cultural heritage and modern ingenuity of India.
                </p>
            </motion.div>

            {/* Paragraph 2 */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="relative pl-4 lg:pl-6 border-l-2 border-white/10"
            >
                    <p className="text-lg lg:text-xl text-gray-300 leading-relaxed font-light">
                    Whether it's traditional handicrafts, contemporary fashion, or cutting-edge technology, our curated selection ensures that you experience the best of what India has to offer. Each product in our collection is a testament to the dedication and skill of Indian artisans and entrepreneurs. We believe in the power of local production and are proud to provide a platform for these talented individuals and companies to showcase their work on a larger stage.
                    </p>
            </motion.div>

            {/* Paragraph 3 (Conclusion with Green Highlight) */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              // Changed border color to emerald green
              className="relative pl-4 lg:pl-6 border-l-4 border-emerald-500" 
            >
                    <p className="text-lg lg:text-xl text-white leading-relaxed font-normal">
                    Stay tuned as we unveil an exciting array of products designed and manufactured in India, showcasing the perfect blend of tradition and modernity. Embrace the essence of India with our upcoming collections and be a part of this vibrant journey. Your support not only helps preserve India's rich cultural legacy but also drives innovation and growth within the local economy. Join us in celebrating the unique and diverse spirit of India through our exclusive range of "Made in India" products.
                    </p>
            </motion.div>

        </div>

      </div>
    </section>
  );
}