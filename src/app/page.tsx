import Link from "next/link"
import { ChevronRight } from "lucide-react"

import { leagueIds, leagues } from "@/lib/points"

const descriptions: Record<string, string> = {
  devils: "Liga de xtreinos Battle Royale Squad com as equipes da comunidade.",
  ugd: "Xtreinos e scrims do clã Underground.",
}

const linkClass = "inline-flex items-center gap-0.5 text-red-500 hover:underline underline-offset-4"

export default function CentralHomePage() {
  return (
    <section className="relative overflow-hidden py-24 md:py-32">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,69,58,0.18),transparent_60%)]" />

      <div className="relative max-w-5xl mx-auto px-5">
        <h1 className="text-5xl md:text-7xl font-semibold tracking-tight text-center leading-[1.05]">
          Central de Xtreinos.
        </h1>

        <p className="text-zinc-400 text-xl md:text-2xl text-center mt-5">
          Classificação, rankings e jogadores das ligas em um só lugar.
        </p>

        <div className="grid md:grid-cols-2 gap-5 mt-16">
          {leagueIds.map((id) => (
            <div key={id} className="rounded-3xl bg-zinc-900 p-8 md:p-10 transition-transform duration-300 hover:scale-[1.01]">
              <h2 className="text-3xl font-semibold tracking-tight">{leagues[id].name}</h2>
              <p className="text-zinc-400 text-lg mt-2">{descriptions[id]}</p>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-3 mt-8 text-[17px]">
                <Link href={`/${id}`} className="bg-red-600 hover:bg-red-700 transition-colors px-5 py-2 rounded-full font-medium">Ver liga</Link>
                <Link href={`/${id}/classificacao`} className={linkClass}>Classificação <ChevronRight size={16} /></Link>
                <Link href={`/${id}/jogadores`} className={linkClass}>Jogadores <ChevronRight size={16} /></Link>
                {id === "ugd" && (
                  <Link href="/scrims" className={linkClass}>Scrims <ChevronRight size={16} /></Link>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
