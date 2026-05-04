/* Navbar - Barra de navegação fixa no topo
   Contém a logo da T&M e links para Consórcios e Contemplados */

import { useState } from "react";
import { Menu, X } from "lucide-react";
import logo from "@/assets/logoRedonda.svg";

const Navbar = () => {
  /* Estado para controlar o menu mobile (aberto/fechado) */
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    /* Navbar fixa no topo com fundo escuro da marca e borda dourada sutil */
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-md border-b border-border">
      <div className="container mx-auto flex items-center justify-between py-3 px-4">

        {/* Logo + Nome da empresa */}
        <a href="/" className="flex items-center gap-3">
          <img src={logo} alt="Logo T&M Soluções Financeiras" className="h-12 w-12 rounded-full" />
          <span className="text-lg font-semibold font-display text-foreground hidden sm:block">
            T&M <span className="text-primary">Soluções</span>
          </span>
        </a>

        {/* Links de navegação - visíveis em desktop */}
        <div className="hidden md:flex items-center gap-8">
          <a
            href="/consorcios"
            className="text-muted-foreground hover:text-primary transition-colors font-medium"
          >
            Consórcios
          </a>
          <a
            href="/contemplados"
            className="text-muted-foreground hover:text-primary transition-colors font-medium"
          >
            Contemplados
          </a>
          {/* Botão de contato com destaque dourado */}
          <button
            onClick={() => {
              const element = document.getElementById('contato');
              if (element) {
                element.scrollIntoView({ behavior: 'smooth' });
                const title = document.querySelector('.contato-title');
                if (title) {
                  title.classList.add('blink');
                  setTimeout(() => {
                    title.classList.remove('blink');
                  }, 2500); // Duração da animação de 2.5s
                }
              }
            }}
            className="bg-primary text-primary-foreground px-5 py-2 rounded-md font-semibold hover:bg-gold-light transition-colors"
          >
            Fale Conosco
          </button>
        </div>

        {/* Botão do menu hambúrguer - visível apenas em mobile */}
        <button
          className="md:hidden text-foreground"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Abrir menu"
        >
          {menuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Menu mobile - aparece quando menuOpen é true */}
      {menuOpen && (
        <div className="md:hidden bg-background border-t border-border px-4 pb-4 animate-fade-in">
          <a href="/consorcios" className="block py-3 text-muted-foreground hover:text-primary transition-colors">
            Consórcios
          </a>
          <a href="/contemplados" className="block py-3 text-muted-foreground hover:text-primary transition-colors">
            Contemplados
          </a>
          <a href="#contato" className="block py-3 text-primary font-semibold" onClick={() => setMenuOpen(false)}>
            Fale Conosco
          </a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
