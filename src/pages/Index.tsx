/* Página Inicial - Index
   Monta a estrutura completa do site combinando todos os componentes. */

import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import SimuladorSection from "@/components/SimuladorSection";
import CategoriasSection from "@/components/CategoriasSection";
import ParceirosSection from "@/components/ParceirosSection";
import Footer from "@/components/Footer";
import PlanoIdealFloating from "@/components/PlanoIdealFloating";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <CategoriasSection />
      <SimuladorSection />
      <ParceirosSection />
      <Footer />

      {/* Botão flutuante com formulário "Plano Ideal" — substitui o ícone do WhatsApp */}
      <PlanoIdealFloating />
    </div>
  );
};

export default Index;
