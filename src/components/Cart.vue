<template>
  <Teleport to="body">
    <!-- Overlay -->
    <Transition name="overlay">
      <div
        v-if="cartStore.isOpen"
        class="overlay"
        @click="cartStore.closeCart()"
      />
    </Transition>

    <!-- Sidebar -->
    <Transition name="sidebar">
      <aside v-if="cartStore.isOpen" class="cart-sidebar">
        <!-- Header -->
        <div class="cart-sidebar__header">
          <div class="cart-header-left">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
              <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/>
            </svg>
            <h2 class="cart-title">Carrito</h2>
            <span class="cart-count-pill">{{ cartStore.totalItems }}</span>
          </div>
          <button class="close-btn" @click="cartStore.closeCart()">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </div>

        <!-- Empty state -->
        <div v-if="cartStore.isEmpty && !checkoutDone" class="cart-empty">
          <div class="cart-empty__icon">
            <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1">
              <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
              <line x1="3" y1="6" x2="21" y2="6"/>
              <path d="M16 10a4 4 0 0 1-8 0"/>
            </svg>
          </div>
          <h3>Tu carrito está vacío</h3>
          <p>Agrega algunos productos para continuar</p>
          <button class="btn btn-primary" @click="cartStore.closeCart()">Ver productos</button>
        </div>

        <!-- Checkout success -->
        <div v-else-if="checkoutDone" class="checkout-success">
          <div class="success-icon">
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
              <polyline points="22 4 12 14.01 9 11.01"/>
            </svg>
          </div>
          <h3>¡Pedido realizado!</h3>
          <p>Tu orden ha sido procesada exitosamente.</p>
          <p class="order-number">Orden #{{ orderNumber }}</p>
          <button class="btn btn-primary" @click="resetCheckout">Seguir comprando</button>
        </div>

        <!-- Cart items -->
        <div v-else class="cart-sidebar__body">
          <TransitionGroup name="cart-item-list" tag="div" class="cart-items-list">
            <CartItem
              v-for="item in cartStore.items"
              :key="item.id"
              :item="item"
            />
          </TransitionGroup>
        </div>

        <!-- Footer -->
        <div v-if="!cartStore.isEmpty && !checkoutDone" class="cart-sidebar__footer">
          <!-- Summary -->
          <div class="cart-summary">
            <div class="summary-row">
              <span>Subtotal ({{ cartStore.totalItems }} items)</span>
              <span>${{ cartStore.totalPrice.toFixed(2) }}</span>
            </div>
            <div class="summary-row">
              <span>Envío</span>
              <span class="free-tag">GRATIS</span>
            </div>
            <div class="summary-row summary-total">
              <span>Total</span>
              <span class="total-amount">${{ cartStore.totalPrice.toFixed(2) }}</span>
            </div>
          </div>

          <!-- Actions -->
          <div class="cart-actions">
            <button class="btn btn-primary checkout-btn" @click="handleCheckout" :disabled="checkingOut">
              <Transition name="btn-icon" mode="out-in">
                <span v-if="!checkingOut" key="a" style="display:flex;align-items:center;gap:8px">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <rect x="1" y="4" width="22" height="16" rx="2"/><line x1="1" y1="10" x2="23" y2="10"/>
                  </svg>
                  Finalizar compra
                </span>
                <span v-else key="b">Procesando...</span>
              </Transition>
            </button>
            <button class="btn btn-ghost clear-btn" @click="cartStore.vaciarCarrito()">
              Vaciar carrito
            </button>
          </div>
        </div>
      </aside>
    </Transition>
  </Teleport>
</template>

<script setup>
import { ref } from 'vue'
import { useCartStore } from '@/stores/cart'
import CartItem from './CartItem.vue'

const cartStore = useCartStore()
const checkingOut = ref(false)
const checkoutDone = ref(false)
const orderNumber = ref('')

function handleCheckout() {
  checkingOut.value = true
  setTimeout(() => {
    orderNumber.value = 'SV' + Math.floor(Math.random() * 900000 + 100000)
    cartStore.vaciarCarrito()
    checkingOut.value = false
    checkoutDone.value = true
  }, 1800)
}

function resetCheckout() {
  checkoutDone.value = false
  cartStore.closeCart()
}
</script>

<style scoped>
.cart-sidebar {
  position: fixed;
  top: 0;
  right: 0;
  height: 100dvh;
  width: var(--sidebar-w);
  background: var(--bg-sidebar);
  border-left: 1px solid var(--border);
  z-index: 100;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

/* Sidebar transitions */
.sidebar-enter-active { animation: slideInRight 0.35s var(--ease); }
.sidebar-leave-active { animation: slideOutRight 0.3s var(--ease) forwards; }

.overlay-enter-active { transition: opacity 0.3s; }
.overlay-leave-active { transition: opacity 0.25s; }
.overlay-enter-from, .overlay-leave-to { opacity: 0; }

/* Header */
.cart-sidebar__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20px 24px;
  border-bottom: 1px solid var(--border);
  flex-shrink: 0;
}

.cart-header-left {
  display: flex;
  align-items: center;
  gap: 10px;
  color: var(--text-secondary);
}

.cart-title {
  font-family: var(--font-display);
  font-size: 1.1rem;
  font-weight: 700;
  color: var(--text-primary);
}

.cart-count-pill {
  background: var(--accent);
  color: #0a0a0a;
  font-family: var(--font-display);
  font-size: 0.75rem;
  font-weight: 800;
  padding: 2px 8px;
  border-radius: 10px;
}

.close-btn {
  background: var(--bg-secondary);
  border: 1px solid var(--border);
  color: var(--text-secondary);
  width: 36px;
  height: 36px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.15s;
}

.close-btn:hover { color: var(--text-primary); border-color: var(--border-hover); }

/* Body */
.cart-sidebar__body {
  flex: 1;
  overflow-y: auto;
  padding: 0 24px;
}

.cart-items-list { display: flex; flex-direction: column; }

/* Cart item list transitions */
.cart-item-list-enter-active { animation: fadeIn 0.3s var(--ease); }
.cart-item-list-leave-active { transition: all 0.25s var(--ease); }
.cart-item-list-leave-to { opacity: 0; transform: translateX(20px); }
.cart-item-list-move { transition: transform 0.3s var(--ease); }

/* Empty */
.cart-empty {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;
  padding: 40px 24px;
  text-align: center;
}

.cart-empty__icon {
  color: var(--text-muted);
  opacity: 0.4;
  margin-bottom: 8px;
}

.cart-empty h3 {
  font-family: var(--font-display);
  font-size: 1.1rem;
  color: var(--text-secondary);
}

.cart-empty p { font-size: 0.875rem; color: var(--text-muted); }

/* Checkout success */
.checkout-success {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;
  padding: 40px 24px;
  text-align: center;
  animation: fadeIn 0.5s var(--ease-bounce);
}

.success-icon {
  width: 80px;
  height: 80px;
  background: rgba(var(--accent-rgb), 0.1);
  border: 2px solid var(--accent);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--accent);
  margin-bottom: 8px;
  animation: popIn 0.5s var(--ease-bounce);
}

.checkout-success h3 {
  font-family: var(--font-display);
  font-size: 1.3rem;
  color: var(--text-primary);
}

.checkout-success p { font-size: 0.875rem; color: var(--text-secondary); }

.order-number {
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 1rem;
  color: var(--accent) !important;
  background: rgba(var(--accent-rgb), 0.08);
  padding: 8px 20px;
  border-radius: 8px;
  border: 1px solid rgba(var(--accent-rgb), 0.2);
}

/* Footer */
.cart-sidebar__footer {
  border-top: 1px solid var(--border);
  padding: 20px 24px;
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.cart-summary {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.summary-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 0.875rem;
  color: var(--text-secondary);
}

.free-tag {
  font-family: var(--font-display);
  font-size: 0.7rem;
  font-weight: 700;
  color: var(--success);
  background: rgba(77, 255, 145, 0.08);
  border: 1px solid rgba(77, 255, 145, 0.2);
  padding: 2px 8px;
  border-radius: 6px;
}

.summary-total {
  font-size: 1rem;
  font-weight: 600;
  color: var(--text-primary);
  padding-top: 10px;
  border-top: 1px solid var(--border);
}

.total-amount {
  font-family: var(--font-display);
  font-size: 1.3rem;
  font-weight: 800;
  color: var(--accent);
}

.cart-actions { display: flex; flex-direction: column; gap: 8px; }

.checkout-btn {
  width: 100%;
  justify-content: center;
  padding: 14px;
  font-size: 0.925rem;
  font-weight: 600;
  border-radius: 10px;
}

.clear-btn {
  width: 100%;
  justify-content: center;
  font-size: 0.8rem;
}

/* Button icon transition */
.btn-icon-enter-active, .btn-icon-leave-active { transition: all 0.15s; }
.btn-icon-enter-from { opacity: 0; }
.btn-icon-leave-to { opacity: 0; }

@media (max-width: 480px) {
  .cart-sidebar { width: 100vw; }
}
</style>
