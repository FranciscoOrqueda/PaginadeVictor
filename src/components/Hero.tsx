import { motion } from 'framer-motion';
import { PlayCircle, CheckCircle, TrendingUp } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-28 pb-12 overflow-hidden">
      {/* Background glowing effects */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-[100px] -z-10" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-emerald-600/10 rounded-full blur-[100px] -z-10" />
      
      <div className="container mx-auto px-6 md:px-12 flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
        
        {/* Left Content */}
        <motion.div 
          className="flex-1 text-center lg:text-left z-10"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-block px-4 py-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-400 text-sm font-semibold mb-6">
            100% Legal y Efectivo
          </div>
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
            Repara tu Crédito y Recupera tu <br/>
            <span className="text-gradient">Libertad Financiera</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-400 mb-10 max-w-xl mx-auto lg:mx-0">
            Eliminamos pagos atrasados, bancarrotas y cobros de tu historial crediticio. Mejora tu puntaje para calificar a esa casa, auto o préstamo que tanto mereces.
          </p>
          <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start">
            <a 
              href="#cta" 
              className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-emerald-400 to-emerald-600 text-black font-bold rounded-full hover:scale-105 transition-transform text-lg"
            >
              Comienza tu Reparación Hoy
            </a>
            <div className="flex -space-x-4 ml-0 sm:ml-4 mt-4 sm:mt-0">
              <img src="https://i.pravatar.cc/100?img=5" alt="Cliente" className="w-10 h-10 rounded-full border-2 border-black" />
              <img src="https://i.pravatar.cc/100?img=8" alt="Cliente" className="w-10 h-10 rounded-full border-2 border-black" />
              <img src="https://i.pravatar.cc/100?img=12" alt="Cliente" className="w-10 h-10 rounded-full border-2 border-black" />
              <div className="w-10 h-10 rounded-full border-2 border-black bg-gray-800 flex items-center justify-center text-xs font-bold text-emerald-400">
                +2k
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right VSL Video & Floating Elements */}
        <motion.div 
          className="flex-1 w-full max-w-2xl z-10 relative"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          {/* Floating Credit Card Mockup */}
          <motion.div
            className="hidden lg:block absolute -right-12 -top-12 z-0"
            animate={{ y: [0, -15, 0], rotateZ: [10, 15, 10] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          >
            <div className="w-56 h-36 rounded-xl bg-gradient-to-br from-gray-900 to-black border border-emerald-500/30 p-4 shadow-[0_0_40px_rgba(234,179,8,0.2)] flex flex-col justify-between">
              <div className="flex justify-between items-start">
                <div className="w-8 h-6 bg-gradient-to-r from-emerald-400 to-emerald-600 rounded-sm opacity-80"></div>
                <div className="text-[10px] font-bold text-emerald-500 border border-emerald-500/30 px-2 py-0.5 rounded-full">VS</div>
              </div>
              <div>
                <div className="font-mono text-gray-300 text-sm tracking-widest mb-1 shadow-sm">**** **** **** 4582</div>
                <div className="flex justify-between text-[10px] text-gray-500 font-mono">
                  <span>VICTOR S.</span>
                  <span>12/28</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Video Container */}
          <div className="relative rounded-3xl overflow-hidden glass-card p-2 md:p-3 aspect-video group cursor-pointer shadow-2xl shadow-emerald-500/20 z-10">
            {/* VSL Video Placeholder */}
            <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors z-10 flex items-center justify-center">
              <div className="w-20 h-20 bg-emerald-500 rounded-full flex items-center justify-center text-black shadow-[0_0_30px_rgba(234,179,8,0.5)] group-hover:scale-110 transition-transform">
                <PlayCircle className="w-10 h-10" />
              </div>
            </div>
            
            <img 
              src="https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80" 
              alt="Video Presentation" 
              className="w-full h-full object-cover rounded-2xl opacity-80"
            />
            
            <div className="absolute bottom-6 left-6 z-20">
              <div className="bg-black/60 backdrop-blur-md px-4 py-2 rounded-lg border border-white/10 text-sm font-medium">
                Descubre cómo funciona (2:45)
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
