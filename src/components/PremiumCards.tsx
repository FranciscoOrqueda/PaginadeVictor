import { motion, useMotionValue, useSpring, useAnimationFrame } from 'framer-motion';
import React, { useState } from 'react';

export default function PremiumCards() {
  const [isDragging, setIsDragging] = useState(false);

  // Valores de rotación infinita en 3D
  const rotationX = useMotionValue(10); 
  const rotationY = useMotionValue(-15); 

  // Física de inercia para un movimiento suave
  const springX = useSpring(rotationX, { damping: 30, stiffness: 100 });
  const springY = useSpring(rotationY, { damping: 30, stiffness: 100 });

  // Auto-giro lento constante cuando no se está arrastrando
  useAnimationFrame((time, delta) => {
    if (!isDragging) {
      // 0.015 ajusta la velocidad para que sea lenta y elegante
      rotationY.set(rotationY.get() + delta * 0.015);
    }
  });

  // Manejador nativo de puntero (funciona en mouse y pantallas táctiles)
  const handlePointerDown = () => setIsDragging(true);
  const handlePointerUp = () => setIsDragging(false);
  const handlePointerLeave = () => setIsDragging(false);

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDragging) return;
    // Solo gira si está presionado (isDragging == true)
    rotationY.set(rotationY.get() + e.movementX * 0.5);
    rotationX.set(rotationX.get() - e.movementY * 0.5);
  };

  return (
    <section className="py-32 relative overflow-hidden bg-black flex flex-col items-center justify-center">
      {/* Resplandor radial de fondo */}
      <div className="absolute inset-0 bg-emerald-500/5 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-emerald-900/20 via-black to-black pointer-events-none" />
      
      <div className="text-center z-10 mb-20 px-6 pointer-events-none">
        <h2 className="text-4xl md:text-5xl font-bold mb-4">
          Accede a las <span className="text-gradient">Mejores Tarjetas</span>
        </h2>
        <p className="text-gray-400 max-w-xl mx-auto">
          Mantén presionado (o haz clic) sobre las tarjetas y muévelas para girarlas en 360°.
        </p>
      </div>

      {/* Contenedor de la cámara 3D con touch-action: none para que funcione el arrastre en móviles */}
      <div 
        className="relative w-full max-w-2xl h-[400px] flex items-center justify-center z-10 select-none" 
        style={{ perspective: '1200px', touchAction: 'none' }}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerLeave={handlePointerLeave}
        onPointerMove={handlePointerMove}
      >
        <motion.div 
          className="relative w-full h-full flex items-center justify-center cursor-grab active:cursor-grabbing pointer-events-none"
          style={{ rotateX: springX, rotateY: springY, transformStyle: "preserve-3d" }}
        >
          
          {/* Platinum Card */}
          <div
            className="absolute w-72 h-44 rounded-2xl bg-gradient-to-br from-gray-300 via-gray-100 to-gray-400 p-5 shadow-[0_20px_50px_rgba(0,0,0,0.5)] flex flex-col justify-between border border-white/60 pointer-events-none"
            style={{ transform: "translateZ(-80px) translateX(-70px) rotateY(-10deg)" }}
          >
            <div className="flex justify-between items-start">
               <div className="text-gray-500 font-bold text-[10px] tracking-widest">PLATINUM</div>
               <div className="w-10 h-8 bg-gray-300/80 rounded-md border border-gray-400/50 shadow-inner"></div>
            </div>
            <div className="flex-grow flex items-center justify-center opacity-30">
               <span className="font-serif font-bold text-gray-800 text-sm tracking-[0.2em] text-center leading-tight">AMERICAN<br/>EXPRESS</span>
            </div>
            <div>
              <div className="font-mono text-gray-700 tracking-widest text-sm mb-1 drop-shadow-sm">3759  876543  21001</div>
              <div className="text-[10px] text-gray-600 font-bold uppercase tracking-wider">Victor S.</div>
            </div>
          </div>

          {/* Gold Card */}
          <div
            className="absolute w-72 h-44 rounded-2xl bg-gradient-to-br from-emerald-600 via-emerald-400 to-emerald-600 p-5 shadow-[0_20px_50px_rgba(0,0,0,0.5)] flex flex-col justify-between border border-emerald-300/60 pointer-events-none"
            style={{ transform: "translateZ(-20px) translateX(70px) rotateY(15deg)" }}
          >
            <div className="flex justify-between items-start">
               <div className="text-emerald-900 font-bold text-[10px] tracking-widest">GOLD</div>
               <div className="w-10 h-8 bg-emerald-300/80 rounded-md border border-emerald-500/50 shadow-inner"></div>
            </div>
            <div className="flex-grow flex items-center justify-center opacity-30">
               <span className="font-serif font-bold text-emerald-900 text-sm tracking-[0.2em] text-center leading-tight">AMERICAN<br/>EXPRESS</span>
            </div>
            <div>
              <div className="font-mono text-emerald-900 tracking-widest text-sm mb-1 drop-shadow-sm">3759  876543  21002</div>
              <div className="text-[10px] text-emerald-900 font-bold uppercase tracking-wider">Victor S.</div>
            </div>
          </div>

          {/* Centurion/Black Card */}
          <div
            className="absolute w-80 h-48 rounded-2xl bg-gradient-to-br from-gray-900 via-black to-zinc-900 p-5 shadow-[0_40px_80px_rgba(234,179,8,0.2)] flex flex-col justify-between border border-gray-700/50 pointer-events-none"
            style={{ transform: "translateZ(60px) translateY(-10px)" }}
          >
            <div className="flex justify-between items-start">
               <div className="text-gray-400 font-bold text-[10px] tracking-widest">CENTURION</div>
               <div className="w-12 h-9 bg-gray-700/80 rounded-md border border-gray-600/50 shadow-inner"></div>
            </div>
            <div className="flex-grow flex items-center justify-center opacity-40">
               <span className="font-serif font-bold text-gray-300 text-base tracking-[0.2em] text-center leading-tight">AMERICAN<br/>EXPRESS</span>
            </div>
            <div>
              <div className="font-mono text-gray-300 tracking-widest text-base mb-1 drop-shadow-sm">3759  876543  21003</div>
              <div className="text-[11px] text-gray-400 font-bold uppercase tracking-wider">Victor S.</div>
            </div>
          </div>

        </motion.div>
      </div>
    </section>
  );
}
