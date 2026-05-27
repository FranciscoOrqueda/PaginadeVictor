import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';

export default function Solution() {
  return (
    <section className="py-24 relative overflow-hidden bg-gradient-to-b from-black via-zinc-900/30 to-black">
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-[100px] -z-10" />
      
      {/* Icono gigante de fondo (marca de agua) */}
      <CheckCircle2 className="absolute bottom-10 left-4 md:left-10 w-72 h-72 md:w-[400px] md:h-[400px] text-white/20 z-0" />

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="flex flex-col-reverse md:flex-row gap-16 items-center">
          
          <motion.div 
            className="flex-1 relative w-full"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="glass-card-emerald p-8 rounded-2xl">
              <div className="text-center mb-6">
                <h3 className="text-xl font-bold text-emerald-400">La Ruta al Éxito Financiero</h3>
              </div>
              <div className="flex flex-col gap-4 relative">
                <div className="bg-emerald-500/10 border border-emerald-500/20 p-4 rounded-xl text-center text-emerald-100">Auditoría Crediticia Profunda</div>
                <div className="w-px h-6 bg-emerald-500/50 mx-auto" />
                <div className="bg-emerald-500/10 border border-emerald-500/20 p-4 rounded-xl text-center text-emerald-100">Disputas Legales (FCRA)</div>
                <div className="w-px h-6 bg-emerald-500/50 mx-auto" />
                <div className="bg-emerald-500/20 border border-emerald-400 p-4 rounded-xl text-center text-emerald-400 font-bold">Aumento de Puntaje & Aprobaciones</div>
              </div>
            </div>
          </motion.div>

          <motion.div 
            className="flex-1"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-6 leading-tight">
              La Solución Definitiva para <span className="text-gradient">Limpiar tu Historial</span>
            </h2>
            <div className="space-y-4">
              {[
                'Analizamos cada línea de tu reporte en busca de errores e inexactitudes.',
                'Enviamos disputas agresivas y respaldadas por la ley a Equifax, Experian y TransUnion.',
                'Negociamos eliminaciones con acreedores y agencias de colección.',
                'Te asesoramos para reconstruir crédito positivo simultáneamente.'
              ].map((text, i) => (
                <div key={i} className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-emerald-500 flex-shrink-0 mt-0.5" />
                  <p className="text-gray-300 text-lg">{text}</p>
                </div>
              ))}
            </div>
            
            <div className="mt-10">
              <a 
                href="#cta" 
                className="inline-block px-8 py-3 rounded-full bg-white/5 border border-emerald-500/30 text-emerald-400 font-semibold hover:bg-emerald-500/10 transition-colors"
              >
                Inicia tu Proceso
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
