import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { HelpCircle } from "lucide-react";

const FAQ = () => {
  const faqs = [
    {
      question: "Como funciona o rastreador RRJ?",
      answer: "Nosso rastreador utiliza tecnologia GPS de última geração combinada com IoT para monitorar seu veículo em tempo real. O dispositivo envia constantemente a localização para nossos servidores, permitindo que você acompanhe tudo pelo aplicativo móvel. Em caso de movimentação suspeita, você recebe alertas instantâneos."
    },
    {
      question: "Existe mensalidade?",
      answer: "Sim, oferecemos planos mensais acessíveis que incluem monitoramento 24h, suporte técnico completo, atualizações de software e acesso ilimitado ao aplicativo. Entre em contato para conhecer nossos planos e escolher o melhor para você."
    },
    {
      question: "Como funciona o bloqueio remoto?",
      answer: "Através do aplicativo, você pode desativar remotamente o sistema elétrico do seu veículo em caso de furto ou roubo. O bloqueio é instantâneo e impede que o veículo seja ligado, aumentando significativamente as chances de recuperação."
    },
    {
      question: "A instalação é complexa?",
      answer: "Não! A instalação é realizada por nossa equipe técnica especializada e leva em média 2 horas. O processo é totalmente discreto e não interfere em nenhuma funcionalidade original do veículo. Agendamos conforme sua disponibilidade."
    },
    {
      question: "Funciona em carros e motos?",
      answer: "Sim, nosso rastreador é compatível com todos os tipos de veículos: carros, motos, caminhões, vans e até mesmo frotas empresariais. A tecnologia se adapta perfeitamente a qualquer modelo."
    },
    {
      question: "O que acontece em caso de furto?",
      answer: "Assim que detectamos uma movimentação não autorizada, você recebe um alerta imediato. Nossa central de monitoramento entra em ação e você pode ativar o bloqueio remoto. Trabalhamos em conjunto com as autoridades para localização e recuperação do veículo."
    }
  ];

  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full mb-4">
            <HelpCircle className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary">Dúvidas Frequentes</span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            Perguntas <span className="text-gradient">Frequentes</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Encontre respostas para as dúvidas mais comuns sobre nossos rastreadores
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="space-y-4 animate-fade-in-up">
            {faqs.map((faq, index) => (
              <AccordionItem 
                key={index} 
                value={`item-${index}`}
                className="bg-card border border-border rounded-2xl px-6 card-elevated hover:border-primary/50 transition-colors"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <AccordionTrigger className="text-left font-semibold text-lg hover:text-primary hover:no-underline py-6">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed pb-6">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};

export default FAQ;