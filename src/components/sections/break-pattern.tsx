
"use client";

import { Container } from "@/components/ui/container";

export function BreakPattern() {
  return (
    <section className="py-24 bg-card reveal-on-scroll">
      <Container>
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <h2 className="font-headline text-4xl md:text-6xl font-bold italic text-muted-foreground/50">
            &ldquo;Você viu as notícias...&rdquo;
          </h2>
          <p className="font-headline text-5xl md:text-8xl font-bold text-primary">
            ...mas não viu tudo.
          </p>
        </div>
      </Container>
    </section>
  );
}
