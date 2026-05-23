import { motion } from 'framer-motion';
import { Home, Percent, CreditCard, ShieldCheck } from 'lucide-react';

export default function Benefits() {
  const benefits = [
    {
      icon: <Home className="w-8 h-8 text-yellow-400" />,
      title: 'Compra tu Casa',
      desc: 'Califica para la hipoteca de la casa de tus sueños sin que te pidan un enganche imposible.'
    },
    {
      icon: <Percent className="w-8 h-8 text-yellow-400" />,
      title: 'Menos Intereses',
      desc: 'Ahorra miles de dólares al año al acceder a las tasas de interés más bajas del mercado.'
    },
    {
      icon: <CreditCard className="w-8 h-8 text-yellow-400" />,
      title: 'Mejores Tarjetas',
      desc: 'Accede a tarjetas de crédito premium con recompensas, cashback y límites altos.'
    },
    {
      icon: <ShieldCheck className="w-8 h-8 text-yellow-400" />,
      title: 'Paz Mental',
      desc: 'Despídete del estrés financiero y las llamadas de acoso de las agencias de cobranza.'
    }
  ];

  return (
    <section id="beneficios" className="py-24 relative overflow-hidden bg-gradient-to-b from-black via-zinc-900/40 to-black">
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="text-center mb-16">
          <motion.h2 
            className="text-3xl md:text-5xl font-bold mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Lo que logras con un <span className="text-yellow-400">Excelente Crédito</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((benefit, idx) => (
            <motion.div
              key={idx}
              className="glass-card p-8 rounded-2xl hover:-translate-y-2 transition-transform duration-300"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
            >
              <div className="mb-6">{benefit.icon}</div>
              <h3 className="text-xl font-bold mb-3">{benefit.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{benefit.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
