import { motion } from 'framer-motion';

export function BrandAssociationSection() {
  return (
    <section id="brands" className="py-24 lg:py-32 px-6 lg:px-12 bg-primary/5 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-accent/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
      
      <div className="max-w-4xl mx-auto text-center relative z-10">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl lg:text-5xl font-serif text-primary mb-12"
        >
          Brand Association
        </motion.h2>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="space-y-8 text-lg text-text-main leading-relaxed"
        >
          <p>
            We are thrilled to announce our collaboration with <span className="font-bold text-primary">"Make in India"</span> and various indigenous brands. This partnership underscores our commitment to supporting local businesses and promoting indigenous talent.
          </p>

          <p>
            Whether it's traditional handicrafts, contemporary fashion, or cutting-edge technology, our curated selection ensures that you experience the best of what India has to offer.
          </p>

          <div className="pt-8 border-t border-primary/10 mt-8">
            <p className="italic font-serif text-2xl text-primary">
              "Celebrating the unique and diverse spirit of India."
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}