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
            We are thrilled to announce our collaboration with <span className="font-bold text-primary">"Make in India"</span> and various "Made in India" brands, bringing you an exceptional range of products that celebrate the spirit of Indian craftsmanship and innovation. This partnership underscores our commitment to supporting local businesses and promoting indigenous talent. By joining hands with these brands, we aim to offer our customers high-quality, authentic Indian products that reflect the rich cultural heritage and modern ingenuity of India.
          </p>

          <p>
            Whether it's traditional handicrafts, contemporary fashion, or cutting-edge technology, our curated selection ensures that you experience the best of what India has to offer. Each product in our collection is a testament to the dedication and skill of Indian artisans and entrepreneurs. We believe in the power of local production and are proud to provide a platform for these talented individuals and companies to showcase their work on a larger stage.
          </p>

          <p>
            Stay tuned as we unveil an exciting array of products designed and manufactured in India, showcasing the perfect blend of tradition and modernity. Embrace the essence of India with our upcoming collections and be a part of this vibrant journey. Your support not only helps preserve India's rich cultural legacy but also drives innovation and growth within the local economy. Join us in celebrating the unique and diverse spirit of India through our exclusive range of "Made in India" products.
          </p>
        </motion.div>
      </div>
    </section>
  );
}