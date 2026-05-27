import { motion } from 'framer-motion';
import { Briefcase, ShieldCheck, TrendingUp, Award } from 'lucide-react';
import victorImage from '../assets/victor_professional.png';

export default function About() {
  return (
    <section id="sobre-mi" className="py-24 relative overflow-hidden bg-black/40 border-t border-b border-white/5">
      {/* Glow effect behind the image */}
      <div className="absolute top-1/2 left-1/4 md:left-1/3 w-96 h-96 bg-emerald-500/10 rounded-full blur-[100px] -z-10 -translate-y-1/2" />
      
      {/* Icono gigante de fondo (marca de agua) */}
      <Briefcase className="absolute bottom-10 right-4 md:right-10 w-72 h-72 md:w-[450px] md:h-[450px] text-white/5 z-0" />
      
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
          
          {/* Image side */}
          <motion.div 
            className="flex-1 relative flex justify-center w-full lg:w-auto"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            {/* The image container */}
            <div className="relative w-full max-w-md">
              <img 
                src={victorImage} 
                alt="Víctor - Asesor Financiero" 
                className="w-full object-cover rounded-[2rem] relative z-10 border border-emerald-500/20 shadow-[0_0_50px_rgba(16,185,129,0.15)]"
              />
              <div className="absolute -bottom-8 -right-8 w-full h-full bg-emerald-600/10 rounded-[2rem] -z-10 blur-2xl"></div>
              
              {/* Floating Stat Card 1 */}
              <div className="absolute -left-6 md:-left-12 top-20 glass-card-emerald p-4 rounded-2xl flex items-center gap-4 z-20 animate-[bounce_6s_infinite]">
                <div className="w-12 h-12 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-400">
                  <Award className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-2xl font-bold text-white">+500</div>
                  <div className="text-xs text-emerald-400 uppercase tracking-wider font-semibold">Casos de Éxito</div>
                </div>
              </div>

              {/* Floating Stat Card 2 */}
              <div className="absolute -right-6 md:-right-8 bottom-20 glass-card-emerald p-4 rounded-2xl flex items-center gap-4 z-20 animate-[bounce_7s_infinite_reverse]">
                <div className="w-12 h-12 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-400">
                  <TrendingUp className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-2xl font-bold text-white">100%</div>
                  <div className="text-xs text-emerald-400 uppercase tracking-wider font-semibold">Compromiso</div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Text side */}
          <motion.div 
            className="flex-1"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-400 text-sm font-semibold mb-6">
              <ShieldCheck className="w-4 h-4" />
              El experto detrás de tu transformación
            </div>
            
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-8 leading-tight">
              Hola, soy <span className="text-gradient">Víctor.</span><br/>
              <span className="text-2xl md:text-3xl text-gray-400 font-medium mt-2 block">Y entiendo exactamente por lo que pasas.</span>
            </h2>
            
            <div className="space-y-6 text-gray-300 text-lg">
              <p className="leading-relaxed">
                Hace años, descubrí cómo el sistema crediticio puede cerrarle las puertas a personas trabajadoras por errores menores o situaciones completamente fuera de su control. 
              </p>
              
              <div className="glass-card p-6 rounded-2xl border-l-4 border-l-emerald-500">
                <p className="italic text-gray-200">
                  "Después de aprender las leyes de protección al consumidor (FCRA) y cómo disputar legalmente ante los burós de crédito, mi misión fue clara: ayudar a otros a limpiar su historial."
                </p>
              </div>

              <p className="leading-relaxed">
                Hoy, mi equipo y yo usamos estrategias de alto nivel y comprobadas para <strong className="text-white font-semibold border-b border-emerald-500">eliminar reportes negativos</strong>. Te ayudaremos a recuperar tu libertad financiera, acceder a la casa de tus sueños y dejar de pagar intereses altísimos de una vez por todas.
              </p>
            </div>
            
            <div className="mt-10 flex flex-col sm:flex-row gap-4">
              <a 
                href="#cta" 
                className="inline-flex items-center justify-center px-8 py-4 bg-emerald-500 text-black font-bold rounded-full hover:bg-emerald-400 hover:scale-105 transition-all shadow-[0_0_20px_rgba(16,185,129,0.3)]"
              >
                Conoce Mi Método
              </a>
              <a 
                href="#casos-exito" 
                className="inline-flex items-center justify-center px-8 py-4 bg-transparent border border-emerald-500/30 text-emerald-400 font-bold rounded-full hover:bg-emerald-500/10 transition-colors"
              >
                Ver Casos de Éxito
              </a>
            </div>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}
