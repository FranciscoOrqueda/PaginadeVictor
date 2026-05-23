import { motion } from 'framer-motion';
import { Briefcase } from 'lucide-react';

export default function About() {
  return (
    <section id="sobre-mi" className="py-24 relative overflow-hidden bg-black/40 border-t border-b border-white/5">
      {/* Glow effect behind the image */}
      <div className="absolute top-1/2 left-1/4 md:left-1/3 w-96 h-96 bg-yellow-500/10 rounded-full blur-[100px] -z-10 -translate-y-1/2" />
      
      {/* Icono gigante de fondo (marca de agua) */}
      <Briefcase className="absolute bottom-10 right-4 md:right-10 w-72 h-72 md:w-[450px] md:h-[450px] text-white/20 z-0" />
      
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="flex flex-col md:flex-row items-center gap-12 lg:gap-20">
          
          {/* Image side */}
          <motion.div 
            className="flex-1 relative flex justify-center"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            {/* The image container with a bottom gradient fade */}
            <div className="relative w-full max-w-sm">
              <img 
                src="https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                alt="Victor" 
                className="w-full object-cover rounded-3xl relative z-10 border border-white/10 shadow-[0_0_40px_rgba(234,179,8,0.15)]"
              />
              <div className="absolute -bottom-6 -right-6 w-full h-full bg-yellow-600/20 rounded-3xl -z-10 blur-xl"></div>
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
            <div className="inline-block px-4 py-1.5 rounded-full border border-yellow-500/30 bg-yellow-500/10 text-yellow-400 text-sm font-semibold mb-6">
              El experto detrás de tu transformación
            </div>
            
            <h2 className="text-3xl md:text-5xl font-bold mb-6 leading-tight">
              Hola, soy <span className="text-gradient">Víctor</span> y entiendo exactamente por lo que pasas.
            </h2>
            
            <div className="space-y-4 text-gray-300 text-lg">
              <p>
                Hace años, descubrí cómo el sistema crediticio puede cerrarle las puertas a personas trabajadoras por errores menores o situaciones fuera de su control. 
              </p>
              <p>
                Después de aprender las leyes de protección al consumidor (FCRA) y cómo disputar legalmente ante los burós de crédito, decidí ayudar a otros a limpiar su historial.
              </p>
              <p>
                Hoy, mi equipo y yo usamos estrategias comprobadas para <strong className="text-white">eliminar reportes negativos</strong> y ayudar a cientos de personas a recuperar su libertad financiera, comprar la casa de sus sueños y dejar de pagar intereses altísimos.
              </p>
            </div>
            
            <div className="mt-10">
              <a 
                href="#cta" 
                className="inline-flex items-center justify-center px-8 py-3 bg-gradient-to-r from-yellow-400 to-yellow-600 text-black font-bold rounded-full hover:scale-105 transition-transform"
              >
                Conoce Mi Método
              </a>
            </div>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}
