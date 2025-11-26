import { Shield, Award, Clock, Users } from "lucide-react";

const About = () => {
  const features = [
    {
      icon: Shield,
      title: "Tecnologia de Ponta",
      description: "Sistema IoT + GPS de última geração para máxima precisão e confiabilidade"
    },
    {
      icon: Award,
      title: "Experiência Comprovada",
      description: "Anos de expertise em segurança automotiva e satisfação garantida"
    },
    {
      icon: Clock,
      title: "Suporte 24 Horas",
      description: "Equipe especializada disponível a qualquer momento para sua segurança"
    },
    {
      icon: Users,
      title: "Compromisso Total",
      description: "Dedicação absoluta à proteção do seu patrimônio e sua tranquilidade"
    }
  ];

  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16 animate-fade-in">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            Conheça a <span className="text-gradient">RRJ Rastreamento</span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Somos especialistas em proteção veicular com anos de experiência no mercado. 
            Nossa missão é oferecer tranquilidade através de tecnologia avançada e atendimento humanizado.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="group p-6 rounded-2xl bg-card border border-border hover:border-primary/50 transition-all duration-300 card-elevated hover:scale-105 animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                <feature.icon className="w-7 h-7 text-primary group-hover:text-white transition-colors duration-300" />
              </div>
              <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
                {feature.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        <div className="max-w-4xl mx-auto bg-gradient-to-br from-primary/5 to-primary/10 rounded-3xl p-8 lg:p-12 border border-primary/20 animate-fade-in-up" style={{ animationDelay: "0.4s" }}>
          <div className="space-y-6 text-center lg:text-left">
            <h3 className="text-3xl font-bold">Nossa Missão e Valores</h3>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                Na RRJ Rastreamento, acreditamos que segurança não é luxo, é necessidade. 
                Por isso, desenvolvemos soluções acessíveis sem comprometer a qualidade e eficiência.
              </p>
              <p>
                Nosso compromisso vai além da tecnologia: construímos relacionamentos duradouros 
                baseados em confiança, transparência e resultados concretos. Cada cliente é único, 
                e cada veículo merece a melhor proteção possível.
              </p>
              <p className="font-semibold text-foreground">
                Com a RRJ, você não está apenas adquirindo um rastreador. 
                Você está ganhando um parceiro comprometido com sua tranquilidade.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;