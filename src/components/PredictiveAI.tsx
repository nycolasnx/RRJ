import { MessageSquare, Clock, MapPin, Bell } from "lucide-react";
import { Button } from "@/components/ui/button";

const PredictiveAI = () => {
  const whatsappMessage = "Olá! Tenho interesse no rastreador RRJ.";
  const whatsappLink = `https://wa.me/5511900000000?text=${encodeURIComponent(whatsappMessage)}`;

  return (
    <section className="py-24 bg-gradient-to-br from-slate-900 via-primary/95 to-slate-900 relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-20 w-96 h-96 bg-primary-glow/20 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-primary-glow/20 rounded-full blur-3xl animate-float" style={{ animationDelay: "1s" }} />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16 animate-fade-in">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full mb-4 border border-white/20">
            <MessageSquare className="w-4 h-4 text-white" />
            <span className="text-sm font-medium text-white">Automação WhatsApp</span>
          </div>
          <h2 className="text-4xl lg:text-6xl font-bold text-white mb-6">
            Central de Notificações RRJ
          </h2>
          <p className="text-xl text-white/90 max-w-3xl mx-auto leading-relaxed">
            Receba alertas instantâneos no seu WhatsApp sobre tudo que acontece com seu veículo.
            Automação inteligente que mantém você sempre informado.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {/* Card 1: Ignition Alert */}
          <div className="group bg-white/5 backdrop-blur-md rounded-2xl p-8 border border-white/10 hover:bg-white/10 transition-all duration-500 hover:scale-105 animate-fade-in-up card-elevated">
            <div className="w-16 h-16 rounded-2xl bg-green-500/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Bell className="w-8 h-8 text-green-400" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-4">Alerta de Ignição</h3>
            <p className="text-white/80 mb-6 leading-relaxed">
              Toda vez que seu veículo ligar a ignição, você recebe automaticamente uma mensagem no WhatsApp com informações completas.
            </p>
            
            {/* WhatsApp message mockup */}
            <div className="relative bg-slate-900/50 rounded-xl overflow-hidden border border-green-500/20 p-4">
              <div className="bg-green-500/10 rounded-lg p-4 border-l-4 border-green-500">
                <div className="flex items-center gap-2 mb-3">
                  <MessageSquare className="w-5 h-5 text-green-400" />
                  <span className="text-sm font-semibold text-white">RRJ Rastreadores</span>
                </div>
                <div className="space-y-2 text-sm text-white/90">
                  <p className="font-semibold">🚗 Veículo Ligado</p>
                  <p><span className="text-white/70">Placa:</span> FXB8C47</p>
                  <p><span className="text-white/70">Horário:</span> 08:45</p>
                  <p><span className="text-white/70">Local:</span> Av. Paulista, 1000</p>
                  <p className="text-green-400 underline cursor-pointer">📍 Ver no Google Maps</p>
                </div>
              </div>
              <div className="absolute top-2 right-2">
                <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
              </div>
            </div>
          </div>

          {/* Card 2: 48h Stationary Alert */}
          <div className="group bg-white/5 backdrop-blur-md rounded-2xl p-8 border border-white/10 hover:bg-white/10 transition-all duration-500 hover:scale-105 animate-fade-in-up card-elevated" style={{ animationDelay: "0.1s" }}>
            <div className="w-16 h-16 rounded-2xl bg-orange-500/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Clock className="w-8 h-8 text-orange-400" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-4">Veículo Parado 48h</h3>
            <p className="text-white/80 mb-6 leading-relaxed">
              Se o veículo ficar parado por mais de 48 horas, nossa equipe entra em contato verificando o estado e segurança do veículo.
            </p>
            
            {/* WhatsApp message mockup */}
            <div className="relative bg-slate-900/50 rounded-xl overflow-hidden border border-orange-500/20 p-4">
              <div className="bg-orange-500/10 rounded-lg p-4 border-l-4 border-orange-500">
                <div className="flex items-center gap-2 mb-3">
                  <MessageSquare className="w-5 h-5 text-orange-400" />
                  <span className="text-sm font-semibold text-white">RRJ Rastreadores</span>
                </div>
                <div className="space-y-2 text-sm text-white/90">
                  <p className="font-semibold">⚠️ Alerta de Segurança</p>
                  <p>Olá! Identificamos que o veículo <span className="font-bold">FXB8C47</span> está parado há mais de 48 horas.</p>
                  <p className="mt-2"><span className="text-white/70">Último local:</span> Rua Example, 123</p>
                  <p className="text-orange-400 mt-3">Está tudo bem com o veículo?</p>
                </div>
              </div>
              <div className="absolute top-2 right-2">
                <div className="w-3 h-3 bg-orange-500 rounded-full animate-pulse" />
              </div>
            </div>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-4 gap-6 mb-12 animate-fade-in" style={{ animationDelay: "0.3s" }}>
          <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10 text-center hover:bg-white/10 transition-all group">
            <div className="w-16 h-16 rounded-2xl bg-white/10 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
              <MapPin className="w-10 h-10 text-white" strokeWidth={2.5} />
            </div>
            <h4 className="text-white font-semibold mb-2">Localização</h4>
            <p className="text-white/70 text-sm">Endereço completo em cada notificação</p>
          </div>
          
          <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10 text-center hover:bg-white/10 transition-all group">
            <div className="w-16 h-16 rounded-2xl bg-white/10 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
              <Clock className="w-10 h-10 text-white" strokeWidth={2.5} />
            </div>
            <h4 className="text-white font-semibold mb-2">Horário Exato</h4>
            <p className="text-white/70 text-sm">Data e hora de cada evento</p>
          </div>
          
          <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10 text-center hover:bg-white/10 transition-all group">
            <div className="w-16 h-16 rounded-2xl bg-white/10 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
              <MessageSquare className="w-10 h-10 text-white" strokeWidth={2.5} />
            </div>
            <h4 className="text-white font-semibold mb-2">WhatsApp Direto</h4>
            <p className="text-white/70 text-sm">Mensagens instantâneas no seu celular</p>
          </div>
          
          <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10 text-center hover:bg-white/10 transition-all group">
            <div className="w-16 h-16 rounded-2xl bg-white/10 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
              <Bell className="w-10 h-10 text-white" strokeWidth={2.5} />
            </div>
            <h4 className="text-white font-semibold mb-2">Alertas 24/7</h4>
            <p className="text-white/70 text-sm">Monitoramento contínuo sem interrupção</p>
          </div>
        </div>

        <div className="max-w-3xl mx-auto text-center space-y-6 animate-fade-in" style={{ animationDelay: "0.4s" }}>
          <div className="space-y-4 text-white/90">
            <p className="text-lg font-medium">
              "Fique sempre informado sobre tudo que acontece com seu veículo."
            </p>
            <p className="text-lg">
              Automação inteligente que trabalha 24 horas por dia para sua tranquilidade.
            </p>
            <p className="text-lg font-semibold text-white">
              Receba notificações instantâneas direto no seu WhatsApp.
            </p>
          </div>

          <Button 
            size="lg" 
            className="bg-white text-primary hover:bg-white/90 font-semibold text-lg px-8 py-6 rounded-xl shadow-xl hover:scale-105 transition-transform mt-8"
            onClick={() => window.open(whatsappLink, '_blank')}
          >
            Saiba Mais Sobre as Notificações Automáticas
          </Button>
        </div>
      </div>
    </section>
  );
};

export default PredictiveAI;
