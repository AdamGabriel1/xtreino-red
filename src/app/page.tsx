import Link from "next/link"

import { leagueIds, leagues } from "@/lib/points"

const descriptions: Record<string, string> = {
  devils: "Liga de xtreinos Battle Royale Squad com as equipes da comunidade.",
  ugd: "Xtreinos e scrims do clã Underground.",
}

export default function CentralHomePage() {
  return (
    <section className="relative overflow-hidden py-24 md:py-32">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(220,38,38,0.25),transparent_60%)]" />

      <div className="relative max-w-5xl mx-auto px-4">
        <h1 className="text-5xl md:text-7xl font-black text-center leading-none">
          <span className="text-red-600 block">CENTRAL</span>
          <span className="block">DE XTREINOS</span>
        </h1>

        <p className="text-zinc-400 text-lg text-center mt-6">
          Classificação, rankings e jogadores das ligas em um só lugar.
        </p>

        <div className="grid md:grid-cols-2 gap-6 mt-14">
          {leagueIds.map((id) => (
            <div key={id} className="rounded-2xl border border-zinc-800 bg-zinc-950 p-8">
              <h2 className="text-2xl font-black">{leagues[id].name}</h2>
              <p className="text-zinc-400 mt-2">{descriptions[id]}</p>

              <div className="flex flex-wrap gap-3 mt-6 text-sm font-bold">
                <Link href={`/${id}`} className="bg-red-600 hover:bg-red-700 transition px-4 py-2 rounded-lg">Ver liga</Link>
                <Link href={`/${id}/classificacao`} className="border border-zinc-700 hover:border-zinc-500 transition px-4 py-2 rounded-lg">Classificação</Link>
                <Link href={`/${id}/jogadores`} className="border border-zinc-700 hover:border-zinc-500 transition px-4 py-2 rounded-lg">Jogadores</Link>
                {id === "ugd" && (
                  <Link href="/scrims" className="border border-zinc-700 hover:border-zinc-500 transition px-4 py-2 rounded-lg">Scrims</Link>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
