"use client"

export function ContentAvailable() {
  return (
    <section className="py-8 md:py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-2xl md:text-3xl font-bold text-center mb-8 md:mb-10 text-white">Conteúdos Disponíveis</h2>

        {/* ========================================
            PLATAFORMAS DE STREAMING
            Para adicionar/remover plataformas, edite os itens abaixo
            ======================================== */}
        <div className="mb-8">
          <h3 className="text-lg md:text-xl font-semibold text-purple-300 mb-4 text-center">
            Plataformas de Streaming
          </h3>
          <div className="flex flex-wrap justify-center gap-3 md:gap-4">
            {/* Netflix - Adicionada logo real */}
            <div className="group relative bg-white/5 backdrop-blur-sm rounded-lg p-3 md:p-4 border border-white/10 hover:border-purple-500/50 transition-all duration-300 hover:scale-105 hover:bg-white/10 w-20 h-20 md:w-24 md:h-24 flex items-center justify-center">
              <img
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Netflix-M8G1usa8Iyp51oJZm0DeTzqam2m7Nl.png"
                alt="Netflix"
                className="w-12 h-12 md:w-14 md:h-14 object-contain opacity-80 group-hover:opacity-100 transition-opacity"
              />
            </div>

            {/* Apple TV */}
            <div className="group relative bg-white/5 backdrop-blur-sm rounded-lg p-3 md:p-4 border border-white/10 hover:border-purple-500/50 transition-all duration-300 hover:scale-105 hover:bg-white/10 w-20 h-20 md:w-24 md:h-24 flex items-center justify-center">
              <img
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Apple%20TV-WLnLGfoJNRgY9fdbRhNn2l6chUxxXz.png"
                alt="Apple TV"
                className="w-12 h-12 md:w-14 md:h-14 object-contain opacity-80 group-hover:opacity-100 transition-opacity"
              />
            </div>

            {/* Prime Video - Adicionada logo real */}
            <div className="group relative bg-white/5 backdrop-blur-sm rounded-lg p-3 md:p-4 border border-white/10 hover:border-purple-500/50 transition-all duration-300 hover:scale-105 hover:bg-white/10 w-20 h-20 md:w-24 md:h-24 flex items-center justify-center">
              <img
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/prime%20video-19MfdFomEYsfA5q7MdXOTxjpgn6dGD.png"
                alt="Prime Video"
                className="w-12 h-12 md:w-14 md:h-14 object-contain opacity-80 group-hover:opacity-100 transition-opacity"
              />
            </div>

            {/* Disney+ */}
            <div className="group relative bg-white/5 backdrop-blur-sm rounded-lg p-3 md:p-4 border border-white/10 hover:border-purple-500/50 transition-all duration-300 hover:scale-105 hover:bg-white/10 w-20 h-20 md:w-24 md:h-24 flex items-center justify-center">
              <img
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Disney%2B-Pg6uQtyRYbq8VbMzxcbuTKTkFkjVKL.png"
                alt="Disney+"
                className="w-12 h-12 md:w-14 md:h-14 object-contain opacity-80 group-hover:opacity-100 transition-opacity"
              />
            </div>

            {/* Globoplay */}
            <div className="group relative bg-white/5 backdrop-blur-sm rounded-lg p-3 md:p-4 border border-white/10 hover:border-purple-500/50 transition-all duration-300 hover:scale-105 hover:bg-white/10 w-20 h-20 md:w-24 md:h-24 flex items-center justify-center">
              <img
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Globo%20Play-xXzi01QFP3ab277QwH4DwX05kjYX0z.png"
                alt="Globoplay"
                className="w-12 h-12 md:w-14 md:h-14 object-contain opacity-80 group-hover:opacity-100 transition-opacity"
              />
            </div>

            {/* Max */}
            <div className="group relative bg-white/5 backdrop-blur-sm rounded-lg p-3 md:p-4 border border-white/10 hover:border-purple-500/50 transition-all duration-300 hover:scale-105 hover:bg-white/10 w-20 h-20 md:w-24 md:h-24 flex items-center justify-center">
              <img
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Max-QOxcdufu2eR1NTWj95qzzW5WA9a3v4.png"
                alt="Max"
                className="w-12 h-12 md:w-14 md:h-14 object-contain opacity-80 group-hover:opacity-100 transition-opacity"
              />
            </div>

            {/* Paramount+ - Adicionada logo real */}
            <div className="group relative bg-white/5 backdrop-blur-sm rounded-lg p-3 md:p-4 border border-white/10 hover:border-purple-500/50 transition-all duration-300 hover:scale-105 hover:bg-white/10 w-20 h-20 md:w-24 md:h-24 flex items-center justify-center">
              <img
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Paramount%2B-hE1hLMKbKYbmz8uHuHcHXpYuBUCUHZ.png"
                alt="Paramount+"
                className="w-12 h-12 md:w-14 md:h-14 object-contain opacity-80 group-hover:opacity-100 transition-opacity"
              />
            </div>
          </div>
        </div>

        {/* ========================================
            CANAIS AO VIVO
            Para adicionar/remover canais, edite os itens abaixo
            ======================================== */}
        <div className="mb-8">
          <h3 className="text-lg md:text-xl font-semibold text-purple-300 mb-4 text-center">Canais Ao Vivo</h3>
          <div className="flex flex-wrap justify-center gap-3 md:gap-4">
            {/* Globo */}
            <div className="group relative bg-white/5 backdrop-blur-sm rounded-lg p-3 md:p-4 border border-white/10 hover:border-purple-500/50 transition-all duration-300 hover:scale-105 hover:bg-white/10 w-20 h-20 md:w-24 md:h-24 flex items-center justify-center">
              <img
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Globo-RpwCvIYIpGh9an0XWAHDcAGLDqBqWP.png"
                alt="Globo"
                className="w-12 h-12 md:w-14 md:h-14 object-contain opacity-80 group-hover:opacity-100 transition-opacity"
              />
            </div>

            {/* SBT - Adicionada logo real */}
            <div className="group relative bg-white/5 backdrop-blur-sm rounded-lg p-3 md:p-4 border border-white/10 hover:border-purple-500/50 transition-all duration-300 hover:scale-105 hover:bg-white/10 w-20 h-20 md:w-24 md:h-24 flex items-center justify-center">
              <img
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/SBT-sQWbvN8jQcrMYt0NdObWhktDT4XTZ6.png"
                alt="SBT"
                className="w-12 h-12 md:w-14 md:h-14 object-contain opacity-80 group-hover:opacity-100 transition-opacity"
              />
            </div>

            {/* ESPN */}
            <div className="group relative bg-white/5 backdrop-blur-sm rounded-lg p-3 md:p-4 border border-white/10 hover:border-purple-500/50 transition-all duration-300 hover:scale-105 hover:bg-white/10 w-20 h-20 md:w-24 md:h-24 flex items-center justify-center">
              <img
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/ESPN-0FrmBI2zyWw0puKBkhfngDFQhj407g.png"
                alt="ESPN"
                className="w-12 h-12 md:w-14 md:h-14 object-contain opacity-80 group-hover:opacity-100 transition-opacity"
              />
            </div>

            {/* TNT - Adicionado SVG do TNT */}
            <div className="group relative bg-white/5 backdrop-blur-sm rounded-lg p-3 md:p-4 border border-white/10 hover:border-purple-500/50 transition-all duration-300 hover:scale-105 hover:bg-white/10 w-20 h-20 md:w-24 md:h-24 flex items-center justify-center">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 1000 999.839"
                className="w-12 h-12 md:w-14 md:h-14 opacity-80 group-hover:opacity-100 transition-opacity fill-white"
              >
                <path d="m1e3 499.85c0 276.09-223.89 499.99-500.01 499.99-276.15 0-499.99-223.89-499.99-499.99 0-26.081 1.984-51.683 5.858-76.659h106.77v295.43h101.29v-295.43h113.47v295.43h96.763v-220.24h2.077l128.85 192.9c12.82 20.344 24.63 27.346 49.26 27.346h66.515v-295.44h113.84v295.43h99.625v-295.43h109.78c3.88 24.98 5.9 50.58 5.9 76.66z" />
                <path d="m323.88 350.64h98.016c24.677 0 36.992 6.941 49.308 27.306l101.22 157.65h3.504v-184.96h401.19c-63.47-203.18-253.13-350.64-477.27-350.64-224.12 0-413.83 147.46-477.3 350.64h301.33" />
              </svg>
            </div>

            {/* Caze TV */}
            <div className="group relative bg-white/5 backdrop-blur-sm rounded-lg p-3 md:p-4 border border-white/10 hover:border-purple-500/50 transition-all duration-300 hover:scale-105 hover:bg-white/10 w-20 h-20 md:w-24 md:h-24 flex items-center justify-center">
              <img
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Caze%20TV-LW0EzTeIAoMm5CX8f7iQ30venCT9k2.png"
                alt="Caze TV"
                className="w-12 h-12 md:w-14 md:h-14 object-contain opacity-80 group-hover:opacity-100 transition-opacity"
              />
            </div>
          </div>
        </div>

        {/* ========================================
            REALITY SHOWS
            Para adicionar/remover reality shows, edite os itens abaixo
            ======================================== */}
        <div className="mb-8">
          <h3 className="text-lg md:text-xl font-semibold text-purple-300 mb-4 text-center">Reality Shows</h3>
          <div className="flex flex-wrap justify-center gap-3 md:gap-4">
            {/* A Fazenda */}
            <div className="group relative bg-white/5 backdrop-blur-sm rounded-lg p-3 md:p-4 border border-white/10 hover:border-purple-500/50 transition-all duration-300 hover:scale-105 hover:bg-white/10 w-20 h-20 md:w-24 md:h-24 flex items-center justify-center">
              <img
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/A%20Fazenda-wwqi5BX1iD1PTWvcNUSJ4TJaQp7CrY.png"
                alt="A Fazenda"
                className="w-12 h-12 md:w-14 md:h-14 object-contain opacity-80 group-hover:opacity-100 transition-opacity"
              />
            </div>

            {/* BBB */}
            <div className="group relative bg-white/5 backdrop-blur-sm rounded-lg p-3 md:p-4 border border-white/10 hover:border-purple-500/50 transition-all duration-300 hover:scale-105 hover:bg-white/10 w-20 h-20 md:w-24 md:h-24 flex items-center justify-center">
              <img
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/BBB-kVn8MnYMfj8pfBttWHHuVGqhE8AkV6.png"
                alt="BBB"
                className="w-12 h-12 md:w-14 md:h-14 object-contain opacity-80 group-hover:opacity-100 transition-opacity"
              />
            </div>

            {/* Power Couple Brasil - Adicionada logo real */}
            <div className="group relative bg-white/5 backdrop-blur-sm rounded-lg p-3 md:p-4 border border-white/10 hover:border-purple-500/50 transition-all duration-300 hover:scale-105 hover:bg-white/10 w-20 h-20 md:w-24 md:h-24 flex items-center justify-center">
              <img
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Power%20Couple%20Brasil-7Ey1x99NjNqfJkyz6e4Z2Xy2pjpEwA.jpg"
                alt="Power Couple Brasil"
                className="w-12 h-12 md:w-14 md:h-14 object-contain opacity-80 group-hover:opacity-100 transition-opacity"
              />
            </div>
          </div>
        </div>

        <p className="mx-auto max-w-3xl text-pretty text-center text-sm md:text-base text-purple-200/80 mt-6">
          Esses são só alguns exemplos — você ainda encontra milhares de filmes, séries e canais ao vivo atualizados
          diariamente!
        </p>
      </div>
    </section>
  )
}
