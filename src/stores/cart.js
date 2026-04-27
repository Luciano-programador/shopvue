import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useCartStore = defineStore('cart', () => {
  // ── State ──────────────────────────────────────────────────────────
  const items = ref(loadFromStorage())
  const isOpen = ref(false)
  const animatingProductId = ref(null)

  // ── Getters ────────────────────────────────────────────────────────
  const totalItems = computed(() =>
    items.value.reduce((sum, item) => sum + item.quantity, 0)
  )

  const totalPrice = computed(() =>
    items.value.reduce((sum, item) => sum + item.price * item.quantity, 0)
  )

  const isEmpty = computed(() => items.value.length === 0)

  // ── Actions ────────────────────────────────────────────────────────
  function agregarProducto(product) {
    const existing = items.value.find(i => i.id === product.id)
    if (existing) {
      existing.quantity++
    } else {
      items.value.push({ ...product, quantity: 1 })
    }
    triggerAnimation(product.id)
    saveToStorage()
  }

  function eliminarProducto(productId) {
    items.value = items.value.filter(i => i.id !== productId)
    saveToStorage()
  }

  function aumentarCantidad(productId) {
    const item = items.value.find(i => i.id === productId)
    if (item) {
      item.quantity++
      saveToStorage()
    }
  }

  function disminuirCantidad(productId) {
    const item = items.value.find(i => i.id === productId)
    if (item) {
      if (item.quantity <= 1) {
        eliminarProducto(productId)
      } else {
        item.quantity--
        saveToStorage()
      }
    }
  }

  function vaciarCarrito() {
    items.value = []
    saveToStorage()
  }

  function openCart() { isOpen.value = true }
  function closeCart() { isOpen.value = false }
  function toggleCart() { isOpen.value = !isOpen.value }

  function triggerAnimation(productId) {
    animatingProductId.value = productId
    setTimeout(() => { animatingProductId.value = null }, 600)
  }

  // ── Persistence ────────────────────────────────────────────────────
  function saveToStorage() {
    localStorage.setItem('shopvue-cart', JSON.stringify(items.value))
  }

  function loadFromStorage() {
    try {
      const saved = localStorage.getItem('shopvue-cart')
      return saved ? JSON.parse(saved) : []
    } catch {
      return []
    }
  }

  return {
    items,
    isOpen,
    animatingProductId,
    totalItems,
    totalPrice,
    isEmpty,
    agregarProducto,
    eliminarProducto,
    aumentarCantidad,
    disminuirCantidad,
    vaciarCarrito,
    openCart,
    closeCart,
    toggleCart
  }
})
