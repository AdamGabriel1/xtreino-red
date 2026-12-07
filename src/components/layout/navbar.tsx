"use client"

import Link from "next/link"
import { Menu, X } from "lucide-react"
import { useParams, usePathname } from "next/navigation"
import { useState } from "react"

import { leagueIds, leagues, type LeagueId } from "@/lib/points"

const linkClass = "text-zinc-300 hover:text-white transition-colors"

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
      <Link href="/" className={linkClass}>Home</Link>
      <Link href={`/${liga}`} className={linkClass}>Liga</Link>
      <Link href="/inscricoes" className={linkClass}>Inscrições</Link>
      <Link href={`/${liga}/classificacao`} className={linkClass}>Classificação</Link>
      <Link href={`/${liga}/ranking-geral`} className={linkClass}>Ranking geral</Link>
      <Link href={`/${liga}/jogadores`} className={linkClass}>Jogadores</Link>
      {liga === "ugd" && <Link href="/scrims" className={linkClass}>Scrims</Link>}
      {/* Controle segmentado no estilo iOS para trocar de liga */}
      <span className="inline-flex self-start md:self-auto rounded-full bg-zinc-800/80 p-0.5">
        {leagueIds.map((id) => (
          <Link
            key={id}
            href={section ? `/${id}/${section}` : `/${id}`}
            aria-current={id === liga ? "page" : undefined}
            className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
              id === liga ? "bg-zinc-600 text-white shadow-sm" : "text-zinc-400 hover:text-white"
            }`}
          >
            {leagues[id].name}
          </Link>
        ))}
      </span>
    </>
  )

  return (
    <header className="border-b border-white/10 bg-black/70 backdrop-blur-xl backdrop-saturate-150 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-5 h-12 flex items-center justify-between">

        <Link
          href="/"
          className="font-semibold tracking-tight text-[15px] text-zinc-100"
        >
          Central de Xtreinos
        </Link>

        <nav className="hidden md:flex items-center gap-7 text-xs">
          {links}
        </nav>

        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-zinc-300 hover:text-white"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-white/10 bg-black/90 backdrop-blur-xl">
          <div className="flex flex-col px-5 py-4 gap-4 text-lg font-semibold tracking-tight">
            {links}
          </div>
        </div>
      )}
    </header>
  )
}
