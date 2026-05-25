import { defineStore } from 'pinia'

let id = 0
export const useUiStore = defineStore('ui', {
  state: () => ({
    theme: localStorage.getItem('theme') || 'light',
    toasts: [],
    loading: false,
  }),
  actions: {
    initTheme() { document.documentElement.setAttribute('data-bs-theme', this.theme) },
    toggleTheme() {
      this.theme = this.theme === 'light' ? 'dark' : 'light'
      localStorage.setItem('theme', this.theme)
      document.documentElement.setAttribute('data-bs-theme', this.theme)
    },
    toast(message, variant = 'primary', timeout = 2500) {
      const t = { id: ++id, message, variant }
      this.toasts.push(t)
      setTimeout(() => { this.toasts = this.toasts.filter((x) => x.id !== t.id) }, timeout)
    },
    setLoading(v) { this.loading = v },
  },
})
