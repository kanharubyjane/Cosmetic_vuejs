import { defineStore } from 'pinia'
import { useUiStore } from './ui'

export const useCartStore = defineStore('cart', {
  state: () => ({
    items: JSON.parse(localStorage.getItem('cart') || '[]'),
  }),
  getters: {
    count: (s) => s.items.reduce((n, i) => n + i.qty, 0),
    subtotal: (s) => s.items.reduce((n, i) => n + i.qty * i.price, 0),
    shipping: (s) => (s.items.length === 0 ? 0 : s.items.reduce((n, i) => n + i.qty * i.price, 0) > 50 ? 0 : 4.99),
    total() { return +(this.subtotal + this.shipping).toFixed(2) },
  },
  actions: {
    persist() { localStorage.setItem('cart', JSON.stringify(this.items)) },
    add(product, qty = 1) {
      const ui = useUiStore()
      const found = this.items.find((i) => i.id === product.id)
      if (found) found.qty += qty
      else this.items.push({ id: product.id, name: product.name, price: product.price, image: product.image, qty })
      this.persist()
      ui.toast(`${product.name} added to cart`, 'success')
    },
    remove(id) {
      const ui = useUiStore()
      const item = this.items.find((i) => i.id === id)
      this.items = this.items.filter((i) => i.id !== id)
      this.persist()
      if (item) ui.toast(`${item.name} removed`, 'info')
    },
    setQty(id, qty) {
      const item = this.items.find((i) => i.id === id)
      if (!item) return
      item.qty = Math.max(1, qty)
      this.persist()
    },
    clear() { this.items = []; this.persist() },
  },
})
