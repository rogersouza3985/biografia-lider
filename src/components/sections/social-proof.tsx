
"use client";

import { useEffect, useState, useRef } from "react";
import { Container } from "@/components/ui/container";
import { Users } from "lucide-react";

export function SocialProofSection() {
  const [count, setCount] = useState(0);
  const sectionRef = useRef<HTMLDivElement>(null);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && !hasAnimated) {
        setHasAnimated(true);
        let current = 0;
        const target = 5000;
        const duration = 2000;
        const step = target / (duration / 16);
        
        const timer = setInterval(() => {
          current += step;
          if (current >= target) {
            setCount(target);
            clearInterval(timer);
          } else {
            setCount(Math.floor(current));
          }
        }, 16);
      }
    });

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }
    return () => observer.disconnect();
  }, [hasAnimated]);

  return (
    <section ref={sectionRef} className="py-20 bg-primary/5 border-y border-white/5 reveal-on-scroll">
      <Container>
        <div className="flex flex-col items-center text-center space-y-6">
          <div className="p-5 rounded-full bg-primary/10 text-primary">
            <Users className="w-12 h-12" />
          </div>
          <div className="space-y-2">
            <div className="text-6xl md:text-8xl font-headline font-bold text-gradient">
              +{count.toLocaleString()}
            </div>
            <p className="text-2xl font-medium text-muted-foreground">Pessoas já acessaram a verdade</p>
          </div>
        </div>
      </Container>
    </section>
  );
}
