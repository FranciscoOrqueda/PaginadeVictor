import { useState } from 'react';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed top-6 left-0 right-0 z-50 flex justify-center px-4">
      <nav className="glass-card rounded-full py-3 px-6 md:px-8 w-full max-w-4xl shadow-lg shadow-emerald-500/5 relative">
        <div className="flex justify-between items-center w-full">
          
          {/* Logo y Nombre (Siempre visibles en móvil y PC) */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center font-bold text-black text-xs">
              VS
            </div>
            <span className="font-bold text-lg tracking-tight">VS SOLUTION</span>
          </div>
          
          {/* Enlaces (Solo PC) */}
          <div className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-300">
            <a href="#oferta" className="hover:text-emerald-400 transition-colors">Oferta</a>
            <a href="#beneficios" className="hover:text-emerald-400 transition-colors">Beneficios</a>
            <a href="#casos-exito" className="hover:text-emerald-400 transition-colors">Casos de Éxito</a>
          </div>

          {/* Botón Consultoría (Oculto en móvil, visible en PC) */}
          <a 
            href="#cta" 
            className="hidden md:inline-flex px-5 py-2 text-sm font-semibold rounded-full bg-gradient-to-r from-emerald-400 to-emerald-600 text-black hover:scale-105 transition-transform"
          >
            Consultoría Gratis
          </a>

          {/* Botón de Menú Hamburguesa (Tres líneas - Solo móvil) */}
          <button 
            className="md:hidden text-gray-300 hover:text-white transition-colors"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Abrir menú"
          >
            {isOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>

        {/* Menú Desplegable (Mobile) */}
        {isOpen && (
          <div className="absolute top-full left-0 right-0 mt-4 p-5 glass-card rounded-2xl flex flex-col gap-4 text-center border border-white/10 shadow-2xl md:hidden animate-in fade-in slide-in-from-top-4 duration-200">
            <a href="#oferta" onClick={() => setIsOpen(false)} className="text-gray-300 hover:text-emerald-400 font-medium py-2 border-b border-white/5">
              Oferta
            </a>
            <a href="#beneficios" onClick={() => setIsOpen(false)} className="text-gray-300 hover:text-emerald-400 font-medium py-2 border-b border-white/5">
              Beneficios
            </a>
            <a href="#casos-exito" onClick={() => setIsOpen(false)} className="text-gray-300 hover:text-emerald-400 font-medium py-2 border-b border-white/5">
              Casos de Éxito
            </a>
            <a href="#cta" onClick={() => setIsOpen(false)} className="mt-2 px-5 py-3 text-sm font-bold rounded-xl bg-gradient-to-r from-emerald-400 to-emerald-600 text-black w-full">
              Consultoría Gratis
            </a>
          </div>
        )}
      </nav>
    </div>
  );
}
