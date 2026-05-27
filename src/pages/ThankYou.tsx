import { motion } from 'framer-motion';
import { AlertCircle, MessageCircle } from 'lucide-react';

export default function ThankYou() {
  // Configurado para Argentina (código 549 seguido de tu número). Si es de otro país, cambia el 549 por tu código.
  const whatsappUrl = "https://api.whatsapp.com/send?phone=5493816338522&text=Hola%20Victor,%20quiero%20confirmar%20mi%20cita!!";

  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center p-4 relative overflow-hidden">
      {/* Background glowing effects */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-[100px] -z-10" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-red-600/10 rounded-full blur-[100px] -z-10" />

      <motion.div 
        className="glass-card p-10 md:p-12 rounded-3xl max-w-xl w-full flex flex-col items-center relative z-10 border-emerald-500/30"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
      >
        <div className="w-20 h-20 bg-emerald-500/20 rounded-full flex items-center justify-center mb-6">
          <AlertCircle className="w-10 h-10 text-emerald-400" />
        </div>
        
        <h1 className="text-3xl md:text-4xl font-bold mb-4">
          ¡Atención! Tu cita <span className="text-emerald-400">NO está confirmada</span> al 100%
        </h1>
        
        <p className="text-gray-300 mb-8 text-lg">
          Para garantizar la calidad de nuestras sesiones, requerimos una confirmación manual directa. 
          Haz clic en el botón de abajo para enviarnos un mensaje por WhatsApp y asegurar tu lugar en mi agenda.
        </p>

        <a 
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3 bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold text-lg px-8 py-4 rounded-full hover:scale-105 transition-all shadow-[0_0_30px_rgba(37,211,102,0.3)] hover:shadow-[0_0_40px_rgba(37,211,102,0.5)]"
        >
          <MessageCircle className="w-6 h-6" />
          Quiero confirmar mi cita
        </a>
        
        <p className="mt-8 text-sm text-gray-500 bg-white/5 p-4 rounded-xl">
          ⚠️ Si no confirmas tu asistencia por WhatsApp, tu turno podría ser liberado y asignado a otra persona.
        </p>
      </motion.div>
    </div>
  );
}
