import { defineStore } from 'pinia'
import { useUiStore } from './ui'

export const useWishlistStore = defineStore('wishlist', {
  state: () => ({ ids: JSON.parse(localStorage.getItem('wishlist') || '[]') }),
  getters: { has: (s) => (id) => s.ids.includes(id), count: (s) => s.ids.length },
  actions: {
    persist() { localStorage.setItem('wishlist', JSON.stringify(this.ids)) },
    toggle(product) {
      const ui = useUiStore()
      if (this.ids.includes(product.id)) {
        this.ids = this.ids.filter((i) => i !== product.id)
        ui.toast(`${product.name} removed from wishlist`, 'info')
      } else {
        this.ids.push(product.id)
        ui.toast(`${product.name} added to wishlist`, 'success')
      }
      this.persist()
    },
  },
})
