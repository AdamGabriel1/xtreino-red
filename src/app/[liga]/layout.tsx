import { leagueIds } from "@/lib/points"

export function generateStaticParams() {
  return leagueIds.map((liga) => ({ liga }))
}

export default function LeagueLayout({ children }: { children: React.ReactNode }) {
  return children
}
