import { MessageCircle, Mail, Phone, MapPin, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";

const Footer = () => {
  const whatsappMessage = "Olá! Tenho interesse no rastreador RRJ.";
  const whatsappLink = `https://wa.me/5511900000000?text=${encodeURIComponent(whatsappMessage)}`;

  return (
    <footer className="bg-slate-900 text-white relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-primary rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-primary rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 py-16 relative z-10">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center">
                <Shield className="w-6 h-6" />
              </div>
              <div>
                <div className="text-2xl font-bold">RRJ</div>
                <div className="text-sm text-slate-400">Rastreamento</div>
              </div>
            </div>
            <p className="text-slate-400 leading-relaxed">
              Tecnologia de ponta em segurança automotiva. 
              Protegendo seu patrimônio com inteligência e eficiência.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-lg mb-4">Navegação</h3>
            <ul className="space-y-3">
              <li>
                <a href="#sobre" className="text-slate-400 hover:text-primary transition-colors">
                  Sobre Nós
                </a>
              </li>
              <li>
                <a href="#recursos" className="text-slate-400 hover:text-primary transition-colors">
                  Recursos
                </a>
              </li>
              <li>
                <a href="#beneficios" className="text-slate-400 hover:text-primary transition-colors">
                  Benefícios
                </a>
              </li>
              <li>
                <a href="#faq" className="text-slate-400 hover:text-primary transition-colors">
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-bold text-lg mb-4">Contato</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-slate-400">
                <Mail className="w-5 h-5 mt-0.5 flex-shrink-0" />
                <a href="mailto:contato@rrjrastreadores.com" className="hover:text-primary transition-colors">
                  contato@rrjrastreadores.com
                </a>
              </li>
              <li className="flex items-start gap-2 text-slate-400">
                <Phone className="w-5 h-5 mt-0.5 flex-shrink-0" />
                <a href="tel:+5511900000000" className="hover:text-primary transition-colors">
                  (11) 90000-0000
                </a>
              </li>
              <li className="flex items-start gap-2 text-slate-400">
                <MapPin className="w-5 h-5 mt-0.5 flex-shrink-0" />
                <span>Rua da Segurança, 150<br />São Paulo, SP</span>
              </li>
            </ul>
          </div>

          {/* CTA */}
          <div>
            <h3 className="font-bold text-lg mb-4">Fale Conosco</h3>
            <p className="text-slate-400 mb-4">
              Entre em contato agora e proteja seu veículo com a melhor tecnologia do mercado.
            </p>
            <Button 
              className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold"
              onClick={() => window.open(whatsappLink, '_blank')}
            >
              <MessageCircle className="w-5 h-5 mr-2" />
              WhatsApp
            </Button>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-800">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-400">
            <div>
              © {new Date().getFullYear()} RRJ Rastreamento. Todos os direitos reservados.
            </div>
            <div className="flex gap-6">
              <a href="#" className="hover:text-primary transition-colors">
                Política de Privacidade
              </a>
              <a href="#" className="hover:text-primary transition-colors">
                Termos de Uso
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;