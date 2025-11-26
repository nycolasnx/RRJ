import { Button } from "@/components/ui/button";
import { MessageCircle, Satellite, Battery, Shield, Radio, Smartphone } from "lucide-react";

const DeviceShowcase = () => {
  const whatsappMessage = "Olá! Tenho interesse no rastreador RRJ.";
  const whatsappLink = `https://wa.me/5511900000000?text=${encodeURIComponent(whatsappMessage)}`;

  const specs = [
    { icon: Satellite, title: "GPS de Alta Precisão", description: "Tecnologia de última geração" },
    { icon: Battery, title: "Bateria Reserva", description: "Funcionamento contínuo" },
    { icon: Shield, title: "Instalação Discreta", description: "Invisível e protegido" },
    { icon: Radio, title: "Anti-Jammer", description: "Proteção contra bloqueadores" },
    { icon: Smartphone, title: "Integração Total", description: "Sincronizado com o app" }
  ];

  return (
    <section className="py-24 bg-gradient-to-br from-muted/30 via-background to-muted/30">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Device Visual */}
          <div className="relative animate-fade-in">
            <div className="relative mx-auto max-w-lg">
              <div className="absolute inset-0 bg-primary/20 rounded-3xl blur-3xl animate-glow-pulse" />
              <div className="relative bg-gradient-to-br from-slate-900 to-slate-800 rounded-3xl p-12 border border-white/10">
                <div className="relative">
                  {/* Device representation */}
                  <div className="w-full aspect-square bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl shadow-2xl border border-primary/30 flex items-center justify-center relative overflow-hidden">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(31,97,185,0.2),transparent_70%)]" />
                    <div className="relative z-10">
                      <div className="w-32 h-32 rounded-full bg-primary/20 flex items-center justify-center mb-4 animate-pulse">
                        <Satellite className="w-16 h-16 text-primary" />
                      </div>
                      <div className="text-center text-white">
                        <div className="text-2xl font-bold mb-2">RRJ Tracker Pro</div>
                        <div className="text-sm text-slate-400">Dispositivo Inteligente</div>
                      </div>
                    </div>
                    
                    {/* Floating indicators */}
                    <div className="absolute top-4 right-4 w-3 h-3 rounded-full bg-green-500 animate-pulse" />
                    <div className="absolute bottom-4 left-4 text-xs text-slate-400">GPS: ATIVO</div>
                    <div className="absolute bottom-4 right-4 text-xs text-slate-400">Signal: 98%</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="space-y-8 animate-fade-in" style={{ animationDelay: "0.2s" }}>
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full mb-4">
                <Shield className="w-4 h-4 text-primary" />
                <span className="text-sm font-medium text-primary">Tecnologia Avançada</span>
              </div>
              <h2 className="text-4xl lg:text-5xl font-bold mb-6">
                Rastreador de
                <span className="block text-gradient mt-2">Última Geração</span>
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Dispositivo compacto com tecnologia de ponta, oferecendo rastreamento preciso 
                e recursos de segurança incomparáveis para máxima proteção do seu veículo.
              </p>
            </div>

            <div className="space-y-4">
              {specs.map((spec, index) => (
                <div 
                  key={index}
                  className="flex items-center gap-4 p-4 rounded-xl bg-card border border-border hover:border-primary/50 transition-all duration-300 hover:translate-x-2 card-elevated animate-fade-in-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <spec.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg">{spec.title}</h3>
                    <p className="text-sm text-muted-foreground">{spec.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <Button 
              size="lg" 
              className="w-full sm:w-auto bg-primary hover:bg-primary/90 text-white font-semibold text-lg px-8 py-6 rounded-xl shadow-lg hover:scale-105 transition-transform"
              onClick={() => window.open(whatsappLink, '_blank')}
            >
              <MessageCircle className="w-5 h-5 mr-2" />
              Solicitar Orçamento
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DeviceShowcase;