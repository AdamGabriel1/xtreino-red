import scrims from "../../../public/data/ugd/scrims.json"

// Scrims 4v4 do UGD. Para adicionar uma, inclua um item em public/data/ugd/scrims.json.
type Round = { kills: number; assists: number; deaths: number; damage: number; mvp: boolean }

const sum = (rounds: Round[], key: "kills" | "assists" | "deaths" | "damage") =>
  rounds.reduce((total, round) => total + round[key], 0)

function formatDate(date: string) {
  const [year, month, day] = date.split("-")
  return `${day}/${month}/${year}`
}

export default function ScrimsPage() {
  const sorted = [...scrims].sort((a, b) => b.date.localeCompare(a.date))

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <h1 className="text-4xl font-semibold tracking-tight">Scrims</h1>
      <p className="text-zinc-400 mt-2">Confrontos 4v4 do Underground.</p>

      <div className="flex flex-col gap-10 mt-10">
        {sorted.map((scrim) => (
          <section key={`${scrim.date}-${scrim.name}`} className="rounded-2xl border border-zinc-800 bg-zinc-950 p-6">
            <p className="text-zinc-500 text-sm">{formatDate(scrim.date)}</p>
            <h2 className="text-2xl font-semibold tracking-tight mt-1">{scrim.name}</h2>
            <p className="text-red-500 font-bold mt-2">{scrim.result}</p>

            <div className="flex flex-wrap gap-2 mt-4 text-sm">
              {scrim.roundResults.map(([team1, team2], index) => (
                <span key={index} className="border border-zinc-800 rounded-lg px-3 py-1">
                  R{index + 1}: {scrim.team1Name} {team1} x {team2} {scrim.team2Name}
                </span>
              ))}
            </div>

            <div className="overflow-x-auto mt-6">
              <table className="w-full text-sm">
                <thead className="text-zinc-400 text-left">
                  <tr>
                    <th className="py-2 pr-4">Jogador</th>
                    <th className="py-2 pr-4">Time</th>
                    <th className="py-2 pr-4 text-right">Kills</th>
                    <th className="py-2 pr-4 text-right">Assist.</th>
                    <th className="py-2 pr-4 text-right">Mortes</th>
                    <th className="py-2 pr-4 text-right">Dano</th>
                    <th className="py-2 text-right">MVPs</th>
                  </tr>
                </thead>
                <tbody>
                  {[...scrim.jogadores]
                    .sort((a, b) => sum(b.rounds, "kills") - sum(a.rounds, "kills"))
                    .map((player) => (
                      <tr key={`${player.teamName}-${player.playerName}`} className="border-t border-zinc-800">
                        <td className="py-2 pr-4 font-bold">{player.playerName}</td>
                        <td className="py-2 pr-4 text-zinc-400">{player.teamName}</td>
                        <td className="py-2 pr-4 text-right">{sum(player.rounds, "kills")}</td>
                        <td className="py-2 pr-4 text-right">{sum(player.rounds, "assists")}</td>
                        <td className="py-2 pr-4 text-right">{sum(player.rounds, "deaths")}</td>
                        <td className="py-2 pr-4 text-right">{sum(player.rounds, "damage").toLocaleString("pt-BR")}</td>
                        <td className="py-2 text-right">{player.rounds.filter((round) => round.mvp).length}</td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          </section>
        ))}
      </div>
    </div>
  )
}
