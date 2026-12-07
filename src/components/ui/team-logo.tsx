import Image from "next/image"

import { teamLogos } from "@/lib/team-logos"

interface Props {
  team: string
  size?: number
}

export function TeamLogo({
  team,
  size = 45,
}: Props) {
  const logo = teamLogos[team]

  // Sem arquivo de logo: avatar com as iniciais, no estilo dos contatos do iOS.
  if (!logo) {
    const words = team.split(/\s+/).filter(Boolean)
    // Nome de uma palavra (ex.: "CMF") usa as duas primeiras letras; senão, a inicial das duas primeiras palavras.
    const initials = (words.length > 1 ? words[0][0] + words[1][0] : team.slice(0, 2)).toUpperCase()

    return (
      <div
        role="img"
        aria-label={team}
        style={{ width: size, height: size, fontSize: size * 0.38 }}
        className="shrink-0 rounded-full bg-gradient-to-b from-zinc-500 to-zinc-600 text-white font-semibold flex items-center justify-center select-none"
      >
        {initials}
      </div>
    )
  }

  return (
    <Image
      src={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${logo}`}
      alt={team}
      width={size}
      height={size}
      className="shrink-0 rounded-full object-cover border border-zinc-700"
      style={{ width: size, height: size }}
    />
  )
}
