"use client"

import { useParams } from "next/navigation"

import type { LeagueId } from "./points"

export function useLeague() {
  return useParams<{ liga: LeagueId }>().liga
}
