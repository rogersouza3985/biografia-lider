
"use client";

import { Container } from "@/components/ui/container";

export function TimelineSection() {
  const events = [
    { year: "1955", title: "Nascimento", desc: "Glicério, SP" },
    { year: "1973", title: "AMAN", desc: "Início da vida militar" },
    { year: "1988", title: "Política", desc: "Primeiro mandato (Vereador)" },
    { year: "2018", title: "Vitória", desc: "Eleito Presidente do Brasil" },
    { year: "2022+", title: "Legado", desc: "Movimento Conservador" },
  ];

  return (
    <section className="py-24 overflow-hidden reveal-on-scroll">
      <Container>
        <div className="text-center mb-20">
          <h2 className="font-headline text-4xl font-bold mb-4">A Jornada do Tempo</h2>
          <p className="text-muted-foreground">Siga os marcos fundamentais de uma trajetória única.</p>
        </div>

        <div className="relative py-12">
          {/* Timeline Line */}
          <div className="absolute top-1/2 left-0 w-full h-1 bg-primary/20 -translate-y-1/2 hidden md:block" />
          
          <div className="grid grid-cols-1 md:grid-cols-5 gap-12 relative">
            {events.map((event, i) => (
              <div key={i} className="relative flex flex-col items-center group">
                {/* Year Bubble */}
                <div className="w-20 h-20 rounded-full bg-background border-4 border-primary/20 group-hover:border-primary flex items-center justify-center text-primary font-bold text-xl mb-6 transition-all relative z-10 cinematic-glow group-hover:scale-110">
                  {event.year}
                </div>
                
                <div className="text-center space-y-2">
                  <h4 className="text-xl font-bold text-gradient">{event.title}</h4>
                  <p className="text-sm text-muted-foreground">{event.desc}</p>
                </div>

                {/* Vertical Line for Mobile */}
                {i < events.length - 1 && (
                  <div className="absolute top-20 bottom-[-48px] left-1/2 w-0.5 bg-primary/20 md:hidden" />
                )}
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
