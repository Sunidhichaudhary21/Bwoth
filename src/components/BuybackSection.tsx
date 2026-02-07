import { motion } from 'framer-motion';
import { RefreshCw, Shirt, Recycle } from 'lucide-react';

const steps = [
  {
    icon: RefreshCw,
    title: '1. Buyback Program',
    description: 'Firstly, we buy back anything you\'ve purchased from us. This initiative ensures that your clothes have a longer lifecycle and reduces the amount of textile waste. By participating, you recoup investment and contribute to a sustainable fashion industry.',
  },
  {
    icon: Shirt,
    title: '2. Old Clothes Purchase',
    description: 'Secondly, we purchase your old, unwanted clothes that are just taking up space. Regardless of their condition, we see value in these garments. We provide a convenient way to declutter and responsibly dispose of items, preventing them from ending up in landfills.',
  },
  {
    icon: Recycle,
    title: '3. Reuse, Recycle & Upcycle',
    description: 'Additionally, we enhance the lifecycle of your clothing through reuse, recycling, and upcycling. By giving old clothes a new life, we reduce the demand for new textiles. This promotes a circular economy where products are continuously repurposed.',
  },
];

export function BuybackSection() {
  return (
    <section id="policies" className="py-24 lg:py-32 px-6 lg:px-12 bg-surface-200">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-20 max-w-4xl mx-auto">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl lg:text-5xl font-serif text-primary mb-6"
          >
            Buyback Program
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-xl text-text-main leading-relaxed"
          >
            <span className="font-semibold text-primary">Bworth Technologies</span> offers a comprehensive solution to manage your unwanted clothing while promoting environmental sustainability.
          </motion.p>
        </div>

        {/* Process Flow Cards */}
        <div className="grid lg:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.5 }}
              className="bg-white rounded-2xl p-8 lg:p-10 shadow-lg border border-surface-100 hover:shadow-2xl transition-all duration-300"
            >
              <div className="w-16 h-16 bg-surface-100 rounded-2xl flex items-center justify-center mb-8">
                <step.icon className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-2xl font-serif text-primary mb-4">{step.title}</h3>
              <p className="text-text-main leading-relaxed text-sm lg:text-base">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}