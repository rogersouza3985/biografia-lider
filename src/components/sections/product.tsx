
"use client";

import { Container } from "@/components/ui/container";
import { Card, CardContent } from "@/components/ui/card";
import { Milestone, Flag, Shield, History } from "lucide-react";

export function ProductSection() {
  const features = [
    { title: "Início da vida", desc: "As origens humildes e os valores familiares.", icon: History },
    { title: "Carreira militar", desc: "Anos de formação e disciplina no Exército.", icon: Shield },
    { title: "Política", desc: "A trajetória legislativa e os embates ideológicos.", icon: Flag },
    { title: "Presidência", desc: "Os bastidores do poder executivo.", icon: Milestone },
    { title: "Legado", desc: "O impacto contínuo na sociedade brasileira.", icon: History },
  ];

  return (
    <section className="py-24 bg-card reveal-on-scroll">
      <Container>
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-primary font-bold tracking-widest text-sm uppercase">Conteúdo Exclusivo</h2>
          <h3 className="font-headline text-4xl md:text-5xl font-bold italic text-gradient">Bolsonaro: A História do Líder</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, i) => (
            <Card key={i} className="bg-background/40 border-white/5 hover:border-primary/50 transition-all hover:-translate-y-2 group">
              <CardContent className="p-8 space-y-4">
                <div className="p-4 w-fit rounded-xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all">
                  <feature.icon className="w-6 h-6" />
                </div>
                <h4 className="text-xl font-bold">{feature.title}</h4>
                <p className="text-muted-foreground">{feature.desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}
