import { Smartphone, Bell, Lock, Route, Activity } from "lucide-react";
import locaRrj from "@/assets/loca_rrj.jpg";
import demosParado from "@/assets/demos_parado.jpg";
import motoLiga from "@/assets/moto_liga_rrj.jpg";
import { useState } from "react";

const AppShowcase = () => {
  const [currentImage, setCurrentImage] = useState(0);
  
  const features = [
    { icon: Activity, title: "Monitoramento ao Vivo", description: "Acompanhe seu veículo em tempo real no mapa" },
    { icon: Bell, title: "Alertas Inteligentes", description: "Notificações instantâneas de movimentações suspeitas" },
    { icon: Lock, title: "Bloqueio Remoto", description: "Desative o veículo remotamente em caso de emergência" },
    { icon: Route, title: "Histórico de Rotas", description: "Visualize todo o trajeto percorrido pelo veículo" }
  ];

  const appImages = [
    { 
      src: locaRrj, 
      title: "Interface do Aplicativo", 
      description: "Rastreamento em tempo real com mapa e dados completos"
    },
    { 
      src: demosParado, 
      title: "Alerta de Veículo Parado", 
      description: "Notificação automática via WhatsApp quando o veículo fica parado por 48h"
    },
    { 
      src: motoLiga, 
      title: "Alerta de Ignição", 
      description: "Mensagem instantânea no WhatsApp toda vez que a ignição é ligada"
    }
  ];

  return (
    <section className="py-24 bg-background relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(31,97,185,0.1),transparent_50%)]" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Features List */}
          <div className="space-y-8 animate-fade-in">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full mb-4">
                <Smartphone className="w-4 h-4 text-primary" />
                <span className="text-sm font-medium text-primary">Tecnologia Mobile</span>
              </div>
              <h2 className="text-4xl lg:text-5xl font-bold mb-6">
                Controle Total na
                <span className="block text-gradient mt-2">Palma da Sua Mão</span>
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Aplicativo intuitivo com recursos avançados para monitorar e proteger 
                seu veículo de qualquer lugar, a qualquer momento.
              </p>
            </div>

            <div className="space-y-4">
              {features.map((feature, index) => (
                <div 
                  key={index}
                  className="flex items-start gap-4 p-4 rounded-xl bg-card border border-border hover:border-primary/50 transition-all duration-300 hover:scale-105 card-elevated animate-fade-in-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <feature.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-1">{feature.title}</h3>
                    <p className="text-muted-foreground">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Real App Screenshots */}
          <div className="relative animate-scale-in space-y-6" style={{ animationDelay: "0.3s" }}>
            {/* Main Image Display */}
            <div className="relative mx-auto w-full max-w-sm">
              <div className="absolute inset-0 bg-primary/30 rounded-3xl blur-3xl animate-glow-pulse" />
              <div className="relative bg-gradient-to-br from-primary/10 to-background rounded-3xl p-6 border border-primary/20 shadow-2xl">
                <div className="relative overflow-hidden rounded-2xl bg-slate-900">
                  <img 
                    src={appImages[currentImage].src} 
                    alt={appImages[currentImage].title}
                    className="w-full h-auto transition-all duration-500"
                  />
                </div>
                
                {/* Image Info */}
                <div className="mt-4 text-center space-y-2">
                  <h3 className="font-bold text-lg text-foreground">{appImages[currentImage].title}</h3>
                  <p className="text-sm text-muted-foreground">{appImages[currentImage].description}</p>
                </div>
              </div>
            </div>

            {/* Image Navigation */}
            <div className="flex justify-center gap-3">
              {appImages.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentImage(index)}
                  className={`group relative w-20 h-20 rounded-xl overflow-hidden border-2 transition-all duration-300 ${
                    currentImage === index 
                      ? 'border-primary shadow-lg shadow-primary/50 scale-110' 
                      : 'border-border hover:border-primary/50 opacity-60 hover:opacity-100'
                  }`}
                >
                  <img 
                    src={appImages[index].src} 
                    alt={`Preview ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                </button>
              ))}
            </div>

            {/* Navigation Dots */}
            <div className="flex justify-center gap-2">
              {appImages.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentImage(index)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    currentImage === index ? 'w-8 bg-primary' : 'w-2 bg-muted-foreground/30 hover:bg-primary/50'
                  }`}
                  aria-label={`Ver imagem ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AppShowcase;