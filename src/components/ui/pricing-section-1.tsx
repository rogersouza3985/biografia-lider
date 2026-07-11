
"use client";
import { TimelineContent } from "@/components/ui/timeline-animation";
import { VerticalCutReveal } from "@/components/ui/vertical-cut-reveal";
import { cn } from "@/lib/utils";
import NumberFlow from "@number-flow/react";
import { CheckCheck, Zap, ShieldCheck, Lock, Smartphone } from "lucide-react";
import { motion } from "framer-motion";
import { useId, useRef, useState } from "react";
import { Container } from "@/components/ui/container";

export default function PricingSection1() {
  const pricingRef = useRef<HTMLDivElement>(null);

  const revealVariants = {
    visible: (i: number) => ({
      y: 0,
      opacity: 1,
      filter: "blur(0px)",
      transition: {
        delay: i * 0.3,
        duration: 0.5,
      },
    }),
    hidden: {
      filter: "blur(10px)",
      y: -20,
      opacity: 0,
    },
  };
  
  const timelineVaraints = {
    visible: (i: number) => ({
      y: 0,
      opacity: 1,
      filter: "blur(0px)",
      transition: {
        delay: i * 0.1,
        duration: 0.5,
      },
    }),
    hidden: {
      filter: "blur(10px)",
      y: -20,
      opacity: 0,
    },
  };

  const currentPrice = 37;
  const originalPrice = 97;

  const features = [
    "Acesso completo aos bastidores",
    "Conteúdo sem censura ou cortes",
    "Visão detalhada da trajetória política",
    "Fatos inéditos sobre a presidência",
    "Bônus: Audiobook completo",
    "Bônus: Mapa Mental Estratégico",
    "Garantia incondicional de 7 dias",
  ];

  return (
    <section className="py-24 relative overflow-hidden bg-background" ref={pricingRef}>
      <div
        className="absolute inset-0 z-0 opacity-20 pointer-events-none"
        style={{
          background: "radial-gradient(125% 125% at 50% 90%, hsla(var(--background)) 40%, hsla(var(--primary)) 100%)",
        }}
      />
      
      <Container className="relative z-10">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <TimelineContent
            as="div"
            animationNum={0}
            timelineRef={pricingRef}
            customVariants={revealVariants}
            className="flex items-center justify-center mb-6"
          >
            <Zap className="h-6 w-6 text-primary fill-primary mr-2" />
            <span className="text-primary font-bold tracking-widest uppercase text-sm">Oferta de Lançamento</span>
          </TimelineContent>

          <h2 className="md:text-6xl text-4xl font-bold mb-6 leading-tight">
            <VerticalCutReveal
              splitBy="words"
              staggerDuration={0.15}
              staggerFrom="first"
              reverse={true}
              containerClassName="justify-center"
              transition={{
                type: "spring",
                stiffness: 250,
                damping: 40,
                delay: 0.4,
              }}
            >
              Comece sua descoberta hoje
            </VerticalCutReveal>
          </h2>

          <TimelineContent
            as="p"
            animationNum={1}
            timelineRef={pricingRef}
            customVariants={revealVariants}
            className="text-xl text-muted-foreground"
          >
            Tenha acesso imediato à história que poucos conhecem por um valor simbólico.
          </TimelineContent>
        </div>

        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div className="space-y-8">
              <TimelineContent
                as="h3"
                animationNum={2}
                timelineRef={pricingRef}
                customVariants={revealVariants}
                className="text-3xl font-bold"
              >
                O que você terá acesso:
              </TimelineContent>

              <div className="grid gap-4">
                {features.map((feature, index) => (
                  <TimelineContent
                    key={index}
                    as="div"
                    animationNum={3 + index}
                    timelineRef={pricingRef}
                    customVariants={timelineVaraints}
                    className="flex items-center p-4 rounded-xl bg-muted/30 border border-white/5"
                  >
                    <div className="w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center mr-4 border border-primary/30">
                      <CheckCheck className="h-5 w-5 text-primary" />
                    </div>
                    <span className="text-lg font-medium">{feature}</span>
                  </TimelineContent>
                ))}
              </div>
            </div>

            <div className="bg-card border-2 border-primary/30 rounded-[2rem] p-8 md:p-12 space-y-10 cinematic-glow relative overflow-hidden">
               <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 blur-3xl -z-10" />
               
               <div className="space-y-6 text-center lg:text-left">
                  <TimelineContent
                    as="div"
                    animationNum={3}
                    timelineRef={pricingRef}
                    customVariants={revealVariants}
                  >
                    <h4 className="text-2xl font-bold mb-2 uppercase tracking-tighter">Pagamento Único</h4>
                    <p className="text-muted-foreground">Acesso vitalício ao material digital e bônus.</p>
                  </TimelineContent>

                  <TimelineContent
                    as="div"
                    animationNum={5}
                    timelineRef={pricingRef}
                    customVariants={revealVariants}
                    className="flex flex-col items-center lg:items-start"
                  >
                    <div className="text-muted-foreground line-through text-2xl mb-1">R$ {originalPrice},00</div>
                    <div className="flex items-baseline gap-2">
                      <span className="text-4xl font-bold text-foreground">R$</span>
                      <NumberFlow
                        value={currentPrice}
                        className="text-8xl font-bold text-primary font-headline"
                        format={{ style: 'decimal', minimumFractionDigits: 2 }}
                      />
                    </div>
                  </TimelineContent>

                  <TimelineContent
                    as="div"
                    animationNum={6}
                    timelineRef={pricingRef}
                    customVariants={revealVariants}
                    className="w-full"
                  >
                    <a 
                      href="https://pay.kirvano.com/84822f23-9492-4b99-b9e6-b16b72aad00e"
                      className="flex items-center justify-center text-primary-foreground text-2xl font-bold h-20 w-full rounded-2xl border-4 shadow-sm shadow-primary border-primary bg-gradient-to-t from-primary via-primary/90 to-primary hover:scale-[1.02] transition-transform active:scale-95 text-center"
                    >
                      QUERO ACESSAR AGORA
                    </a>
                  </TimelineContent>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-6 text-sm text-muted-foreground">
                    <div className="flex items-center justify-center lg:justify-start gap-2">
                      <Lock className="w-4 h-4 text-primary" />
                      <span>Compra Segura</span>
                    </div>
                    <div className="flex items-center justify-center lg:justify-start gap-2">
                      <Smartphone className="w-4 h-4 text-primary" />
                      <span>Acesso Imediato</span>
                    </div>
                    <div className="flex items-center justify-center lg:justify-start gap-2">
                      <ShieldCheck className="w-4 h-4 text-primary" />
                      <span>7 Dias de Garantia</span>
                    </div>
                  </div>
               </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
