import fs from "node:fs"
import path from "node:path"

import Papa from "papaparse"

// Só roda no build: lista os valores de uma coluna dos CSVs para gerar as páginas estáticas.
export function csvColumnValues(league: string, files: string[], column: string) {
  const values = new Set<string>()

  for (const file of files) {
    const text = fs.readFileSync(path.join(process.cwd(), "public/data", league, file), "utf8")
    const rows = Papa.parse<Record<string, unknown>>(text, { header: true, skipEmptyLines: true }).data

    for (const row of rows) {
      const value = row[column]
      if (value != null && String(value).trim()) values.add(String(value))
    }
  }

  return [...values]
}
