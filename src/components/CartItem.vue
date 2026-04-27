<template>
  <div class="cart-item">
    <div class="cart-item__image-wrap">
      <img :src="item.image" :alt="item.title" class="cart-item__image" @error="onImgError" />
    </div>

    <div class="cart-item__info">
      <p class="cart-item__title">{{ item.title }}</p>
      <span class="cart-item__unit-price">${{ item.price.toFixed(2) }} c/u</span>

      <div class="cart-item__controls">
        <div class="qty-control">
          <button class="qty-btn" @click="cartStore.disminuirCantidad(item.id)" aria-label="Disminuir">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="5" y1="12" x2="19" y2="12"/></svg>
          </button>
          <span class="qty-value">{{ item.quantity }}</span>
          <button class="qty-btn" @click="cartStore.aumentarCantidad(item.id)" aria-label="Aumentar">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
          </button>
        </div>

        <span class="cart-item__subtotal">${{ (item.price * item.quantity).toFixed(2) }}</span>

        <button class="remove-btn" @click="cartStore.eliminarProducto(item.id)" aria-label="Eliminar">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>
          </svg>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useCartStore } from '@/stores/cart'

defineProps({
  item: { type: Object, required: true }
})

const cartStore = useCartStore()

function onImgError(e) {
  e.target.src = `https://placehold.co/80x80/1a1a1a/555?text=?`
}
</script>

<style scoped>
.cart-item {
  display: flex;
  gap: 14px;
  padding: 16px 0;
  border-bottom: 1px solid var(--border);
  animation: fadeIn 0.3s var(--ease);
}

.cart-item:last-child { border-bottom: none; }

.cart-item__image-wrap {
  width: 72px;
  height: 72px;
  flex-shrink: 0;
  background: #1e1e1e;
  border-radius: 10px;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px solid var(--border);
}

.cart-item__image {
  width: 100%;
  height: 100%;
  object-fit: contain;
  padding: 8px;
}

.cart-item__info {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
}

.cart-item__title {
  font-size: 0.82rem;
  font-weight: 500;
  color: var(--text-primary);
  line-height: 1.4;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.cart-item__unit-price {
  font-size: 0.75rem;
  color: var(--text-muted);
}

.cart-item__controls {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-top: 6px;
}

/* Qty control */
.qty-control {
  display: flex;
  align-items: center;
  gap: 0;
  background: var(--bg-secondary);
  border: 1px solid var(--border);
  border-radius: 8px;
  overflow: hidden;
}

.qty-btn {
  background: transparent;
  border: none;
  color: var(--text-secondary);
  width: 28px;
  height: 28px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.15s;
}

.qty-btn:hover {
  background: var(--bg-card-hover);
  color: var(--text-primary);
}

.qty-value {
  font-family: var(--font-display);
  font-size: 0.85rem;
  font-weight: 700;
  color: var(--text-primary);
  min-width: 24px;
  text-align: center;
}

.cart-item__subtotal {
  font-family: var(--font-display);
  font-size: 0.9rem;
  font-weight: 700;
  color: var(--accent);
  margin-left: auto;
}

.remove-btn {
  background: transparent;
  border: none;
  color: var(--text-muted);
  cursor: pointer;
  padding: 4px;
  border-radius: 6px;
  display: flex;
  align-items: center;
  transition: all 0.15s;
}

.remove-btn:hover { color: var(--danger); background: rgba(255,77,77,0.08); }
</style>
