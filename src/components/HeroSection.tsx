import { Link } from "react-router-dom";
import heroImage from "@/assets/hero-image.jpg";
import useScrollReveal from "@/hooks/useScrollReveal";

const HeroSection = () => {
  const { ref, isVisible } = useScrollReveal({ threshold: 0.1 });

  return (
    <section className="min-h-screen flex items-center pt-20 pb-16" ref={ref}>
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div
            className={`order-2 lg:order-1 transition-all duration-700 delay-200 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-12"
            }`}
          >
            <div className="relative rounded-xl overflow-hidden gold-glow">
              <img
                src={heroImage}
                alt="Consórcio de imóveis e veículos - T&M Soluções Financeiras"
                className="w-full h-auto rounded-xl"
                width={896}
                height={640}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent rounded-xl" />
            </div>
          </div>

          <div
            className={`order-1 lg:order-2 transition-all duration-700 delay-400 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-12"
            }`}
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-display leading-tight mb-6">
              T&M{" "}
              <span className="text-gradient-gold">Soluções Financeiras</span>
            </h1>

            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-8 font-body">
              Encontre as soluções ideais em consórcios de imóveis e veículos.
              Conte com uma assessoria especializada e as melhores condições
              para o seu investimento.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#simulador"
                className="btn-slide-fill btn-slide-fill--gold px-8 py-3 rounded-md font-semibold text-center text-lg inline-block"
              >
                <span>Simular Consórcio</span>
              </a>
              <Link
                to="/consorcios"
                className="btn-slide-fill btn-slide-fill--outline px-8 py-3 rounded-md font-semibold text-center text-lg inline-block"
              >
                <span>Nossos Planos</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
