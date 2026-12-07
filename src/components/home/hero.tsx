import Link from "next/link"
import { ChevronRight } from "lucide-react"

export function Hero() {
  return (
    <section className="relative overflow-hidden py-24 md:py-36">

      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,69,58,0.18),transparent_60%)]" />

      <div className="relative max-w-5xl mx-auto px-5 text-center">

        <p className="text-red-500 font-semibold text-lg md:text-xl mb-3">
          Xtreinos mobile oficial
        </p>

        <h1 className="text-5xl md:text-8xl font-semibold tracking-tight leading-[1.05]">
          Devils Mobile League.
        </h1>

        <p className="text-zinc-400 text-xl md:text-2xl max-w-2xl mx-auto mt-6 leading-snug">
          Campeonato competitivo mobile em formato Battle Royale Squad
          com as melhores equipes da comunidade.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8 mt-10">

          <Link
            href="/inscricoes"
            className="bg-red-600 hover:bg-red-700 transition-colors px-6 py-3 rounded-full font-medium text-[17px] w-full sm:w-auto"
          >
            Inscrever equipe
          </Link>

          <Link
            href="/devils/classificacao"
            className="inline-flex items-center gap-1 text-red-500 hover:underline underline-offset-4 font-medium text-[17px]"
          >
            Ver classificação <ChevronRight size={18} />
          </Link>

        </div>

      </div>
    </section>
  )
}
