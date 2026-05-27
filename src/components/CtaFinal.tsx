import { motion } from 'framer-motion';

export default function CtaFinal() {
  return (
    <section id="cta" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-emerald-500/5" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-emerald-600/10 rounded-full blur-[120px] -z-10" />
      
      <div className="container mx-auto px-6 md:px-12 text-center relative z-10">
        <motion.div
          className="glass-card-emerald p-12 rounded-3xl max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-6xl font-bold mb-6 text-white">
            ¿Listo para <span className="text-emerald-400">reparar tu crédito</span> y cambiar tu vida?
          </h2>
          <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto">
            Agenda una consulta gratuita hoy mismo. Analizaremos tu reporte y te daremos un plan de acción exacto para subir tu puntaje.
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-6">
            <a 
              href="/thank-you" 
              className="w-full sm:w-auto px-10 py-5 bg-gradient-to-r from-emerald-400 to-emerald-600 text-black text-lg font-bold rounded-full hover:scale-105 transition-transform shadow-[0_0_20px_rgba(234,179,8,0.4)]"
            >
              Consultoría Gratis
            </a>
            <span className="text-sm text-gray-400">
              Sin compromiso. Análisis 100% Confidencial.
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
