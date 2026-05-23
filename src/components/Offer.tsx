import { motion } from 'framer-motion';
import { CreditCard } from 'lucide-react';

export default function Offer() {
  return (
    <section id="oferta" className="py-24 relative border-t border-white/5 overflow-hidden">
      {/* Icono gigante de fondo (marca de agua) */}
      <CreditCard className="absolute top-1/2 left-4 md:left-10 -translate-y-1/2 w-72 h-72 md:w-[450px] md:h-[450px] text-yellow-500/20 z-0" />
      
      <div className="container mx-auto px-6 md:px-12 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Nuestra Promesa: <br/>
            <span className="text-yellow-400">Resultados Reales</span> en tu Historial
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto mb-16 text-lg">
            A diferencia de otras agencias, nosotros analizamos tu caso y atacamos directamente los elementos negativos de tu reporte usando la ley a tu favor.
          </p>
        </motion.div>

        <div className="flex flex-col md:flex-row justify-center gap-8">
          {[
            { title: 'Auditoría Gratuita', desc: 'Analizamos tu reporte crediticio sin costo para identificar exactamente qué te está afectando.' },
            { title: 'Disputas Estratégicas', desc: 'Redactamos cartas legales enviadas a los burós para exigir la remoción de marcas negativas.' },
            { title: 'Educación Financiera', desc: 'Te guiamos paso a paso sobre cómo usar tus tarjetas para que tu puntaje no vuelva a caer.' }
          ].map((item, idx) => (
            <motion.div 
              key={idx}
              className="glass-card p-8 rounded-2xl flex-1 hover:border-yellow-500/50 transition-colors text-left"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
            >
              <div className="w-12 h-12 bg-yellow-500/10 rounded-full flex items-center justify-center text-yellow-400 font-bold text-xl mb-6">
                0{idx + 1}
              </div>
              <h3 className="text-xl font-bold mb-3">{item.title}</h3>
              <p className="text-gray-400">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
