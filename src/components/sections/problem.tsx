
"use client";

import { Container } from "@/components/ui/container";
import { AlertCircle, XCircle } from "lucide-react";

export function ProblemSection() {
  const problems = [
    "Opiniões baseadas em recortes",
    "Falta de contexto real",
    "História incompleta"
  ];

  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/2 h-full bg-accent/5 blur-[120px] rounded-full" />
      <Container className="relative z-10">
        <div className="max-w-3xl mx-auto text-center space-y-12">
          <div className="space-y-4 reveal-on-scroll">
            <h2 className="font-headline text-4xl font-bold">O grande problema da atualidade</h2>
            <p className="text-xl text-muted-foreground">O que as pessoas pensam que sabem está longe da realidade dos bastidores.</p>
          </div>
          
          <div className="grid gap-6 reveal-on-scroll">
            {problems.map((problem, i) => (
              <div 
                key={i} 
                className="flex items-center p-6 bg-muted/30 border border-white/5 rounded-2xl hover:bg-muted/50 transition-colors group"
              >
                <div className="mr-6 p-3 rounded-full bg-destructive/10 text-destructive group-hover:scale-110 transition-transform">
                  <XCircle className="w-8 h-8" />
                </div>
                <span className="text-2xl md:text-3xl font-bold text-left">{problem}</span>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
