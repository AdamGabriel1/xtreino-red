import TeamPageClient from "./team-page-client"

import { csvColumnValues } from "@/lib/static-params"

export async function generateStaticParams({ params }: { params: { liga: string } }) {
  return csvColumnValues(params.liga, ["jogadores.csv", "colocacoes.csv"], "Time").map((team) => ({ team }))
}

interface Props {
  params: Promise<{
    team: string
  }>
}

export default async function TeamPage({
  params,
}: Props) {
  const resolvedParams =
    await params

  return (
    <TeamPageClient
      teamName={decodeURIComponent(
        resolvedParams.team
      )}
    />
  )
}