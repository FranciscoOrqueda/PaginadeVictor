import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Ticker from '../components/Ticker';
import Offer from '../components/Offer';
import Problem from '../components/Problem';
import Solution from '../components/Solution';
import Benefits from '../components/Benefits';
import PremiumCards from '../components/PremiumCards';
import About from '../components/About';
import SuccessCases from '../components/SuccessCases';
import CtaFinal from '../components/CtaFinal';
import Footer from '../components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen font-sans bg-black text-white selection:bg-yellow-500/30">
      <Navbar />
      <Hero />
      <Ticker />
      <Offer />
      <Problem />
      <Solution />
      <Benefits />
      <PremiumCards />
      <About />
      <SuccessCases />
      <CtaFinal />
      <Footer />
    </div>
  );
}
