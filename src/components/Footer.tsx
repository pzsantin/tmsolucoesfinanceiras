import { Instagram, Facebook, Phone, Mail, MapPin, MessageCircle } from "lucide-react";
import { Link } from "react-router-dom";
import { NavLink } from "@/components/NavLink";
import logo from "@/assets/logoRedonda.svg";
import useScrollReveal from "@/hooks/useScrollReveal";

const Footer = () => {
  const { ref, isVisible } = useScrollReveal({ threshold: 0.1 });

  return (
    <footer id="contato" className="bg-muted border-t border-border" ref={ref}>
      <div className="bg-secondary py-12">
        <div
          className={`container mx-auto px-4 text-center transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <p className="text-lg md:text-2xl font-display text-foreground mb-6 px-2">
            Nos acompanhe em nossas redes sociais para ficar por dentro das novidades
          </p>

          <div className="flex items-center justify-center gap-6">
            <a href="https://www.instagram.com/tmsolucoes.financeiras/" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center hover:bg-primary/40 transition-colors" aria-label="Instagram">
              <Instagram className="text-primary" size={22} />
            </a>
            <a href="https://www.facebook.com/tmsolucoesfinanceirass/" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center hover:bg-primary/40 transition-colors" aria-label="Facebook">
              <Facebook className="text-primary" size={22} />
            </a>
            <a href="https://wa.me/5551999497222" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center hover:bg-primary/40 transition-colors" aria-label="WhatsApp">
              <MessageCircle className="text-primary" size={22} />
            </a>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div
          className={`grid grid-cols-1 md:grid-cols-3 gap-10 transition-all duration-700 delay-200 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img src={logo} alt="Logo T&M" className="h-10 w-10 rounded-full" />
              <span className="text-lg font-display font-bold text-foreground">
                T&M Soluções Financeiras
              </span>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Assessoria especializada em consórcios de imóveis e veículos.
              Realizando sonhos com as melhores condições do mercado.
            </p>
          </div>

          <div>
            <h3 className="text-foreground font-semibold font-display text-lg mb-4">Links Rápidos</h3>
            <ul className="space-y-2">
              <li>
                <NavLink
                  to="/consorcios"
                  className="text-muted-foreground hover:text-primary transition-colors text-sm"
                  activeClassName="text-primary"
                >
                  Consórcios
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/contemplados"
                  className="text-muted-foreground hover:text-primary transition-colors text-sm"
                  activeClassName="text-primary"
                >
                  Contemplados
                </NavLink>
              </li>
              <li>
                <Link to="/#simulador" className="text-muted-foreground hover:text-primary transition-colors text-sm">
                  Simulador
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-foreground font-semibold font-display text-lg mb-4">Contato</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-muted-foreground text-sm">
                <Phone size={16} className="text-primary flex-shrink-0 mt-0.5" />
                <a href="tel:+5551999497222" className="hover:text-primary transition-colors">(51) 99949-7222</a>
              </li>
              <li className="flex items-start gap-3 text-muted-foreground text-sm">
                <Mail size={16} className="text-primary flex-shrink-0 mt-0.5" />
                <a href="mailto:tmfinanceiras@gmail.com" className="hover:text-primary transition-colors break-all">tmfinanceiras@gmail.com</a>
              </li>
              <li className="flex items-start gap-3 text-muted-foreground text-sm">
                <MapPin size={16} className="text-primary flex-shrink-0 mt-0.5" />
                <span>Rua Dom Pedro II, 1240 - Sala 413, Porto Alegre - RS</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border mt-10 pt-6 text-center">
          <p className="text-muted-foreground/60 text-sm">
            © {new Date().getFullYear()} T&M Soluções Financeiras. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
