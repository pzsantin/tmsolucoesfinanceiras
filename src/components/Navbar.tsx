/* Navbar - Barra de navegação fixa no topo
   Contém a logo da T&M e links para Consórcios e Contemplados */

import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { NavLink } from "@/components/NavLink";
import logo from "@/assets/logoRedonda.svg";

const Navbar = () => {
  /* Estado para controlar o menu mobile (aberto/fechado) */
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    /* Navbar fixa no topo com fundo escuro da marca e borda dourada sutil */
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-md border-b border-border">
      <div className="container mx-auto flex items-center justify-between py-3 px-4">

        {/* Logo + Nome da empresa */}
        <Link to="/" className="flex items-center gap-3">
          <img src={logo} alt="Logo T&M Soluções Financeiras" className="h-12 w-12 rounded-full" />
          <span className="text-lg font-semibold font-display text-foreground hidden sm:block">
            T&M <span className="text-primary">Soluções</span>
          </span>
        </Link>

        {/* Links de navegação - visíveis em desktop */}
        <div className="hidden md:flex items-center gap-8">
          <NavLink
            to="/consorcios"
            className="text-muted-foreground hover:text-primary transition-colors font-medium"
            activeClassName="text-primary"
          >
            Consórcios
          </NavLink>
          <NavLink
            to="/contemplados"
            className="text-muted-foreground hover:text-primary transition-colors font-medium"
            activeClassName="text-primary"
          >
            Contemplados
          </NavLink>
          {/* Botão de contato com destaque dourado */}
          <a
            href="/#contato"
            className="bg-primary text-primary-foreground px-5 py-2 rounded-md font-semibold hover:bg-gold-light transition-colors"
          >
            Fale Conosco
          </a>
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
          <NavLink
            to="/consorcios"
            className="block py-3 text-muted-foreground hover:text-primary transition-colors"
            activeClassName="text-primary"
            onClick={() => setMenuOpen(false)}
          >
            Consórcios
          </NavLink>
          <NavLink
            to="/contemplados"
            className="block py-3 text-muted-foreground hover:text-primary transition-colors"
            activeClassName="text-primary"
            onClick={() => setMenuOpen(false)}
          >
            Contemplados
          </NavLink>
          <a href="/#contato" className="block py-3 text-primary font-semibold" onClick={() => setMenuOpen(false)}>
            Fale Conosco
          </a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
