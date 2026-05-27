export default function Ticker() {
  const cards = [
    "American Express", 
    "Chase Sapphire", 
    "Capital One", 
    "Discover", 
    "Citi Bank", 
    "Wells Fargo", 
    "Bank of America", 
    "Equifax", 
    "Experian", 
    "TransUnion",
    "FICO Score"
  ];
  
  // Duplicamos para crear el efecto infinito sin saltos
  const tickerItems = [...cards, ...cards];

  return (
    <div className="w-full bg-emerald-500/5 border-y border-emerald-500/20 py-5 overflow-hidden relative">
      {/* Sombras en los bordes para un difuminado elegante */}
      <div className="absolute inset-0 bg-gradient-to-r from-black via-transparent to-black z-10 w-full pointer-events-none" />
      
      <div className="flex w-max animate-ticker">
        {tickerItems.map((item, idx) => (
          <div 
            key={idx} 
            className="px-10 text-emerald-500/40 font-bold text-lg md:text-xl uppercase tracking-widest whitespace-nowrap flex items-center gap-10"
          >
            {item}
            <span className="text-emerald-500/20">•</span>
          </div>
        ))}
      </div>
    </div>
  );
}
