import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Home, Percent, CreditCard, ShieldCheck, ArrowRight } from 'lucide-react';

export default function Benefits() {
  const [activeTab, setActiveTab] = useState(0);

  const benefits = [
    {
      id: '01',
      icon: <Home className="w-16 h-16 md:w-24 md:h-24 text-emerald-400" />,
      title: 'Compra tu Casa',
      desc: 'Califica para la hipoteca de tus sueños sin que te pidan un enganche imposible. Mejora tus opciones y asegura el hogar que tu familia merece con total seguridad financiera.'
    },
    {
      id: '02',
      icon: <Percent className="w-16 h-16 md:w-24 md:h-24 text-emerald-400" />,
      title: 'Menos Intereses',
      desc: 'Ahorra miles de dólares al año al acceder a las tasas más bajas del mercado para préstamos y financiamientos. Deja de regalarle tu dinero a los bancos.'
    },
    {
      id: '03',
      icon: <CreditCard className="w-16 h-16 md:w-24 md:h-24 text-emerald-400" />,
      title: 'Mejores Tarjetas',
      desc: 'Accede a tarjetas de crédito premium con las mejores recompensas, alto cashback, beneficios de viajes y límites altos que antes te negaban automáticamente.'
    },
    {
      id: '04',
      icon: <ShieldCheck className="w-16 h-16 md:w-24 md:h-24 text-emerald-400" />,
      title: 'Paz Mental',
      desc: 'Despídete del estrés constante, la ansiedad financiera y las llamadas de acoso de agencias de cobranza. Recupera el control total de tus finanzas.'
    }
  ];

  return (
    <section id="beneficios" className="py-24 relative overflow-hidden bg-[#020617]">
      {/* Background glowing orbs */}
      <div className="absolute top-1/2 left-0 w-[600px] h-[600px] bg-emerald-600/10 rounded-full blur-[150px] -translate-y-1/2 -translate-x-1/2 pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-emerald-800/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        
        {/* Header Section */}
        <div className="flex flex-col items-center text-center mb-16 md:mb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="inline-block px-4 py-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-400 text-sm font-semibold mb-6 uppercase tracking-widest">
              El Poder del Crédito
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              Lo que logras con un <br className="hidden sm:block" />
              <span className="text-gradient">Excelente Historial</span>
            </h2>
          </motion.div>
        </div>

        {/* Interactive Layout */}
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20 max-w-6xl mx-auto items-center">
          
          {/* Left Column: Selectors */}
          <div className="w-full lg:w-5/12 flex flex-col gap-4">
            {benefits.map((benefit, idx) => {
              const isActive = activeTab === idx;
              return (
                <button
                  key={benefit.id}
                  onClick={() => setActiveTab(idx)}
                  className={`relative flex items-center gap-6 p-6 rounded-3xl text-left transition-all duration-300 w-full group overflow-hidden ${
                    isActive 
                      ? 'bg-emerald-500/10 border border-emerald-500/50 shadow-[0_0_20px_rgba(16,185,129,0.1)]' 
                      : 'bg-white/5 border border-white/5 hover:bg-white/10'
                  }`}
                >
                  <div className={`text-2xl font-bold transition-colors ${isActive ? 'text-emerald-400' : 'text-gray-600'}`}>
                    {benefit.id}
                  </div>
                  <div className={`text-xl md:text-2xl font-bold transition-colors flex-1 ${isActive ? 'text-white' : 'text-gray-400'}`}>
                    {benefit.title}
                  </div>
                  <ArrowRight className={`w-6 h-6 transition-all duration-300 ${isActive ? 'text-emerald-400 translate-x-0 opacity-100' : 'text-gray-600 -translate-x-4 opacity-0 group-hover:translate-x-0 group-hover:opacity-50'}`} />
                  
                  {/* Active Indicator Line */}
                  {isActive && (
                    <motion.div 
                      layoutId="activeTabIndicator"
                      className="absolute left-0 top-0 bottom-0 w-1 bg-emerald-400 rounded-l-3xl" 
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Right Column: Dynamic Content Panel */}
          <div className="w-full lg:w-7/12">
            <div className="relative w-full aspect-square md:aspect-video lg:aspect-square max-h-[500px] glass-card p-8 md:p-12 rounded-[2rem] md:rounded-[3rem] overflow-hidden border border-emerald-500/20 shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
              
              {/* Background Glow inside panel */}
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/10 via-transparent to-black pointer-events-none" />

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, y: 20, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -20, scale: 0.95 }}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                  className="relative z-10 flex flex-col h-full justify-center items-center text-center"
                >
                  <div className="mb-8 p-6 rounded-3xl bg-[#0f172a] border border-emerald-500/30 shadow-[0_0_40px_rgba(16,185,129,0.2)]">
                    {benefits[activeTab].icon}
                  </div>
                  
                  <h3 className="text-3xl md:text-4xl font-bold text-white mb-6">
                    {benefits[activeTab].title}
                  </h3>
                  
                  <p className="text-gray-300 text-lg md:text-xl leading-relaxed max-w-md">
                    {benefits[activeTab].desc}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
}
