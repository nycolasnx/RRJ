import { Brain, TrendingUp, AlertTriangle, DollarSign } from "lucide-react";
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
            <Brain className="w-4 h-4 text-white" />
            <span className="text-sm font-medium text-white">Inteligência Artificial</span>
          </div>
          <h2 className="text-4xl lg:text-6xl font-bold text-white mb-6">
            Central Predictiva RRJ
          </h2>
          <p className="text-xl text-white/90 max-w-3xl mx-auto leading-relaxed">
            Segurança além do tempo real. Nossa IA antecipa riscos e protege seu veículo 
            antes que problemas aconteçam.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {/* Card 1: Risk Prediction */}
          <div className="group bg-white/5 backdrop-blur-md rounded-2xl p-8 border border-white/10 hover:bg-white/10 transition-all duration-500 hover:scale-105 animate-fade-in-up card-elevated">
            <div className="w-16 h-16 rounded-2xl bg-red-500/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <AlertTriangle className="w-8 h-8 text-red-400" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-4">Previsão de Risco de Furto</h3>
            <p className="text-white/80 mb-6 leading-relaxed">
              Algoritmos avançados analisam padrões comportamentais e áreas de risco 
              para alertar sobre possíveis ameaças antes que ocorram.
            </p>
            
            {/* Heatmap visualization */}
            <div className="relative h-40 bg-slate-900/50 rounded-xl overflow-hidden border border-red-500/20">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative w-full h-full">
                  <div className="absolute top-1/4 left-1/4 w-20 h-20 bg-red-500/40 rounded-full blur-xl animate-pulse" />
                  <div className="absolute top-1/2 right-1/3 w-16 h-16 bg-yellow-500/30 rounded-full blur-xl animate-pulse" style={{ animationDelay: "0.5s" }} />
                  <div className="absolute bottom-1/4 left-1/2 w-12 h-12 bg-red-500/50 rounded-full blur-xl animate-pulse" style={{ animationDelay: "1s" }} />
                </div>
              </div>
              <div className="absolute bottom-3 left-3 text-xs text-white/60">Mapa de Calor - Zonas de Risco</div>
            </div>
          </div>

          {/* Card 2: Suspicious Movement */}
          <div className="group bg-white/5 backdrop-blur-md rounded-2xl p-8 border border-white/10 hover:bg-white/10 transition-all duration-500 hover:scale-105 animate-fade-in-up card-elevated" style={{ animationDelay: "0.1s" }}>
            <div className="w-16 h-16 rounded-2xl bg-orange-500/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <TrendingUp className="w-8 h-8 text-orange-400" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-4">Movimentos Suspeitos</h3>
            <p className="text-white/80 mb-6 leading-relaxed">
              Detecção automática de movimentações indevidas com alertas instantâneos 
              para ação imediata.
            </p>
            
            {/* Alert animation */}
            <div className="relative h-40 bg-slate-900/50 rounded-xl overflow-hidden border border-orange-500/20 flex items-center justify-center">
              <div className="relative">
                <div className="w-24 h-24 bg-orange-500/20 rounded-lg animate-pulse flex items-center justify-center">
                  <AlertTriangle className="w-12 h-12 text-orange-400 animate-bounce" />
                </div>
                <div className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 rounded-full animate-ping" />
              </div>
              <div className="absolute top-3 left-3 text-xs text-white bg-red-500/80 px-2 py-1 rounded-full animate-pulse">
                Alerta Ativo
              </div>
            </div>
          </div>

          {/* Card 3: Cost Savings */}
          <div className="group bg-white/5 backdrop-blur-md rounded-2xl p-8 border border-white/10 hover:bg-white/10 transition-all duration-500 hover:scale-105 animate-fade-in-up card-elevated" style={{ animationDelay: "0.2s" }}>
            <div className="w-16 h-16 rounded-2xl bg-green-500/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <DollarSign className="w-8 h-8 text-green-400" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-4">Economia Gerada</h3>
            <p className="text-white/80 mb-6 leading-relaxed">
              Evite sinistros e economize milhares em prejuízos. 
              Veja o ROI da proteção inteligente.
            </p>
            
            {/* Savings calculator */}
            <div className="relative h-40 bg-slate-900/50 rounded-xl overflow-hidden border border-green-500/20 p-4">
              <div className="space-y-3">
                <div>
                  <div className="text-xs text-white/60 mb-1">Valor do Veículo</div>
                  <div className="text-2xl font-bold text-white">R$ 80.000</div>
                </div>
                <div>
                  <div className="text-xs text-white/60 mb-2">Proteção Acumulada</div>
                  <div className="w-full bg-slate-800 rounded-full h-3 overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-green-500 to-primary w-[85%] animate-pulse" />
                  </div>
                  <div className="text-sm text-green-400 font-semibold mt-1">85% Protegido</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-3xl mx-auto text-center space-y-6 animate-fade-in" style={{ animationDelay: "0.4s" }}>
          <div className="space-y-4 text-white/90">
            <p className="text-lg font-medium">
              "A tecnologia RRJ antecipa riscos antes que eles se tornem problemas."
            </p>
            <p className="text-lg">
              Sua segurança guiada por análise preditiva em tempo real.
            </p>
            <p className="text-lg font-semibold text-white">
              Proteção em um novo nível com inteligência contínua.
            </p>
          </div>

          <Button 
            size="lg" 
            className="bg-white text-primary hover:bg-white/90 font-semibold text-lg px-8 py-6 rounded-xl shadow-xl hover:scale-105 transition-transform mt-8"
            onClick={() => window.open(whatsappLink, '_blank')}
          >
            Entenda Como a Proteção Preditiva Pode Salvar Seu Veículo
          </Button>
        </div>
      </div>
    </section>
  );
};

export default PredictiveAI;