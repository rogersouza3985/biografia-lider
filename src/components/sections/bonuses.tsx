
"use client";

import Image from "next/image";
import { Container } from "@/components/ui/container";
import { Card, CardContent } from "@/components/ui/card";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Gift } from "lucide-react";

export function BonusesSection() {
  const bonuses = [
    { 
      title: "Audiobook Completo", 
      id: "bonus-audiobook", 
      tag: "OUÇA EM QUALQUER LUGAR" 
    },
    { 
      title: "Mapa Mental Estratégico", 
      id: "bonus-mindmap", 
      tag: "MEMORIZAÇÃO RÁPIDA" 
    },
    { 
      title: "Linha do Tempo PDF", 
      id: "bonus-timeline", 
      tag: "GUIA DE REFERÊNCIA" 
    },
  ];

  return (
    <section className="py-24 reveal-on-scroll">
      <Container>
        <div className="flex flex-col md:flex-row items-center justify-between mb-16 gap-6">
          <div className="space-y-2 text-center md:text-left">
            <h2 className="font-headline text-4xl font-bold">Bônus Exclusivos</h2>
            <p className="text-muted-foreground">Presentes especiais para quem agir hoje.</p>
          </div>
          <div className="flex items-center gap-2 bg-primary/20 px-6 py-3 rounded-full border border-primary/30 text-primary font-bold">
            <Gift className="w-6 h-6" />
            VÁLIDO POR TEMPO LIMITADO
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {bonuses.map((bonus, i) => {
            const img = PlaceHolderImages.find(p => p.id === bonus.id);
            return (
              <Card key={i} className="overflow-hidden bg-muted/30 border-white/5 hover:border-primary/50 transition-all group">
                <div className="relative h-48 w-full overflow-hidden">
                  <Image
                    src={img?.imageUrl || ""}
                    alt={bonus.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                    data-ai-hint={img?.imageHint}
                  />
                  <div className="absolute top-4 right-4 px-3 py-1 bg-background/80 backdrop-blur-md rounded-full text-[10px] font-bold text-primary">
                    {bonus.tag}
                  </div>
                </div>
                <CardContent className="p-6">
                  <h4 className="text-xl font-bold mb-2">{bonus.title}</h4>
                  <div className="text-primary font-bold text-sm">R$ 0,00 (INCLUSO)</div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
