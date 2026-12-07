// Cada liga mantém a própria tabela de pontos por colocação (decisão do Adam, dez/2026).
export const leagues = {
  devils: {
    name: "Devils Mobile League",
    points: { 1: 15, 2: 12, 3: 10, 4: 8, 5: 7, 6: 6, 7: 5, 8: 4, 9: 3, 10: 2, 11: 1 },
  },
  ugd: {
    name: "Underground",
    points: { 1: 15, 2: 12, 3: 10, 4: 9, 5: 8, 6: 7, 7: 6, 8: 5, 9: 4, 10: 3, 11: 2, 12: 1, 13: 1 },
  },
} satisfies Record<string, { name: string; points: Record<number, number> }>

export type LeagueId = keyof typeof leagues

export const leagueIds = Object.keys(leagues) as LeagueId[]

// Colocação fora da tabela vale 0.
export function placementPoints(league: LeagueId, position: number) {
  return (leagues[league].points as Record<number, number>)[position] ?? 0
}
