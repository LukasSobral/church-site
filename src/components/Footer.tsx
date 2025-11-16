import { MapPin, Phone, Mail, Facebook, Instagram, Youtube } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-secondary border-t border-border">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* About */}
          <div>
            <h3 className="text-xl font-bold text-primary mb-4">Igreja Batista Nova Vida</h3>
            <p className="text-muted-foreground mb-4">
              Um lugar para encontrar fé, esperança e comunidade.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Youtube size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Links Rápidos</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/sobre" className="text-muted-foreground hover:text-primary transition-colors">
                  Sobre Nós
                </Link>
              </li>
              <li>
                <Link to="/sermoes" className="text-muted-foreground hover:text-primary transition-colors">
                  Sermões
                </Link>
              </li>
              <li>
                <Link to="/ministerios" className="text-muted-foreground hover:text-primary transition-colors">
                  Ministérios
                </Link>
              </li>
              <li>
                <Link to="/doar" className="text-muted-foreground hover:text-primary transition-colors">
                  Doar
                </Link>
              </li>
            </ul>
          </div>

          {/* Schedule */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Horários</h4>
            <ul className="space-y-2 text-muted-foreground">
              <li>Domingo: 08h e 18h</li>
              <li>Terça-feira: 20h</li>
              <li>Quinta-feira: 19h30</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Contato</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-muted-foreground">
                <MapPin size={18} className="mt-1 flex-shrink-0" />
                <span>Rua da Igreja, 123 - Bairro Centro</span>
              </li>
              <li className="flex items-center gap-2 text-muted-foreground">
                <Phone size={18} />
                <span>(00) 0000-0000</span>
              </li>
              <li className="flex items-center gap-2 text-muted-foreground">
                <Mail size={18} />
                <span>contato@ibnv.com.br</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-8 text-center text-muted-foreground text-sm">
          <p>&copy; {new Date().getFullYear()} Igreja Batista Nova Vida. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
