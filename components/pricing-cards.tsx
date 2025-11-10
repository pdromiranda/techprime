import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Check, Tv, Users, Zap } from "lucide-react"

export function PricingCards() {
  return (
    <section className="px-4 py-12 md:py-16">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 md:mb-12 text-center">
          <h2 className="mb-2 md:mb-3 text-balance text-2xl md:text-3xl lg:text-4xl font-bold tracking-tight text-foreground">
            Escolha Seu Plano
          </h2>
          <p className="mx-auto max-w-2xl text-pretty text-sm md:text-base text-muted-foreground px-4">
            Escolha Seu Plano e Economize de R$ 50 a R$ 130/Mês!
          </p>
        </div>

        <div className="grid gap-4 md:gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {/* ========================================
              PLANO BÁSICO - 1 TELA
              Para editar preço, features ou texto do botão, modifique abaixo
              ======================================== */}
          <Card className="relative flex flex-col border-2 border-border bg-card/50 p-5 md:p-6 transition-all hover:scale-105">
            <div className="mb-4 flex items-center gap-3">
              <div className="rounded-lg bg-primary/10 p-2">
                <Tv className="h-4 w-4 md:h-5 md:w-5 text-primary" />
              </div>
              <h3 className="text-lg md:text-xl font-bold text-card-foreground">Básico</h3>
            </div>

            <div className="mb-6">
              <div className="flex items-baseline gap-1">
                {/* PREÇO DO PLANO BÁSICO - Edite aqui */}
                <span className="text-3xl md:text-4xl font-bold text-card-foreground">R$ 25,00</span>
                <span className="text-xs md:text-sm text-muted-foreground">/mês</span>
              </div>
              <p className="mt-1 text-xs md:text-sm text-muted-foreground">1 tela simultânea</p>
            </div>

            {/* FEATURES DO PLANO BÁSICO - Adicione ou remova itens aqui */}
            <ul className="mb-6 flex-1 space-y-2">
              <li className="flex items-start gap-2">
                <Check className="mt-0.5 h-3.5 w-3.5 md:h-4 md:w-4 shrink-0 text-primary" />
                <span className="text-xs md:text-sm text-card-foreground">1 tela simultânea</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="mt-0.5 h-3.5 w-3.5 md:h-4 md:w-4 shrink-0 text-primary" />
                <span className="text-xs md:text-sm text-card-foreground">Qualidade Full HD e 4K</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="mt-0.5 h-3.5 w-3.5 md:h-4 md:w-4 shrink-0 text-primary" />
                <span className="text-xs md:text-sm text-card-foreground">Acesso ilimitado ao catálogo</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="mt-0.5 h-3.5 w-3.5 md:h-4 md:w-4 shrink-0 text-primary" />
                <span className="text-xs md:text-sm text-card-foreground">Conteúdo atualizado diariamente</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="mt-0.5 h-3.5 w-3.5 md:h-4 md:w-4 shrink-0 text-primary" />
                <span className="text-xs md:text-sm text-card-foreground">Sem anúncios</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="mt-0.5 h-3.5 w-3.5 md:h-4 md:w-4 shrink-0 text-primary" />
                <span className="text-xs md:text-sm text-card-foreground">Cancele quando quiser</span>
              </li>
            </ul>

            {/* BOTÃO DO PLANO BÁSICO - Edite o texto ou adicione link aqui */}
            <Button
              size="lg"
              variant="outline"
              className="w-full font-semibold text-sm md:text-base bg-transparent"
              asChild
            >
              <a
                href="https://wa.me/5511963608764?text=Ol%C3%A1%20%F0%9F%91%8B%20tudo%20bem%3F%0AQuero%20testar%20o%20plano%20para%201%20tela%20(R%2425)%20hoje%20mesmo.%0A%0APode%20me%20enviar%20o%20passo%20a%20passo%20para%20come%C3%A7ar%20agora%3F"
                target="_blank"
                rel="noopener noreferrer"
              >
                Teste Agora
              </a>
            </Button>
          </Card>

          {/* ========================================
              PLANO PADRÃO - 2 TELAS (MAIS POPULAR)
              Para editar preço, features ou texto do botão, modifique abaixo
              ======================================== */}
          <Card className="relative flex flex-col border-2 border-primary bg-card shadow-xl shadow-primary/10 p-5 md:p-6 transition-all hover:scale-105">
            {/* Badge "Mais Popular" */}
            <div className="absolute -top-3 left-1/2 -translate-x-1/2">
              <span className="rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">
                Mais Popular
              </span>
            </div>

            <div className="mb-4 flex items-center gap-3">
              <div className="rounded-lg bg-primary/10 p-2">
                <Users className="h-4 w-4 md:h-5 md:w-5 text-primary" />
              </div>
              <h3 className="text-lg md:text-xl font-bold text-card-foreground">Padrão</h3>
            </div>

            <div className="mb-6">
              <div className="flex items-baseline gap-1">
                {/* PREÇO DO PLANO PADRÃO - Edite aqui */}
                <span className="text-3xl md:text-4xl font-bold text-card-foreground">R$ 35,00</span>
                <span className="text-xs md:text-sm text-muted-foreground">/mês</span>
              </div>
              <p className="mt-1 text-xs md:text-sm text-muted-foreground">2 telas simultâneas</p>
            </div>

            {/* FEATURES DO PLANO PADRÃO - Adicione ou remova itens aqui */}
            <ul className="mb-6 flex-1 space-y-2">
              <li className="flex items-start gap-2">
                <Check className="mt-0.5 h-3.5 w-3.5 md:h-4 md:w-4 shrink-0 text-primary" />
                <span className="text-xs md:text-sm text-card-foreground">2 telas simultâneas</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="mt-0.5 h-3.5 w-3.5 md:h-4 md:w-4 shrink-0 text-primary" />
                <span className="text-xs md:text-sm text-card-foreground">Qualidade Full HD e 4K</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="mt-0.5 h-3.5 w-3.5 md:h-4 md:w-4 shrink-0 text-primary" />
                <span className="text-xs md:text-sm text-card-foreground">Acesso ilimitado ao catálogo</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="mt-0.5 h-3.5 w-3.5 md:h-4 md:w-4 shrink-0 text-primary" />
                <span className="text-xs md:text-sm text-card-foreground">Conteúdo atualizado diariamente</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="mt-0.5 h-3.5 w-3.5 md:h-4 md:w-4 shrink-0 text-primary" />
                <span className="text-xs md:text-sm text-card-foreground">Sem anúncios</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="mt-0.5 h-3.5 w-3.5 md:h-4 md:w-4 shrink-0 text-primary" />
                <span className="text-xs md:text-sm text-card-foreground">Cancele quando quiser</span>
              </li>
            </ul>

            {/* BOTÃO DO PLANO PADRÃO - Edite o texto ou adicione link aqui */}
            <Button size="lg" variant="default" className="w-full font-semibold text-sm md:text-base" asChild>
              <a
                href="https://wa.me/5511963608764?text=Ol%C3%A1%20%F0%9F%91%8B%20tudo%20bem%3F%0AQuero%20testar%20o%20plano%20para%202%20telas%20(R%2435)%20hoje%20mesmo.%0A%0APode%20me%20enviar%20o%20passo%20a%20passo%20para%20come%C3%A7ar%20agora%3F"
                target="_blank"
                rel="noopener noreferrer"
              >
                Teste Agora
              </a>
            </Button>
          </Card>

          {/* ========================================
              PLANO PREMIUM - 3 TELAS
              Para editar preço, features ou texto do botão, modifique abaixo
              ======================================== */}
          <Card className="relative flex flex-col border-2 border-border bg-card/50 p-5 md:p-6 transition-all hover:scale-105">
            <div className="mb-4 flex items-center gap-3">
              <div className="rounded-lg bg-primary/10 p-2">
                <Zap className="h-4 w-4 md:h-5 md:w-5 text-primary" />
              </div>
              <h3 className="text-lg md:text-xl font-bold text-card-foreground">Premium</h3>
            </div>

            <div className="mb-6">
              <div className="flex items-baseline gap-1">
                {/* PREÇO DO PLANO PREMIUM - Edite aqui */}
                <span className="text-3xl md:text-4xl font-bold text-card-foreground">R$ 45,00</span>
                <span className="text-xs md:text-sm text-muted-foreground">/mês</span>
              </div>
              <p className="mt-1 text-xs md:text-sm text-muted-foreground">3 telas simultâneas</p>
            </div>

            {/* FEATURES DO PLANO PREMIUM - Adicione ou remova itens aqui */}
            <ul className="mb-6 flex-1 space-y-2">
              <li className="flex items-start gap-2">
                <Check className="mt-0.5 h-3.5 w-3.5 md:h-4 md:w-4 shrink-0 text-primary" />
                <span className="text-xs md:text-sm text-card-foreground">3 telas simultâneas</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="mt-0.5 h-3.5 w-3.5 md:h-4 md:w-4 shrink-0 text-primary" />
                <span className="text-xs md:text-sm text-card-foreground">Qualidade Full HD e 4K</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="mt-0.5 h-3.5 w-3.5 md:h-4 md:w-4 shrink-0 text-primary" />
                <span className="text-xs md:text-sm text-card-foreground">Acesso ilimitado ao catálogo</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="mt-0.5 h-3.5 w-3.5 md:h-4 md:w-4 shrink-0 text-primary" />
                <span className="text-xs md:text-sm text-card-foreground">Conteúdo atualizado diariamente</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="mt-0.5 h-3.5 w-3.5 md:h-4 md:w-4 shrink-0 text-primary" />
                <span className="text-xs md:text-sm text-card-foreground">Sem anúncios</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="mt-0.5 h-3.5 w-3.5 md:h-4 md:w-4 shrink-0 text-primary" />
                <span className="text-xs md:text-sm text-card-foreground">Cancele quando quiser</span>
              </li>
            </ul>

            {/* BOTÃO DO PLANO PREMIUM - Edite o texto ou adicione link aqui */}
            <Button
              size="lg"
              variant="outline"
              className="w-full font-semibold text-sm md:text-base bg-transparent"
              asChild
            >
              <a
                href="https://wa.me/5511963608764?text=Ol%C3%A1%20%F0%9F%91%8B%20tudo%20bem%3F%0AQuero%20testar%20o%20plano%20para%203%20telas%20(R%2445)%20hoje%20mesmo.%0A%0APode%20me%20enviar%20o%20passo%20a%20passo%20para%20come%C3%A7ar%20agora%3F"
                target="_blank"
                rel="noopener noreferrer"
              >
                Teste Agora
              </a>
            </Button>
          </Card>
        </div>
      </div>
    </section>
  )
}
