
"use client";

import { Container } from "@/components/ui/container";
import { CheckCircle2 } from "lucide-react";

export function BenefitsSection() {
  const benefits = [
    "Entenda o que realmente aconteceu",
    "Veja os bastidores inéditos",
    "Tenha visão completa e sem cortes",
    "Forme sua própria opinião livre de vieses"
  ];

  return (
    <section className="py-24 brazil-texture reveal-on-scroll">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <h2 className="font-headline text-4xl md:text-5xl font-bold">Por que ler <span className="text-primary">agora?</span></h2>
            <p className="text-xl text-muted-foreground italic">A informação é a sua arma mais poderosa contra a narrativa mainstream.</p>
          </div>
          
          <div className="space-y-6">
            {benefits.map((benefit, i) => (
              <div key={i} className="flex items-start gap-4 p-4 rounded-xl bg-muted/20 border border-white/5">
                <CheckCircle2 className="w-8 h-8 text-primary shrink-0" />
                <span className="text-xl font-medium">{benefit}</span>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
