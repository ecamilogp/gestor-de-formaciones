import type { CreatePlayer } from './playerInterface'

export interface CreateTeam {
  name: string
  logo: string
  color: string
  players: CreatePlayer[]
  id: number
}
