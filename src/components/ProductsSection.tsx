import { motion } from 'framer-motion';
import { ShoppingBag, Calendar, Store } from 'lucide-react';

const products = [
  {
    icon: ShoppingBag,
    title: 'Thrifting Platform',
    subtitle: 'Offline & Online',
    description: 'A comprehensive platform that bridges physical and digital thrifting experiences, making sustainable fashion accessible to everyone.',
  },
  {
    icon: Calendar,
    title: 'Offline Events',
    subtitle: 'Community Driven',
    description: 'Engaging community events held in residential societies, creating direct connections and promoting sustainable fashion practices.',
  },
  {
    icon: Store,
    title: 'Unique Marketplace',
    subtitle: 'Curated Selection',
    description: 'A curated marketplace featuring pre-loved and sustainable fashion items, each with its own story and extended lifecycle.',
  },
];

export function ProductsSection() {
  return (
    <section id="products" className="py-24 lg:py-32 px-6 lg:px-12 bg-surface-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl lg:text-5xl font-serif text-primary mb-6"
          >
            Products & Services
          </motion.h2>
          <p className="text-xl text-text-muted max-w-2xl mx-auto">
            Our innovative solutions designed to transform the fashion industry.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.5 }} // Stagger effect
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 group"
            >
              <div className="mb-6">
                <div className="w-16 h-16 bg-surface-100 rounded-full flex items-center justify-center group-hover:bg-primary transition-colors duration-300">
                  <product.icon className="w-8 h-8 text-primary group-hover:text-white transition-colors duration-300" />
                </div>
              </div>
              <h3 className="text-2xl font-serif text-primary mb-1">{product.title}</h3>
              <p className="text-sm font-medium text-accent uppercase tracking-wide mb-4">{product.subtitle}</p>
              <p className="text-text-main leading-relaxed">{product.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}