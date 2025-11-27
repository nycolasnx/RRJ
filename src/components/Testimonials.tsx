import { Star, Quote } from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

const testimonials = [
  {
    name: "Carlos Mendes",
    role: "Empresário",
    location: "São Paulo, SP",
    rating: 5,
    comment: "Desde que instalei o rastreador RRJ na minha frota, tive redução de 40% nos custos com combustível. O sistema de alertas em tempo real é impressionante!",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Carlos"
  },
  {
    name: "Mariana Silva",
    role: "Motorista de App",
    location: "Rio de Janeiro, RJ",
    rating: 5,
    comment: "A melhor decisão que tomei! Já recuperei meu carro duas vezes graças aos alertas instantâneos. O suporte 24h é excepcional.",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Mariana"
  },
  {
    name: "Roberto Oliveira",
    role: "Dono de Transportadora",
    location: "Belo Horizonte, MG",
    rating: 5,
    comment: "Temos 15 veículos rastreados pela RRJ há 2 anos. Nunca tivemos problemas e o histórico de rotas ajudou muito na otimização das entregas.",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Roberto"
  },
  {
    name: "Ana Paula Costa",
    role: "Advogada",
    location: "Curitiba, PR",
    rating: 5,
    comment: "Preço justo e tecnologia de ponta. Recebo notificações no WhatsApp sempre que meu carro liga, me sinto muito mais segura. Recomendo!",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Ana"
  },
  {
    name: "Fernando Santos",
    role: "Gerente Comercial",
    location: "Salvador, BA",
    rating: 5,
    comment: "O bloqueio remoto já me salvou de um furto. Equipe super profissional e atenciosa. Melhor custo-benefício do mercado!",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Fernando"
  },
  {
    name: "Juliana Rodrigues",
    role: "Médica",
    location: "Brasília, DF",
    rating: 5,
    comment: "Instalação rápida, sem burocracia. O app é muito intuitivo e as notificações de inatividade me ajudam a monitorar quando meu carro fica parado por muito tempo.",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Juliana"
  }
];

const Testimonials = () => {
  return (
    <section className="py-20 bg-gradient-to-br from-background via-primary/5 to-background relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-64 h-64 bg-primary rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-primary-glow rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
            O Que Nossos Clientes Dizem
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Mais de 1.200 clientes satisfeitos confiam na RRJ Rastreadores para proteger seus veículos
          </p>
          <div className="flex items-center justify-center gap-2 mt-4">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-6 h-6 fill-yellow-400 text-yellow-400" />
              ))}
            </div>
            <span className="text-lg font-semibold text-foreground">4.9/5.0</span>
            <span className="text-muted-foreground">(1.245 avaliações)</span>
          </div>
        </div>

        <Carousel
          opts={{
            align: "start",
            loop: true,
          }}
          className="w-full max-w-6xl mx-auto"
        >
          <CarouselContent className="-ml-2 md:-ml-4">
            {testimonials.map((testimonial, index) => (
              <CarouselItem key={index} className="pl-2 md:pl-4 md:basis-1/2 lg:basis-1/3">
                <div className="h-full p-6 bg-card border border-border rounded-2xl hover:shadow-2xl hover:border-primary/50 transition-all duration-300 animate-fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
                  <Quote className="w-10 h-10 text-primary/30 mb-4" />
                  
                  <div className="flex mb-3">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>

                  <p className="text-muted-foreground mb-6 leading-relaxed min-h-[120px]">
                    "{testimonial.comment}"
                  </p>

                  <div className="flex items-center gap-4 pt-4 border-t border-border">
                    <img
                      src={testimonial.avatar}
                      alt={testimonial.name}
                      className="w-12 h-12 rounded-full bg-primary/10"
                    />
                    <div>
                      <h4 className="font-semibold text-foreground">{testimonial.name}</h4>
                      <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                      <p className="text-xs text-muted-foreground">{testimonial.location}</p>
                    </div>
                  </div>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="hidden md:flex -left-12 bg-primary hover:bg-primary-glow text-primary-foreground" />
          <CarouselNext className="hidden md:flex -right-12 bg-primary hover:bg-primary-glow text-primary-foreground" />
        </Carousel>

        {/* Social Proof Badge */}
        <div className="mt-12 text-center">
          <div className="inline-flex items-center gap-3 px-6 py-3 bg-primary/10 border border-primary/20 rounded-full">
            <div className="flex -space-x-2">
              {testimonials.slice(0, 4).map((testimonial, i) => (
                <img
                  key={i}
                  src={testimonial.avatar}
                  alt=""
                  className="w-8 h-8 rounded-full border-2 border-background"
                />
              ))}
            </div>
            <span className="text-sm font-medium text-foreground">
              Junte-se a mais de <span className="font-bold text-primary">1.200+ clientes satisfeitos</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;