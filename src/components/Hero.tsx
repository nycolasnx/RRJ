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
            
            <h1 className="text-5xl lg:text-7xl font-bold leading-tight tracking-tight">
              Proteja seu Veículo com
              <span className="block mt-1 text-white drop-shadow-[0_2px_20px_rgba(255,255,255,0.4)] font-extrabold">Tecnologia Inteligente</span>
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
                onClick={() => {
                  const section = document.getElementById('benefits');
                  section?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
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

          {/* Laptop Mockup */}
          <div className="relative animate-scale-in" style={{ animationDelay: "0.3s" }}>
            <div className="relative mx-auto w-full max-w-4xl">
              <div className="absolute inset-0 bg-primary-glow rounded-2xl blur-3xl opacity-50 animate-glow-pulse" />
              
              {/* Laptop Screen */}
              <div className="relative bg-gradient-to-br from-slate-800 to-slate-900 rounded-t-2xl p-3 shadow-2xl border border-white/10">
                {/* Camera notch */}
                <div className="absolute top-6 left-1/2 transform -translate-x-1/2 w-2 h-2 rounded-full bg-slate-700 z-10" />
                
                {/* Screen content */}
                <div className="bg-slate-950 rounded-lg overflow-hidden aspect-[16/10]">
                  {/* Browser Header */}
                  <div className="bg-slate-900 px-4 py-2 flex items-center gap-2 border-b border-slate-800">
                    <div className="flex gap-1.5">
                      <div className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                      <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
                      <div className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
                    </div>
                    <div className="flex-1 mx-4 bg-slate-800 rounded px-3 py-1 flex items-center gap-2">
                      <div className="text-xs text-slate-500">tracking.rrj.com.br</div>
                    </div>
                  </div>

                  {/* App Header */}
                  <div className="bg-slate-900 px-6 py-3 flex items-center justify-between border-b border-slate-800">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center p-1">
                        <img src={logoRrj} alt="RRJ" className="w-full h-full object-contain" />
                      </div>
                      <div>
                        <div className="font-semibold text-white text-sm">RRJ Tracking System</div>
                        <div className="text-xs text-slate-400">Monitoramento em Tempo Real</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                      <span className="text-xs text-slate-400">Online</span>
                    </div>
                  </div>

                  {/* Map Display - More realistic */}
                  <div className="relative h-full bg-slate-900">
                    <iframe
                      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3657.1976415381456!2d-46.656564!3d-23.561414!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ce59c8da0aa315%3A0xd59f9431f2c9776a!2sAv.%20Paulista%2C%201000%20-%20Bela%20Vista%2C%20S%C3%A3o%20Paulo%20-%20SP!5e0!3m2!1spt-BR!2sbr!4v1234567890"
                      className="w-full h-full"
                      style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg) brightness(0.9) contrast(1.1)' }}
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                    />
                    
                    {/* Tracking overlay */}
                    <div className="absolute top-4 left-4 right-4 bg-slate-900/95 backdrop-blur-md rounded-xl p-4 border border-slate-700/50 shadow-xl">
                      <div className="grid grid-cols-4 gap-4">
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center">
                            <MapPin className="w-4 h-4 text-primary" />
                          </div>
                          <div>
                            <div className="text-xs text-slate-400">Localização</div>
                            <div className="text-sm font-semibold text-white">Av. Paulista</div>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 rounded-lg bg-green-500/20 flex items-center justify-center">
                            <div className="text-xs font-bold text-green-400">42</div>
                          </div>
                          <div>
                            <div className="text-xs text-slate-400">Velocidade</div>
                            <div className="text-sm font-semibold text-white">km/h</div>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 rounded-lg bg-blue-500/20 flex items-center justify-center">
                            <Smartphone className="w-4 h-4 text-blue-400" />
                          </div>
                          <div>
                            <div className="text-xs text-slate-400">Status</div>
                            <div className="text-sm font-semibold text-white">Ativo</div>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 rounded-lg bg-yellow-500/20 flex items-center justify-center">
                            <Shield className="w-4 h-4 text-yellow-400" />
                          </div>
                          <div>
                            <div className="text-xs text-slate-400">Segurança</div>
                            <div className="text-sm font-semibold text-white">100%</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Laptop Base */}
              <div className="relative h-3 bg-gradient-to-b from-slate-800 to-slate-900 rounded-b-xl" />
              <div className="relative h-6 bg-gradient-to-b from-slate-900 to-slate-950 mx-auto" style={{ width: "120%" }}>
                <div className="absolute inset-x-0 bottom-0 h-1 bg-slate-950 rounded-b-2xl shadow-2xl" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;