import { MessageCircle } from "lucide-react"

export function Footer() {
  return (
    <footer className="border-t border-border/50 bg-card/30 px-4 py-8 md:py-12">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col items-center justify-center gap-4 text-center">
          <div className="flex items-center gap-2 text-primary">
            <MessageCircle className="h-5 w-5 md:h-6 md:w-6" />
            <span className="text-sm md:text-base font-semibold">WhatsApp</span>
          </div>

          <div className="max-w-3xl space-y-2">
            <p className="text-sm md:text-base font-medium text-foreground">teste grátis agora mesmo</p>
            <p className="text-xs md:text-sm leading-relaxed text-muted-foreground px-4">
              Nota: Custos de aplicativo variam por dispositivo e são parcialmente cobertos por nós, dependendo do
              Plano. Fale conosco no WhatsApp para o valor final exato!
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
