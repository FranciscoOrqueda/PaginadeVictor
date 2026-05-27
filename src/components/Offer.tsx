import { motion } from 'framer-motion';
import { FileSearch, Scale, Lightbulb, ArrowUpRight } from 'lucide-react';

export default function Offer() {
  const steps = [
    { 
      id: '01',
      title: 'Auditoría Gratuita', 
      desc: 'Analizamos tu reporte crediticio sin costo para identificar exactamente qué te está afectando. Evaluamos las cuentas negativas, consultas excesivas y errores ocultos en tu historial.',
      icon: <FileSearch className="w-12 h-12 md:w-16 md:h-16 text-emerald-400" />
    },
    { 
      id: '02',
      title: 'Disputas Legales', 
      desc: 'Redactamos cartas amparadas por la FCRA exigiendo a los burós la remoción inmediata de marcas.',
      icon: <Scale className="w-10 h-10 text-emerald-400" />
    },
    { 
      id: '03',
      title: 'Educación Financiera', 
      desc: 'Te enseñamos a construir crédito sólido para que tu puntaje suba y nunca vuelva a caer.',
      icon: <Lightbulb className="w-10 h-10 text-emerald-400" />
    }
  ];

  return (
    <section id="oferta" className="py-24 md:py-32 relative border-t border-white/5 overflow-hidden bg-[#020617]">
      {/* Background glow */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-emerald-600/5 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-emerald-900/10 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-block px-4 py-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-400 text-sm font-semibold mb-6 uppercase tracking-widest">
              El Proceso
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight text-white">
              Resultados Reales <br className="hidden md:block" />
              <span className="text-emerald-400">Paso a Paso</span>
            </h2>
            <p className="text-gray-400 text-lg">
              Nuestro método comprobado para limpiar, restaurar y potenciar tu perfil crediticio de forma definitiva y legal.
            </p>
          </motion.div>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 max-w-6xl mx-auto">
          
          {/* Main Card (Left side taking 7 columns) */}
          <motion.div 
            className="lg:col-span-7 group relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#0f172a] to-[#020617] border border-white/10 p-8 md:p-12 min-h-[400px] flex flex-col justify-between hover:border-emerald-500/50 transition-colors duration-500"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {/* Background Hover Glow */}
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
            
            <div className="relative z-10">
              <div className="w-20 h-20 bg-black border border-emerald-500/20 rounded-2xl flex items-center justify-center mb-10 shadow-[0_0_20px_rgba(16,185,129,0.15)] group-hover:scale-110 transition-transform duration-500">
                {steps[0].icon}
              </div>
              <div className="flex items-center gap-4 mb-4">
                <span className="text-emerald-400 font-mono font-bold text-xl">{steps[0].id}</span>
                <h3 className="text-3xl md:text-4xl font-bold text-white">{steps[0].title}</h3>
              </div>
              <p className="text-gray-400 text-lg leading-relaxed max-w-md">
                {steps[0].desc}
              </p>
            </div>
            
            <div className="absolute right-8 top-8 w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-white/30 group-hover:bg-emerald-500 group-hover:text-black group-hover:border-emerald-500 transition-all duration-500">
              <ArrowUpRight className="w-6 h-6" />
            </div>
          </motion.div>

          {/* Right Column (taking 5 columns, holding 2 cards) */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            
            {/* Top Right Card */}
            <motion.div 
              className="group relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-white/5 to-transparent border border-white/10 p-8 flex-1 flex flex-col justify-center hover:border-emerald-500/50 transition-colors duration-500"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="absolute inset-0 bg-gradient-to-bl from-emerald-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
              <div className="relative z-10 flex items-start gap-6">
                <div className="w-16 h-16 bg-black border border-emerald-500/20 rounded-2xl flex items-center justify-center shrink-0 shadow-[0_0_15px_rgba(16,185,129,0.1)] group-hover:scale-110 transition-transform duration-500">
                  {steps[1].icon}
                </div>
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-emerald-400 font-mono font-bold">{steps[1].id}</span>
                    <h3 className="text-xl md:text-2xl font-bold text-white">{steps[1].title}</h3>
                  </div>
                  <p className="text-gray-400 text-sm md:text-base leading-relaxed">
                    {steps[1].desc}
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Bottom Right Card */}
            <motion.div 
              className="group relative overflow-hidden rounded-[2rem] bg-gradient-to-tr from-white/5 to-transparent border border-white/10 p-8 flex-1 flex flex-col justify-center hover:border-emerald-500/50 transition-colors duration-500"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <div className="absolute inset-0 bg-gradient-to-tl from-emerald-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
              <div className="relative z-10 flex items-start gap-6">
                <div className="w-16 h-16 bg-black border border-emerald-500/20 rounded-2xl flex items-center justify-center shrink-0 shadow-[0_0_15px_rgba(16,185,129,0.1)] group-hover:scale-110 transition-transform duration-500">
                  {steps[2].icon}
                </div>
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-emerald-400 font-mono font-bold">{steps[2].id}</span>
                    <h3 className="text-xl md:text-2xl font-bold text-white">{steps[2].title}</h3>
                  </div>
                  <p className="text-gray-400 text-sm md:text-base leading-relaxed">
                    {steps[2].desc}
                  </p>
                </div>
              </div>
            </motion.div>
            
          </div>
        </div>
      </div>
    </section>
  );
}
