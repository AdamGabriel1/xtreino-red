"use client"

import Link from "next/link"
import { Menu } from "lucide-react"
import { useParams, usePathname } from "next/navigation"
import { useState } from "react"

import { leagueIds, leagues, type LeagueId } from "@/lib/points"

export function Navbar() {
  const [open, setOpen] = useState(false)

  const pathname = usePathname()
  const params = useParams<{ liga?: LeagueId }>()
  // Scrims só existem no UGD; fora das rotas de liga, o padrão é a Devils.
  const liga = params.liga ?? (pathname.startsWith("/scrims") ? "ugd" : "devils")

  // Troca de liga: mantém a mesma seção (classificação, jogadores...).
  // Páginas de time/jogador podem não existir na outra liga: nelas volta para a classificação.
  const segments = pathname.split("/").filter(Boolean)
  const section = !params.liga ? "classificacao" : segments.length === 1 ? "" : segments.length === 2 ? segments[1] : "classificacao"

  const links = (
    <>
      <Link href="/">Home</Link>
      <Link href={`/${liga}`}>Liga</Link>
      <Link href="/inscricoes">Inscrições</Link>
      <Link href={`/${liga}/classificacao`}>Classificação</Link>
      <Link href={`/${liga}/ranking-geral`}>Ranking Geral</Link>
      <Link href={`/${liga}/jogadores`}>Jogadores</Link>
      {liga === "ugd" && <Link href="/scrims">Scrims</Link>}
      <span className="flex gap-2">
        {leagueIds.map((id) => (
          <Link
            key={id}
            href={section ? `/${id}/${section}` : `/${id}`}
            aria-current={id === liga ? "page" : undefined}
            className={`px-2 py-1 rounded border text-xs font-bold ${
              id === liga ? "border-red-600 text-red-500" : "border-zinc-700 text-zinc-400"
            }`}
          >
            {leagues[id].name}
          </Link>
        ))}
      </span>
    </>
  )

  return (
    <header className="border-b border-zinc-800 bg-black/80 backdrop-blur sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">

        <Link
          href="/"
          className="font-black text-red-600 text-xl"
        >
          CENTRAL DE XTREINOS
        </Link>

        <nav className="hidden md:flex items-center gap-6 text-sm">
          {links}
        </nav>

        <button
          onClick={() => setOpen(!open)}
          className="md:hidden"
          aria-label="Abrir menu"
        >
          <Menu />
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-zinc-800 bg-black">
          <div className="flex flex-col p-4 gap-4">
            {links}
          </div>
        </div>
      )}
    </header>
  )
}
