import logoHS from "@/assets/logo-hs-consorcios.svg";
import useScrollReveal from "@/hooks/useScrollReveal";

const ParceirosSection = () => {
  const { ref, isVisible } = useScrollReveal({ threshold: 0.2 });

  return (
    <section className="py-20" ref={ref}>
      <div className="container mx-auto px-4">
        <div
          className={`text-center mb-12 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <h2 className="text-3xl md:text-4xl font-bold font-display mb-4">
            Nossos <span className="text-gradient-gold">Parceiros</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Trabalhamos com as melhores administradoras do mercado
          </p>
        </div>

        <div
          className={`flex items-center justify-center transition-all duration-700 delay-300 ${
            isVisible ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-8 scale-95"
          }`}
        >
          <div className="bg-card/50 border border-border rounded-lg px-12 py-8 flex items-center justify-center hover:border-primary/50 transition-colors">
            <img
              src={logoHS}
              alt="HS Consórcios"
              className="h-12 md:h-16 w-auto"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ParceirosSection;
