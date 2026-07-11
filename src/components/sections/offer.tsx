
"use client";

import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { ShieldCheck, CheckCircle2, Lock, Smartphone, Zap } from "lucide-react";

export function OfferSection() {
  return (
    <section className="py-32 relative overflow-hidden reveal-on-scroll">
      {/* Background Lights */}
      <div className="absolute top-0 left-0 w-full h-full bg-accent/10 blur-[150px] -z-10" />
      
      <Container>
        <div className="max-w-4xl mx-auto bg-card border-2 border-primary/30 rounded-[2rem] p-8 md:p-16 text-center space-y-12 cinematic-glow relative overflow-hidden">
          {/* Brazil Flag Subtle Overlay */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-secondary/10 blur-[100px] rounded-full -z-1" />
          
          <div className="space-y-4">
            <h2 className="font-headline text-4xl md:text-6xl font-bold">Oferta de Lançamento</h2>
            <p className="text-xl text-muted-foreground">Acesso completo e imediato à história revelada.</p>
          </div>

          <div className="flex flex-col items-center">
            <div className="text-muted-foreground line-through text-2xl">R$ 97,00</div>
            <div className="flex items-baseline gap-2">
              <span className="text-4xl font-bold">R$</span>
              <span className="text-8xl font-headline font-bold text-primary">19,90</span>
            </div>
          </div>

          <div className="space-y-8">
            <Button 
              asChild
              size="lg" 
              className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-2xl h-20 rounded-2xl cinematic-glow animate-pulse hover:animate-none transition-all"
            >
              <a href="https://pay.kiwify.com/qpvbn2u">
                QUERO ACESSAR AGORA
              </a>
            </Button>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
              <div className="flex items-center justify-center gap-2 text-muted-foreground">
                <Lock className="w-5 h-5 text-primary" />
                <span>Compra segura</span>
              </div>
              <div className="flex items-center justify-center gap-2 text-muted-foreground">
                <Smartphone className="w-5 h-5 text-primary" />
                <span>Acesso imediato</span>
              </div>
              <div className="flex items-center justify-center gap-2 text-muted-foreground">
                <Zap className="w-5 h-5 text-primary" />
                <span>100% digital</span>
              </div>
            </div>
          </div>

          <div className="pt-12 border-t border-white/5 flex flex-col items-center gap-4">
            <div className="p-4 rounded-full bg-secondary/20 text-secondary border border-secondary/30">
              <ShieldCheck className="w-12 h-12" />
            </div>
            <div className="space-y-1">
              <h4 className="text-2xl font-bold">7 dias de garantia</h4>
              <p className="text-muted-foreground max-w-sm">Satisfação total ou seu dinheiro de volta sem perguntas.</p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
