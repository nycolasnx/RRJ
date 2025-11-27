import { Button } from "@/components/ui/button";
import { MessageCircle, MapPin, Smartphone, Shield } from "lucide-react";
import logoRrj from "@/assets/logo-rrj.png";
import trackingIllustration from "@/assets/tracking-illustration.png";

const Hero = () => {
  const whatsappMessage = "Olá! Tenho interesse no rastreador RRJ.";
  const whatsappLink = `https://wa.me/5511900000000?text=${encodeURIComponent(whatsappMessage)}`;

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-primary via-primary to-primary/90 pt-20">
      {/* Geometric Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 right-20 w-96 h-96 bg-primary-glow/20 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-primary-glow/20 rounded-full blur-3xl animate-float" style={{ animationDelay: "1s" }} />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full h-full">
          <div className="absolute top-0 right-1/4 w-2 h-40 bg-primary-glow/10 rotate-45" />
          <div className="absolute bottom-1/4 left-1/3 w-2 h-60 bg-primary-glow/10 -rotate-12" />
          <div className="absolute top-1/3 right-1/3 w-40 h-2 bg-primary-glow/10 rotate-45" />
        </div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="text-white space-y-6 animate-fade-in">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full border border-white/20">
              <Shield className="w-4 h-4" />
              <span className="text-sm font-medium">Tecnologia de Ponta em Segurança Automotiva</span>
            </div>
            
            <h1 className="text-5xl lg:text-7xl font-bold leading-tight">
              Proteja seu Veículo com
              <span className="block mt-2 bg-gradient-to-r from-blue-400 via-blue-300 to-blue-400 bg-clip-text text-transparent drop-shadow-[0_0_40px_rgba(59,130,246,0.8)] font-extrabold animate-pulse leading-normal pb-2">Tecnologia Inteligente</span>
            </h1>
            
            <p className="text-xl text-white/90 leading-relaxed max-w-xl">
              Rastreamento em tempo real, bloqueio remoto e monitoramento 24h. 
              A segurança que seu veículo merece com a confiabilidade RRJ.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button 
                size="lg" 
                className="bg-white text-primary hover:bg-white/90 font-semibold text-lg px-8 py-6 rounded-xl shadow-xl hover:scale-105 transition-transform"
                onClick={() => window.open(whatsappLink, '_blank')}
              >
                <MessageCircle className="w-5 h-5 mr-2" />
                Falar com Especialista
              </Button>
              
              <Button 
                size="lg" 
                variant="outline" 
                className="border-2 border-white bg-white/20 text-white hover:bg-white hover:text-primary font-semibold text-lg px-8 py-6 rounded-xl backdrop-blur-sm"
              >
                <Shield className="w-5 h-5 mr-2" />
                Conhecer Recursos
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8">
              <div className="text-center">
                <div className="text-3xl font-bold">5K+</div>
                <div className="text-sm text-white/80">Veículos Protegidos</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold">99%</div>
                <div className="text-sm text-white/80">Satisfação</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold">24/7</div>
                <div className="text-sm text-white/80">Suporte Ativo</div>
              </div>
            </div>
          </div>

          {/* Phone Mockup */}
          <div className="relative animate-scale-in" style={{ animationDelay: "0.3s" }}>
            <div className="relative mx-auto w-full max-w-md">
              <div className="absolute inset-0 bg-primary-glow rounded-3xl blur-3xl opacity-50 animate-glow-pulse" />
              <div className="relative bg-gradient-to-br from-slate-900 to-slate-800 rounded-[3rem] p-3 shadow-2xl border border-white/10">
                <div className="bg-slate-950 rounded-[2.5rem] overflow-hidden">
                  {/* Phone Header */}
                  <div className="bg-slate-900 px-6 py-4 flex items-center justify-between border-b border-slate-800">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center p-1">
                        <img src={logoRrj} alt="RRJ" className="w-full h-full object-contain" />
                      </div>
                      <div>
                        <div className="font-semibold text-white text-sm">RRJ Tracking</div>
                        <div className="text-xs text-slate-400">Monitorando agora</div>
                      </div>
                    </div>
                    <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse" />
                  </div>

                  {/* Map Display */}
                  <div className="relative h-80 bg-gradient-to-br from-primary/20 to-slate-900 overflow-hidden">
                    <img 
                      src={trackingIllustration} 
                      alt="Tracking Map" 
                      className="w-full h-full object-cover opacity-80"
                    />
                    <div className="absolute bottom-4 left-4 right-4 bg-slate-900/90 backdrop-blur-sm rounded-xl p-4 border border-slate-700">
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="text-xs text-slate-400">Localização Atual</div>
                          <div className="text-sm font-semibold text-white">Av. Paulista, 1000</div>
                        </div>
                        <Smartphone className="w-5 h-5 text-primary" />
                      </div>
                    </div>
                  </div>

                  {/* Quick Actions */}
                  <div className="bg-slate-900 p-4 grid grid-cols-3 gap-3">
                    <div className="bg-slate-800 rounded-xl p-3 text-center">
                      <div className="text-xs text-slate-400">Velocidade</div>
                      <div className="text-sm font-bold text-white">42 km/h</div>
                    </div>
                    <div className="bg-slate-800 rounded-xl p-3 text-center">
                      <div className="text-xs text-slate-400">Bateria</div>
                      <div className="text-sm font-bold text-green-400">98%</div>
                    </div>
                    <div className="bg-slate-800 rounded-xl p-3 text-center">
                      <div className="text-xs text-slate-400">Status</div>
                      <div className="text-sm font-bold text-primary">Ativo</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;