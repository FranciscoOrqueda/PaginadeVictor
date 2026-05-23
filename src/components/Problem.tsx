import { motion } from 'framer-motion';
import { XCircle, TrendingDown } from 'lucide-react';

export default function Problem() {
  return (
    <section className="py-24 relative bg-black/50 overflow-hidden">
      {/* Icono gigante de fondo (marca de agua) */}
      <TrendingDown className="absolute top-10 right-4 md:right-10 w-72 h-72 md:w-[500px] md:h-[500px] text-red-500/20 z-0" />
      
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="flex flex-col md:flex-row gap-16 items-center">
          <motion.div 
            className="flex-1"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-6 leading-tight">
              ¿Un mal crédito te está cerrando <span className="text-red-500">las puertas</span>?
            </h2>
            <div className="space-y-4">
              {[
                'Te niegan préstamos para comprar casa o auto.',
                'Pagas tasas de interés altísimas por tener un puntaje bajo.',
                'Sufres llamadas constantes de agencias de cobranza.',
                'No puedes calificar para buenas tarjetas de crédito.'
              ].map((text, i) => (
                <div key={i} className="flex items-start gap-3">
                  <XCircle className="w-6 h-6 text-red-500 flex-shrink-0 mt-0.5" />
                  <p className="text-gray-300 text-lg">{text}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div 
            className="flex-1 relative"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="glass-card p-6 rounded-2xl border-red-500/20">
              <div className="text-center mb-6">
                <h3 className="text-xl font-bold text-gray-200">El peso del mal crédito</h3>
              </div>
              <div className="flex flex-col gap-4 relative">
                {/* Visual representation of problem */}
                <div className="bg-red-500/10 border border-red-500/20 p-4 rounded-xl text-center text-red-200">Reportes Negativos en Buros</div>
                <div className="w-px h-6 bg-red-500/50 mx-auto" />
                <div className="bg-red-500/10 border border-red-500/20 p-4 rounded-xl text-center text-red-200">Puntaje menor a 600</div>
                <div className="w-px h-6 bg-red-500/50 mx-auto" />
                <div className="bg-red-500/10 border border-red-500/20 p-4 rounded-xl text-center text-red-200 font-bold">Miles de dólares perdidos en intereses</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
