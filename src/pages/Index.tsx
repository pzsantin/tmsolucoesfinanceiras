/* Página Inicial - Index
   Monta a estrutura completa do site combinando todos os componentes:
   1. Navbar (barra de navegação fixa)
   2. HeroSection (seção principal com texto e imagem)
   3. SimuladorSection (espaço para o simulador de consórcio)
   4. ParceirosSection (logos dos parceiros)
   5. Footer (rodapé com contato e redes sociais) */

import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import SimuladorSection from "@/components/SimuladorSection";
import ParceirosSection from "@/components/ParceirosSection";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

const Index = () => {
  return (
    /* Container principal - fundo escuro da marca */
    <div className="min-h-screen bg-background">
      {/* Barra de navegação fixa no topo */}
      <Navbar />

      {/* Seção hero - apresentação principal da empresa */}
      <HeroSection />

      {/* Seção do simulador de consórcio (placeholder) */}
      <SimuladorSection />

      {/* Seção dos parceiros */}
      <ParceirosSection />

      {/* Rodapé com contato e redes sociais */}
      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default Index;
