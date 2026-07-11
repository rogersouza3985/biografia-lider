
"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { ChevronRight, ShieldCheck, FileText, PlayCircle, Eye } from "lucide-react";

export function Hero() {

  return (
    <section className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden brazil-texture">
      <Container className="relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div className="flex flex-col space-y-8 order-2 lg:order-1 text-center lg:text-left">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-bold tracking-wider uppercase mx-auto lg:mx-0">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                </span>
                Acesso Exclusivo Liberado
              </div>
              
              <h1 className="font-headline text-5xl md:text-7xl lg:text-8xl font-bold leading-[1.1]">
                A verdadeira <span className="text-primary italic">história</span>
                <br />
                <span className="text-gradient">a mídia esconde de todos.</span>
              </h1>
              
              <p className="text-xl md:text-2xl text-muted-foreground max-w-xl mx-auto lg:mx-0 leading-relaxed">
                A biografia definitiva que quebra o silêncio sobre os bastidores do poder no Brasil.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button 
                asChild
                size="lg" 
                className="bg-primary hover:bg-primary/90 text-primary-foreground font-extrabold text-xl h-20 px-10 rounded-2xl cinematic-glow group transition-all transform hover:scale-105 active:scale-95 shadow-xl shadow-primary/20"
              >
                <a href="https://pay.kirvano.com/84822f23-9492-4b99-b9e6-b16b72aad00e">
                  VER A HISTÓRIA
                  <ChevronRight className="ml-2 w-6 h-6 group-hover:translate-x-1 transition-transform" />
                </a>
              </Button>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-8 border-t border-white/5">
              <div className="flex flex-col items-center lg:items-start gap-2">
                <ShieldCheck className="w-5 h-5 text-primary" />
                <span className="text-[10px] md:text-xs font-bold uppercase tracking-tighter text-muted-foreground">Acesso Total</span>
              </div>
              <div className="flex flex-col items-center lg:items-start gap-2">
                <FileText className="w-5 h-5 text-primary" />
                <span className="text-[10px] md:text-xs font-bold uppercase tracking-tighter text-muted-foreground">Documentos</span>
              </div>
              <div className="flex flex-col items-center lg:items-start gap-2">
                <PlayCircle className="w-5 h-5 text-primary" />
                <span className="text-[10px] md:text-xs font-bold uppercase tracking-tighter text-muted-foreground">Vídeos</span>
              </div>
              <div className="flex flex-col items-center lg:items-start gap-2">
                <Eye className="w-5 h-5 text-primary" />
                <span className="text-[10px] md:text-xs font-bold uppercase tracking-tighter text-muted-foreground">Revelações</span>
              </div>
            </div>
          </div>

          <div className="relative order-1 lg:order-2 flex justify-center items-center">
            <div className="relative w-full aspect-[3/4] max-w-lg lg:max-w-xl">
              <div className="absolute inset-0 bg-primary/30 blur-[120px] rounded-full animate-pulse opacity-50" />
              <div className="relative z-10 w-full h-full rounded-[2.5rem] overflow-hidden border-4 border-white/10 cinematic-glow shadow-[0_0_80px_-15px_rgba(229,182,31,0.4)] transform hover:rotate-2 transition-all duration-700">
                  <Image
                    src="/capa.jpg"
                    alt="Capa do Livro"
                    fill
                    className="object-cover"
                    priority
                  />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-60" />
                <div className="absolute top-6 left-6 px-4 py-2 bg-black/60 backdrop-blur-md rounded-lg border border-white/10">
                  <span className="text-[10px] font-bold tracking-widest text-primary uppercase">E-BOOK COMPLETO</span>
                </div>
              </div>
              <div className="absolute -bottom-8 -right-8 w-40 h-40 bg-secondary/20 blur-3xl -z-10" />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
