
import { Container } from "@/components/ui/container";

export function Footer() {
  return (
    <footer className="py-12 border-t border-white/5 bg-background">
      <Container>
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 text-center md:text-left">
          <div className="space-y-2">
            <div className="font-headline font-bold text-2xl text-gradient">Líder Revelado</div>
            <p className="text-sm text-muted-foreground max-w-xs">
              Uma biografia independente focada na verdade dos bastidores.
            </p>
          </div>
          
          <div className="text-sm text-muted-foreground space-y-1">
            <p>© 2024 Líder Revelado. Todos os direitos reservados.</p>
            <p className="flex justify-center md:justify-end gap-4">
              <a href="#" className="hover:text-primary transition-colors">Termos de Uso</a>
              <a href="#" className="hover:text-primary transition-colors">Privacidade</a>
            </p>
          </div>
        </div>
      </Container>
    </footer>
  );
}
