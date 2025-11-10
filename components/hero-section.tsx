import { Play } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative flex min-h-[50vh] md:min-h-[60vh] items-center justify-center overflow-hidden px-4 py-12 md:py-16">
      <div className="absolute inset-0 bg-gradient-to-b from-primary/10 via-background to-background" />

      <div className="relative z-10 mx-auto max-w-4xl text-center">
        <div className="mb-4 md:mb-6 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 md:px-4 py-1.5 md:py-2 text-xs md:text-sm text-primary">
          <Play className="h-3 w-3 md:h-4 md:w-4" />
          <span>Novo</span>
        </div>

        <h1 className="mb-4 md:mb-6 text-balance font-sans text-2xl md:text-4xl lg:text-6xl font-bold leading-tight tracking-tight text-foreground px-2">
          TESTE GRÁTIS: Receba Seu Acesso Imediato no WhatsApp Agora!
        </h1>

        <p className="mx-auto mb-6 md:mb-8 max-w-2xl text-pretty text-sm md:text-base lg:text-lg leading-relaxed text-muted-foreground px-4">
          Junte-se a mais de 1.000 Clientes Satisfeitos em todo o Brasil!
        </p>
      </div>
    </section>
  )
}
