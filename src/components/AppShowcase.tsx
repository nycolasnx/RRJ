import { Smartphone, Bell, Lock, Route, Activity } from "lucide-react";

const AppShowcase = () => {
  const features = [
    { icon: Activity, title: "Monitoramento ao Vivo", description: "Acompanhe seu veículo em tempo real no mapa" },
    { icon: Bell, title: "Alertas Inteligentes", description: "Notificações instantâneas de movimentações suspeitas" },
    { icon: Lock, title: "Bloqueio Remoto", description: "Desative o veículo remotamente em caso de emergência" },
    { icon: Route, title: "Histórico de Rotas", description: "Visualize todo o trajeto percorrido pelo veículo" }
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

          {/* 3D Phone Mockup */}
          <div className="relative animate-scale-in" style={{ animationDelay: "0.3s" }}>
            <div className="relative mx-auto w-full max-w-sm lg:max-w-md">
              <div className="absolute inset-0 bg-primary/30 rounded-[3rem] blur-3xl animate-glow-pulse" />
              <div className="relative perspective-1000">
                <div className="relative bg-gradient-to-br from-slate-900 to-slate-800 rounded-[3rem] p-3 shadow-2xl border border-white/10 transform rotate-y-12 hover:rotate-y-0 transition-transform duration-700">
                  <div className="bg-slate-950 rounded-[2.5rem] overflow-hidden">
                    {/* App Interface */}
                    <div className="relative h-[600px] bg-gradient-to-br from-slate-900 via-slate-900 to-primary/10">
                      {/* Status Bar */}
                      <div className="px-6 py-4 flex items-center justify-between text-white text-xs">
                        <span>9:41</span>
                        <div className="flex items-center gap-1">
                          <div className="w-4 h-3 border border-white rounded-sm" />
                          <div className="w-1 h-3 bg-white rounded-sm" />
                        </div>
                      </div>

                      {/* Map View */}
                      <div className="relative h-80 bg-gradient-to-br from-primary/30 to-slate-900 m-4 rounded-2xl overflow-hidden">
                        <div className="absolute inset-0">
                          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                            <div className="relative">
                              <div className="w-16 h-16 bg-primary rounded-full animate-ping opacity-20" />
                              <div className="absolute inset-0 w-16 h-16 bg-primary rounded-full flex items-center justify-center">
                                <Activity className="w-8 h-8 text-white" />
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="absolute top-4 left-4 right-4 bg-slate-900/80 backdrop-blur-sm rounded-xl p-3 text-white text-sm">
                          <div className="font-semibold">Monitorando agora</div>
                          <div className="text-xs text-slate-300">Av. Paulista, 1000 - São Paulo</div>
                        </div>
                      </div>

                      {/* Quick Stats */}
                      <div className="px-4 pb-4 space-y-3">
                        <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-4 text-white">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-sm text-slate-400">Status do Veículo</span>
                            <span className="text-xs bg-green-500/20 text-green-400 px-2 py-1 rounded-full">Seguro</span>
                          </div>
                          <div className="grid grid-cols-3 gap-3 text-center">
                            <div>
                              <div className="text-xs text-slate-400">Velocidade</div>
                              <div className="text-lg font-bold">0 km/h</div>
                            </div>
                            <div>
                              <div className="text-xs text-slate-400">Bateria</div>
                              <div className="text-lg font-bold text-green-400">100%</div>
                            </div>
                            <div>
                              <div className="text-xs text-slate-400">Sinal</div>
                              <div className="text-lg font-bold text-primary">Forte</div>
                            </div>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                          <button className="bg-primary hover:bg-primary/90 text-white rounded-xl p-3 text-sm font-semibold transition-colors">
                            <Lock className="w-4 h-4 mx-auto mb-1" />
                            Bloquear
                          </button>
                          <button className="bg-slate-800 hover:bg-slate-700 text-white rounded-xl p-3 text-sm font-semibold transition-colors">
                            <Route className="w-4 h-4 mx-auto mb-1" />
                            Histórico
                          </button>
                        </div>
                      </div>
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

export default AppShowcase;