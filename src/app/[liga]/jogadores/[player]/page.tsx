import PlayerPageClient from "./player-page-client"

import { csvColumnValues } from "@/lib/static-params"

export async function generateStaticParams({ params }: { params: { liga: string } }) {
  return csvColumnValues(params.liga, ["jogadores.csv"], "Jogador").map((player) => ({ player }))
}

interface Props {
  params: Promise<{
    player: string
  }>
}

export default async function PlayerPage({
  params,
}: Props) {
  const resolvedParams =
    await params

  return (
    <PlayerPageClient
      playerName={decodeURIComponent(
        resolvedParams.player
      )}
    />
  )
}