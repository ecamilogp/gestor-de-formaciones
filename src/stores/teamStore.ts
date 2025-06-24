import { defineStore } from 'pinia'
import type { CreateTeam } from '@/interfaces/teamInterface'

export const useTeamStore = defineStore('teamStore', {
  state: () => ({
    currentTeam: {} as CreateTeam,
    team: [] as CreateTeam[],
  }),

  actions: {
    saveTeam() {
      const save = JSON.stringify(this.team)
      localStorage.setItem('team', save)
    },

    recoverTeam() {
      const recover = localStorage.getItem('team')
      if (recover) {
        this.team = JSON.parse(recover) as CreateTeam[]
      } else {
        this.team = []
      }
    },

    setCurrentTeam(team: CreateTeam) {
      this.currentTeam = team
    },

    async addTeam(data: CreateTeam) {
      try {
        if (data) {
          data.id = Math.floor(Math.random() * 300)
          this.team.push(data)
          this.saveTeam()
        }
      } catch (error) {
        console.log('No se ha podido crear el equipo', error)
      }
    },

    async updateTeam(data: CreateTeam) {
      try {
        const index = this.team.findIndex((t) => t.id === data.id)
        if (index !== -1) {
          this.team.splice(index, 1, data)
          this.saveTeam()
        }
      } catch (error) {
        console.log('Error al actualizar el equipo', error)
      }
    },

    async deleteTeam(id: number) {
      try {
        this.team = this.team.filter((t) => t.id !== id)
        this.saveTeam()
      } catch (e) {
        console.log('No se pudo eliminar el equipo', e)
      }
    },

    readTeam(id: number) {
      return this.team.find((t) => t.id === id)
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
  },
})
