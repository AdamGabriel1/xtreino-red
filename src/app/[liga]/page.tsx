import { Hero } from "@/components/home/hero"
import { Rules } from "@/components/home/rules"
import { Schedules } from "@/components/home/schedules"
import { Socials } from "@/components/home/socials"
import { TeamsSection } from "@/components/home/teams"
import { TournamentFormat } from "@/components/home/format"

import Link from "next/link"

import { leagues, type LeagueId } from "@/lib/points"

export default async function LeagueHomePage({
  params,
}: {
  params: Promise<{ liga: LeagueId }>
}) {
  const { liga } = await params

  // A página de apresentação completa só existe para a Devils; a UGD mostra os atalhos.
  if (liga !== "devils") {
    return (
      <section className="max-w-7xl mx-auto px-4 py-24 text-center">
        <h1 className="text-5xl md:text-7xl font-semibold tracking-tight text-red-600">
          {leagues[liga].name}
        </h1>
        <p className="text-zinc-400 text-lg mt-6">Xtreinos e scrims do clã.</p>
        <div className="flex flex-col sm:flex-row justify-center gap-4 mt-10">
          <Link href={`/${liga}/classificacao`} className="bg-red-600 hover:bg-red-700 transition-colors px-6 py-3 rounded-full font-medium">Classificação</Link>
          <Link href={`/${liga}/ranking-geral`} className="border border-zinc-700 hover:bg-zinc-900 transition-colors px-6 py-3 rounded-full font-medium">Ranking geral</Link>
          <Link href={`/${liga}/jogadores`} className="border border-zinc-700 hover:bg-zinc-900 transition-colors px-6 py-3 rounded-full font-medium">Jogadores</Link>
          {liga === "ugd" && (
            <Link href="/scrims" className="border border-zinc-700 hover:bg-zinc-900 transition-colors px-6 py-3 rounded-full font-medium">Scrims</Link>
          )}
        </div>
      </section>
    )
  }

  return (
    <div>

      <Hero />

      <Schedules />

      <Rules />

      <TournamentFormat />

      <TeamsSection />

      <Socials />

    </div>
  )
}