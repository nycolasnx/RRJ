import { Activity, Bell, DollarSign, Zap, Shield, Eye, Award, Clock } from "lucide-react";

const Benefits = () => {
  const benefits = [
    { icon: Activity, title: "Monitoramento em Tempo Real", description: "Acompanhe seu veículo 24/7 onde quer que esteja" },
    { icon: Bell, title: "Notificações Inteligentes", description: "Alertas instantâneos de qualquer movimentação suspeita" },
    { icon: DollarSign, title: "Preço Acessível", description: "Tecnologia de ponta com custo-benefício imbatível" },
    { icon: Zap, title: "Instalação Rápida", description: "Processo simples e ágil realizado por profissionais" },
    { icon: Shield, title: "Anti-Fraude", description: "Sistema avançado contra bloqueadores de sinal" },
    { icon: Eye, title: "Proteção Completa", description: "Defesa total contra furto e roubo do seu patrimônio" },
    { icon: Award, title: "Garantia Total", description: "Cobertura completa e suporte técnico especializado" },
    { icon: Clock, title: "Suporte 24/7", description: "Atendimento sempre disponível quando você precisar" }
  ];

  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full mb-4">
            <Award className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary">Vantagens Exclusivas</span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            Por Que Escolher a <span className="text-gradient">RRJ</span>?
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Benefícios que fazem toda a diferença na proteção do seu veículo
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map((benefit, index) => (
            <div 
              key={index}
              className="group p-6 rounded-2xl bg-card border border-border hover:border-primary/50 transition-all duration-300 card-elevated hover:scale-105 animate-fade-in-up"
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                <benefit.icon className="w-7 h-7 text-primary group-hover:text-white transition-colors duration-300" />
              </div>
              <h3 className="text-lg font-bold mb-2 group-hover:text-primary transition-colors">
                {benefit.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-16 max-w-4xl mx-auto bg-gradient-to-br from-primary/10 to-primary/5 rounded-3xl p-8 lg:p-12 border border-primary/20 animate-fade-in" style={{ animationDelay: "0.6s" }}>
          <div className="text-center space-y-4">
            <Shield className="w-16 h-16 text-primary mx-auto mb-4" />
            <h3 className="text-3xl font-bold">Garantia de Satisfação Total</h3>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Mais de 5.000 clientes confiam na RRJ para proteger seus veículos. 
              Nossa tecnologia comprovada e atendimento excepcional garantem sua total tranquilidade.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Benefits;