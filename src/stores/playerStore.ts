import { defineStore } from 'pinia'
import type { CreatePlayer } from '@/interfaces/playerInterface'

export const usePlayerStore = defineStore('playerStore', {
  state: () => ({
    currentPlayer: {} as CreatePlayer,
    player: [] as CreatePlayer[],
  }),

  actions: {
    savePlayer() {
      const save = JSON.stringify(this.player)
      localStorage.setItem('player', save)
    },

    recoverPlayer() {
      const recover = localStorage.getItem('player')
      if (recover) {
        this.player = JSON.parse(recover) as CreatePlayer[]
      } else {
        this.player = []
      }
    },

    setCurrentPlayer(player: CreatePlayer) {
      this.currentPlayer = player
    },

    async addPlayer(data: CreatePlayer) {
      try {
        if (data) {
          data.id = Math.floor(Math.random() * 300)
          this.player.push(data)
          this.savePlayer()
        }
      } catch (error) {
        console.log('No se ha podido crear el equipo', error)
      }
    },

    async updatePlayer(data: CreatePlayer) {
      try {
        const index = this.player.findIndex((t) => t.id === data.id)
        if (index !== -1) {
          this.player.splice(index, 1, data)
          this.savePlayer()
        }
      } catch (error) {
        console.log('Error al actualizar el equipo', error)
      }
    },

    async deletePlayer(id: number) {
      try {
        this.player = this.player.filter((t) => t.id !== id)
        this.savePlayer()
      } catch (e) {
        console.log('No se pudo eliminar el equipo', e)
      }
    },

    readPlayer(id: number) {
      return this.player.find((t) => t.id === id)
    },

    getImagePreview(file: File): Promise<string> {
      return new Promise((resolve, reject) => {
        const reader = new FileReader()
        reader.onload = (ev) => {
          resolve(ev.target?.result as string)
        }
        reader.onerror = reject
        reader.readAsDataURL(file)
      })
    },

    getPlayersByTeam(teamId: number) {
      return this.player.filter((p) => p.teamId === teamId)
    },
  },
})
