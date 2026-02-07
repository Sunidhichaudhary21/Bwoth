import { motion } from 'framer-motion';

export function MissionVisionSection() {
  return (
    <section className="py-24 lg:py-32 px-6 lg:px-12 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto space-y-32">
        
        {/* --- MISSION BLOCK --- */}
        <div id="mission" className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div 
             initial={{ opacity: 0, x: -50 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true }}
             transition={{ duration: 0.8 }}
             className="space-y-8"
          >
            <h2 className="text-4xl lg:text-5xl font-serif text-primary">Our Mission</h2>
            <div className="space-y-6 text-lg text-text-main leading-relaxed">
              <p>
                <span className="font-semibold text-primary">Bworth Technologies</span> Our mission is to revolutionize the fashion industry through a unique buyback program that allows consumers to return their clothes after a period of use, ensuring that every item has an extended lifecycle. We aim to solve the problem of wardrobe clutter by offering a sustainable solution that benefits both consumers and sellers.
              </p>
              <p>
                By organizing offline events in residential societies and partnering with brands, we intend to create a direct and engaging platform for our customers. We are committed to providing a flexible commission program for sellers and ensuring the clearance of dead stock, thus promoting a circular economy. Our mission is to foster trust and build long-term relationships with our customers by offering innovative and sustainable fashion solutions.
              </p>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1523381210434-271e8be1f52b?q=80&w=2070&auto=format&fit=crop"
                alt="Circular economy in fashion"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
          </motion.div>
        </div>

        {/* --- VISION BLOCK --- */}
        <div id="vision" className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image comes First on Desktop, Second on Mobile */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative order-2 lg:order-1"
          >
            <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=2070&auto=format&fit=crop"
                alt="Sustainable future vision"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-8 order-1 lg:order-2"
          >
            <h2 className="text-4xl lg:text-5xl font-serif text-primary">Our Vision</h2>
            <div className="space-y-6 text-lg text-text-main leading-relaxed">
              <p>
                <span className="font-semibold text-primary">BWorth Technologies Private Limited</span> envisions creating a sustainable ecosystem within the fashion marketplace, where both consumers and sellers benefit in a win-win scenario. Our goal is to transform the fast fashion industry by promoting sustainability and environmental consciousness.
              </p>
              <p>
                By addressing the common issue of overfilled wardrobes with clothes that are no longer worn but not entirely discarded, we aim to provide a solution that helps individuals manage their wardrobe efficiently but also contributes to environmental sustainability. Our vision is to make fashion consumption more responsible and to instill a sense of value in every garment purchased.
              </p>
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
}