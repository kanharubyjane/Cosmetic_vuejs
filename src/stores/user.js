import { defineStore } from 'pinia'
import { useUiStore } from './ui'

export const useUserStore = defineStore('user', {
  state: () => ({
    user: JSON.parse(localStorage.getItem('user') || 'null'),
  }),
  getters: {
    isLoggedIn: (s) => !!s.user,
    isAdmin: (s) => s.user?.role === 'admin',
  },
  actions: {
    persist() { localStorage.setItem('user', JSON.stringify(this.user)) },
    login({ email, password }) {
      const ui = useUiStore()
      if (!email || !password) { ui.toast('Enter email and password', 'danger'); return false }
      const role = email.toLowerCase().startsWith('admin') ? 'admin' : 'customer'
      this.user = { email, name: email.split('@')[0], role }
      this.persist()
      ui.toast('Welcome back!', 'success')
      return true
    },
    register({ name, email, password }) {
      const ui = useUiStore()
      if (!name || !email || !password) { ui.toast('Fill all fields', 'danger'); return false }
      this.user = { email, name, role: 'customer' }
      this.persist()
      ui.toast('Account created', 'success')
      return true
    },
    logout() {
      const ui = useUiStore()
      this.user = null
      this.persist()
      ui.toast('Signed out', 'info')
    },
    updateProfile(patch) {
      const ui = useUiStore()
      this.user = { ...this.user, ...patch }
      this.persist()
      ui.toast('Profile updated', 'success')
    },
  },
})
