/* CategoriasSection - Duas categorias principais de consórcio
   Cards editoriais grandes, estilo inspirado em meanpug.com,
   com efeito de grayscale → cor no hover e parallax sutil */

import { ArrowUpRight } from "lucide-react";
import imgImoveis from "@/assets/cat-imoveis.jpg";
import imgVeiculos from "@/assets/cat-veiculos.jpg";
import useScrollReveal from "@/hooks/useScrollReveal";

const categorias = [
  {
    id: "imoveis",
    titulo: "Imóveis",
    subtitulo: "Casa, apartamento ou terreno",
    descricao: "Conquiste o lar dos seus sonhos com prazos estendidos e condições sob medida.",
    imagem: imgImoveis,
    href: "/consorcios#imoveis",
    numero: "01",
  },
  {
    id: "veiculos",
    titulo: "Veículos",
    subtitulo: "Carro, moto ou caminhão",
    descricao: "Carros, motos e caminhões com taxas competitivas e processo descomplicado.",
    imagem: imgVeiculos,
    href: "/consorcios#veiculos",
    numero: "02",
  },
];

export default function CategoriasSection() {
  const { ref, isVisible } = useScrollReveal({ threshold: 0.1 });

  return (
    <section className="py-20 md:py-28 bg-background" ref={ref}>
      <div className="container mx-auto px-4">
        {/* Cabeçalho editorial */}
        <div
          className={`flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12 md:mb-16 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          <div>
            <span className="block text-xs uppercase tracking-[0.2em] text-primary font-medium mb-4">
              — Categorias
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display font-bold leading-[1.05] max-w-2xl">
              Escolha o caminho do{" "}
              <span className="italic text-gradient-gold">seu próximo passo</span>.
            </h2>
          </div>
          <p className="text-muted-foreground text-base md:text-lg max-w-sm">
            Dois universos, uma assessoria. Selecione abaixo a modalidade ideal e descubra os planos disponíveis.
          </p>
        </div>

        {/* Grid de cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6 max-w-5xl mx-auto">
          {categorias.map((cat, i) => (
            <a
              key={cat.id}
              href={cat.href}
              className={`group relative block overflow-hidden rounded-2xl bg-card aspect-[4/5] md:aspect-[4/5] lg:aspect-[5/6] transition-all duration-700 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
              style={{ transitionDelay: `${200 + i * 150}ms` }}
              aria-label={`Ver consórcio de ${cat.titulo}`}
            >
              {/* Imagem com zoom + dessaturação no idle */}
              <div className="absolute inset-0 overflow-hidden">
                <img
                  src={cat.imagem}
                  alt={`Consórcio de ${cat.titulo}`}
                  loading="lazy"
                  width={1024}
                  height={1024}
                  className="w-full h-full object-cover transition-all duration-1000 ease-out grayscale-[60%] group-hover:grayscale-0 scale-105 group-hover:scale-110"
                />
                {/* Overlay gradiente legibilidade */}
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-background/10" />
                <div className="absolute inset-0 bg-gradient-to-br from-transparent to-background/30 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>

              {/* Numero editorial no topo */}
              <div className="relative z-10 p-6 md:p-8 flex items-start justify-between">
                <span className="text-xs tracking-[0.3em] text-foreground/70 font-medium">
                  {cat.numero} / 02
                </span>
                <span className="w-11 h-11 rounded-full border border-foreground/20 flex items-center justify-center text-foreground transition-all duration-500 group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-primary group-hover:rotate-45">
                  <ArrowUpRight size={18} strokeWidth={1.5} />
                </span>
              </div>

              {/* Conteúdo na base */}
              <div className="absolute bottom-0 left-0 right-0 z-10 p-6 md:p-8">
                <span className="block text-xs uppercase tracking-[0.2em] text-primary mb-3">
                  {cat.subtitulo}
                </span>
                <h3 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-foreground mb-3 leading-none">
                  {cat.titulo}
                </h3>
                <p className="text-muted-foreground text-sm md:text-base max-w-md opacity-0 group-hover:opacity-100 max-h-0 group-hover:max-h-32 transition-all duration-500 overflow-hidden">
                  {cat.descricao}
                </p>
                {/* Linha animada */}
                <div className="mt-5 h-[1px] w-12 bg-primary transition-all duration-500 group-hover:w-32" />
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
