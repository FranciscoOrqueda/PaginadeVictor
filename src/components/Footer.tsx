export default function Footer() {
  return (
    <footer className="border-t border-white/5 py-12 bg-black">
      <div className="container mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-center">
        <div className="flex items-center gap-2 mb-6 md:mb-0">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center font-bold text-black text-xs">
            VS
          </div>
          <span className="font-bold tracking-tight text-gray-300">VS SOLUTION</span>
        </div>
        
        <div className="flex gap-6 text-sm text-gray-500 mb-6 md:mb-0">
          <a href="#" className="hover:text-emerald-400 transition-colors">Términos y Condiciones</a>
          <a href="#" className="hover:text-emerald-400 transition-colors">Política de Privacidad</a>
        </div>
        
        <div className="text-sm text-gray-600">
          © {new Date().getFullYear()} VS SOLUTION. Todos los derechos reservados.
        </div>
      </div>
    </footer>
  );
}
