import { Car, Users, ThumbsUp, Shield } from "lucide-react";
import { useEffect, useState } from "react";

const Stats = () => {
  const stats = [
    { icon: Car, value: 5000, suffix: "+", label: "Veículos Rastreados", color: "text-primary" },
    { icon: Users, value: 1200, suffix: "+", label: "Clientes Ativos", color: "text-blue-500" },
    { icon: ThumbsUp, value: 99, suffix: "%", label: "Satisfação", color: "text-green-500" },
    { icon: Shield, value: 24, suffix: "/7", label: "Suporte Ativo", color: "text-orange-500" }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-primary via-primary to-primary/90 relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-white rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-white rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-4">
            Números que Comprovam Nossa Excelência
          </h2>
          <p className="text-xl text-white/90 max-w-2xl mx-auto">
            Milhares de clientes confiam na RRJ para proteger o que é mais importante
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <StatCard key={index} {...stat} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

interface StatCardProps {
  icon: React.ElementType;
  value: number;
  suffix: string;
  label: string;
  color: string;
  index: number;
}

const StatCard = ({ icon: Icon, value, suffix, label, color, index }: StatCardProps) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const duration = 2000;
    const steps = 50;
    const increment = value / steps;
    const stepDuration = duration / steps;
    
    let currentCount = 0;
    const timer = setInterval(() => {
      currentCount += increment;
      if (currentCount >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(Math.floor(currentCount));
      }
    }, stepDuration);

    return () => clearInterval(timer);
  }, [value]);

  return (
    <div 
      className="bg-white/10 backdrop-blur-md rounded-2xl p-8 text-center border border-white/20 hover:bg-white/20 transition-all duration-300 hover:scale-105 animate-fade-in-up"
      style={{ animationDelay: `${index * 0.1}s` }}
    >
      <div className="flex justify-center mb-4">
        <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
          <Icon className={`w-8 h-8 text-white`} />
        </div>
      </div>
      <div className="text-5xl font-bold text-white mb-2">
        {count}{suffix}
      </div>
      <div className="text-white/90 font-medium text-lg">
        {label}
      </div>
    </div>
  );
};

export default Stats;