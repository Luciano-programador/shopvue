<template>
  <header class="navbar">
    <div class="navbar__inner">
      <!-- Logo -->
      <div class="navbar__logo">
        <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
          <rect width="32" height="32" rx="8" fill="#e8ff47"/>
          <path d="M8 10h2l2.5 9h9l2.5-9H26" stroke="#0a0a0a" stroke-width="2.2" stroke-linecap="round" fill="none"/>
          <circle cx="13" cy="23" r="1.5" fill="#0a0a0a"/>
          <circle cx="21" cy="23" r="1.5" fill="#0a0a0a"/>
        </svg>
        <span class="navbar__brand">ShopVue</span>
      </div>

      <!-- Search -->
      <div class="navbar__search">
        <svg class="search-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
        </svg>
        <input
          type="text"
          placeholder="Buscar productos..."
          :value="productsStore.searchQuery"
          @input="productsStore.setSearch($event.target.value)"
          class="search-input"
        />
      </div>

      <!-- Cart button -->
      <button
        class="navbar__cart-btn"
        :class="{ 'cart-animate': cartBouncing }"
        @click="cartStore.toggleCart()"
        aria-label="Abrir carrito"
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
          <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
          <line x1="3" y1="6" x2="21" y2="6"/>
          <path d="M16 10a4 4 0 0 1-8 0"/>
        </svg>
        <Transition name="badge">
          <span v-if="cartStore.totalItems > 0" class="cart-badge" :key="cartStore.totalItems">
            {{ cartStore.totalItems > 99 ? '99+' : cartStore.totalItems }}
          </span>
        </Transition>
      </button>
    </div>
  </header>
</template>

<script setup>
import { watch, ref } from 'vue'
import { useCartStore } from '@/stores/cart'
import { useProductsStore } from '@/stores/products'

const cartStore = useCartStore()
const productsStore = useProductsStore()

const cartBouncing = ref(false)

watch(() => cartStore.totalItems, () => {
  cartBouncing.value = true
  setTimeout(() => { cartBouncing.value = false }, 600)
})
</script>

<style scoped>
.navbar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: var(--navbar-h);
  background: rgba(10, 10, 10, 0.9);
  backdrop-filter: blur(20px);
  border-bottom: 1px solid var(--border);
  z-index: 80;
}

.navbar__inner {
  max-width: 1400px;
  margin: 0 auto;
  height: 100%;
  padding: 0 24px;
  display: flex;
  align-items: center;
  gap: 20px;
}

.navbar__logo {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-shrink: 0;
}

.navbar__brand {
  font-family: var(--font-display);
  font-size: 1.2rem;
  font-weight: 800;
  color: var(--text-primary);
  letter-spacing: -0.02em;
}

.navbar__search {
  flex: 1;
  max-width: 480px;
  position: relative;
  margin: 0 auto;
}

.search-icon {
  position: absolute;
  left: 14px;
  top: 50%;
  transform: translateY(-50%);
  color: var(--text-muted);
  pointer-events: none;
}

.search-input {
  width: 100%;
  background: var(--bg-secondary);
  border: 1px solid var(--border);
  border-radius: 10px;
  padding: 10px 16px 10px 42px;
  color: var(--text-primary);
  font-family: var(--font-body);
  font-size: 0.875rem;
  outline: none;
  transition: border-color 0.2s;
}

.search-input::placeholder { color: var(--text-muted); }

.search-input:focus {
  border-color: rgba(var(--accent-rgb), 0.4);
}

.navbar__cart-btn {
  position: relative;
  background: var(--bg-secondary);
  border: 1px solid var(--border);
  color: var(--text-primary);
  width: 48px;
  height: 48px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s var(--ease);
  flex-shrink: 0;
}

.navbar__cart-btn:hover {
  border-color: var(--accent);
  color: var(--accent);
}

.cart-animate {
  animation: cartBounce 0.5s var(--ease-bounce);
}

.cart-badge {
  position: absolute;
  top: -6px;
  right: -6px;
  background: var(--accent);
  color: #0a0a0a;
  font-family: var(--font-display);
  font-size: 0.65rem;
  font-weight: 800;
  min-width: 20px;
  height: 20px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 4px;
  border: 2px solid var(--bg-primary);
}

.badge-enter-active {
  animation: popIn 0.35s var(--ease-bounce);
}
.badge-leave-active {
  animation: popIn 0.2s var(--ease) reverse;
}

@media (max-width: 600px) {
  .navbar__inner { padding: 0 16px; gap: 12px; }
  .navbar__brand { display: none; }
  .navbar__search { max-width: none; }
}
</style>
