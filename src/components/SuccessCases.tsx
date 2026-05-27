import { useCallback, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { PlayCircle, ChevronLeft, ChevronRight } from 'lucide-react';
import useEmblaCarousel from 'embla-carousel-react';

export default function SuccessCases() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: 'center' });
  const [activeIndex, setActiveIndex] = useState(0);

  const cases = [
    {
      name: 'María Fernández',
      business: 'Aprobación de Hipoteca',
      result: '+120 puntos en 4 meses',
      videoPlaceholder: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    },
    {
      name: 'David Ortiz',
      business: 'Préstamo para Negocio',
      result: '+95 puntos y 0 deudas',
      videoPlaceholder: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    },
    {
      name: 'Laura Gómez',
      business: 'Aprobación de Auto Nuevo',
      result: '+140 puntos en 6 meses',
      videoPlaceholder: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    },
    {
      name: 'Roberto Sánchez',
      business: 'Libre de Colecciones',
      result: '3 Colecciones Eliminadas',
      videoPlaceholder: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    },
    {
      name: 'Ana Martínez',
      business: 'Tarjeta Premium',
      result: '+80 puntos en 3 meses',
      videoPlaceholder: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    }
  ];

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setActiveIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi, setActiveIndex]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on('select', onSelect);
    emblaApi.on('reInit', onSelect);
  }, [emblaApi, onSelect]);

  return (
    <section id="casos-exito" className="py-24 relative overflow-hidden">
      {/* Elementos decorativos de fondo */}
      <div className="absolute top-1/2 left-0 w-72 h-72 bg-emerald-500/5 rounded-full blur-[80px] -z-10" />
      
      <div className="container mx-auto px-4 md:px-12">
        <div className="text-center mb-12">
          <motion.h2 
            className="text-3xl md:text-5xl font-bold mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
          >
            Vidas <span className="text-gradient">Transformadas</span>
          </motion.h2>
          <motion.p 
            className="text-gray-400 max-w-2xl mx-auto px-4"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            Desliza para ver a las personas que ya repararon su historial y recuperaron su control financiero gracias a VS SOLUTION.
          </motion.p>
        </div>

        {/* Carrusel */}
        <div className="relative max-w-2xl mx-auto">
          {/* Botones de navegación (Desktop) */}
          <button 
            onClick={scrollPrev}
            className="hidden md:flex absolute -left-16 top-1/2 -translate-y-1/2 w-12 h-12 bg-black border border-emerald-500/30 rounded-full items-center justify-center text-emerald-500 hover:bg-emerald-500 hover:text-black transition-colors z-20"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          
          <button 
            onClick={scrollNext}
            className="hidden md:flex absolute -right-16 top-1/2 -translate-y-1/2 w-12 h-12 bg-black border border-emerald-500/30 rounded-full items-center justify-center text-emerald-500 hover:bg-emerald-500 hover:text-black transition-colors z-20"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Embla Viewport */}
          <div className="overflow-hidden -mx-4 md:mx-0 px-4 md:px-0" ref={emblaRef}>
            <div className="flex touch-pan-y -ml-4">
              {cases.map((c, idx) => (
                <div
                  key={idx}
                  className="flex-[0_0_100%] min-w-0 pl-4"
                >
                  <div className="glass-card-emerald p-4 md:p-8 rounded-3xl relative flex flex-col group h-full">
                    {/* Contenedor del Video - Mucho más alto en móvil */}
                    <div className="relative aspect-[3/4] sm:aspect-square md:aspect-video rounded-2xl overflow-hidden mb-6 cursor-pointer border border-white/10 group-hover:border-emerald-500/50 transition-all duration-500">
                      <div className="absolute inset-0 bg-black/40 group-hover:bg-black/10 transition-colors duration-500 z-10 flex items-center justify-center">
                        <div className="w-14 h-14 md:w-16 md:h-16 bg-emerald-500 rounded-full flex items-center justify-center text-black shadow-[0_0_30px_rgba(234,179,8,0.5)] transform group-hover:scale-110 transition-transform duration-300">
                          <PlayCircle className="w-8 h-8 md:ml-1" />
                        </div>
                      </div>
                      <img 
                        src={c.videoPlaceholder} 
                        alt={c.name} 
                        className="w-full h-full object-cover opacity-90 transform group-hover:scale-105 transition-transform duration-700"
                      />
                    </div>
                    
                    {/* Información */}
                    <div className="px-1 md:px-2 flex-grow flex flex-col justify-between">
                      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-3 mb-2">
                        <div>
                          <h3 className="font-bold text-xl md:text-2xl">{c.name}</h3>
                          <p className="text-sm text-gray-400">{c.business}</p>
                        </div>
                        <div className="inline-block px-4 py-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-400 text-xs md:text-sm font-bold text-center w-full sm:w-auto">
                          {c.result}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Indicadores en Móvil */}
          <div className="flex justify-center gap-2 mt-6 md:hidden">
            {cases.map((_, idx) => (
              <div 
                key={idx} 
                className={`h-2 rounded-full transition-all duration-300 ${
                  activeIndex === idx ? 'w-6 bg-emerald-400' : 'w-2 bg-emerald-500/20'
                }`} 
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
