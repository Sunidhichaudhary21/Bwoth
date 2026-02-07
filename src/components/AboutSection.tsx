import { motion } from 'framer-motion';

export function AboutSection() {
  return (
    <section id="about" className="py-24 lg:py-32 px-6 lg:px-12 bg-surface-100 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Column - Image (Slides in from Left) */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1556905055-8f358a7a47b2?q=80&w=2070&auto=format&fit=crop"
                alt="Bworth Technologies workspace"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
          </motion.div>

          {/* Right Column - Text (Slides in from Right) */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-8"
          >
            <h2 className="text-4xl lg:text-5xl font-serif text-primary">About Us</h2>
            
            <div className="space-y-6 text-lg text-text-main leading-relaxed">
              <p>
                Founded in April 2024 in Gurugram, <span className="font-semibold text-primary">Bworth Technologies Pvt Ltd</span> addresses the persistent problem of wardrobe clutter, for which no established solution exists. Without proper disposal methods, used apparel often ends up in landfills, releasing harmful carbon emissions that damage our environment. To mitigate this environmental impact, Bworth has developed an ecosystem where used apparel is repurposed through reuse, upcycling, and recycling methods.
              </p>
              <p>
                Our vision extends beyond environmental conservation to also address changing fashion trends. Our flagship Buyback program plays a crucial role in this by helping to reduce the fashion industry's carbon footprint and its environmental impact. This program allows consumers to participate in a circular economy, promoting the sustainable use of fashion.
              </p>
              <p className="border-l-4 border-accent pl-6 italic text-text-muted">
                "Bworth is more than just a company; it is a movement towards conscious consumerism. We strive to give every clothing item a second chance, significantly reducing environmental damage. Our mission is to integrate sustainability into the fabric of fashion, thereby preserving the planet's beauty for future generations."
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}