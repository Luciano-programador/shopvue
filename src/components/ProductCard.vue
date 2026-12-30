<template>
  <article
    class="product-card"
    :class="{ 'adding': isAdding }"
    @click.stop
  >
    <!-- Image area -->
    <div class="product-card__image-wrap">
      <img
        :src="product.image"
        :alt="product.title"
        class="product-card__image"
        loading="lazy"
        @error="onImgError"
      />
      <div class="product-card__category-tag">
        {{ formatCategory(product.category) }}
      </div>
      <div class="product-card__rating">
        <svg width="12" height="12" viewBox="0 0 24 24" fill="#e8ff47">
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
        </svg>
        {{ product.rating.rate }}
        <span class="rating-count">({{ product.rating.count }})</span>
      </div>
    </div>

    <!-- Info -->
    <div class="product-card__body">
      <h3 class="product-card__title" :title="product.title">
        {{ product.title }}
      </h3>
      <div class="product-card__footer">
        <span class="product-card__price">${{ product.price.toFixed(2) }}</span>
        <button
          class="btn btn-primary product-card__add-btn"
          @click="handleAdd"
          :disabled="isAdding"
          :aria-label="isAdding ? 'Producto agregado' : `Agregar ${product.title} al carrito`"
        >
          <Transition name="btn-icon" mode="out-in">
            <svg aria-hidden="true" v-if="!isAdding" key="cart" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
              <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
              <line x1="3" y1="6" x2="21" y2="6"/>
              <path d="M16 10a4 4 0 0 1-8 0"/>
            </svg>
            <svg aria-hidden="true" v-else key="check" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
              <polyline points="20 6 9 17 4 12"/>
            </svg>
          </Transition>
          {{ isAdding ? '¡Listo!' : 'Agregar' }}
        </button>
      </div>
    </div>

    <!-- Fly animation particle -->
    <Transition name="fly">
      <div v-if="isAdding" class="fly-particle">+1</div>
    </Transition>
  </article>
</template>

<script setup>
import { ref } from 'vue'
import { useCartStore } from '@/stores/cart'
import { useToast } from '@/composables/useToast'

const props = defineProps({
  product: { type: Object, required: true }
})

const cartStore = useCartStore()
const { addToast } = useToast()
const isAdding = ref(false)

function handleAdd() {
  if (isAdding.value) return
  cartStore.agregarProducto(props.product)
  addToast(`${props.product.title.slice(0, 28)}... agregado`)
  isAdding.value = true
  setTimeout(() => { isAdding.value = false }, 1200)
}

function formatCategory(cat) {
  return cat.replace(/'/g, '').replace(/\b\w/g, l => l.toUpperCase())
}

function onImgError(e) {
  e.target.src = `https://placehold.co/400x300/1a1a1a/555?text=Imagen`
}
</script>

<style scoped>
.product-card {
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: 16px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  position: relative;
  transition: transform 0.3s var(--ease), border-color 0.3s, box-shadow 0.3s;
  animation: fadeIn 0.4s var(--ease) both;
}

.product-card:hover {
  transform: translateY(-4px);
  border-color: var(--border-hover);
  box-shadow: 0 12px 40px rgba(0,0,0,0.4);
}

.product-card.adding {
  border-color: rgba(var(--accent-rgb), 0.4);
}

/* Image */
.product-card__image-wrap {
  position: relative;
  aspect-ratio: 1 / 1;
  background: #1e1e1e;
  overflow: hidden;
}

.product-card__image {
  width: 100%;
  height: 100%;
  object-fit: contain;
  padding: 20px;
  transition: transform 0.4s var(--ease);
}

.product-card:hover .product-card__image {
  transform: scale(1.06);
}

/* Tags on image */
.product-card__category-tag {
  position: absolute;
  top: 12px;
  left: 12px;
  background: rgba(10,10,10,0.75);
  backdrop-filter: blur(8px);
  border: 1px solid var(--border);
  color: var(--text-secondary);
  font-size: 0.7rem;
  font-weight: 500;
  padding: 4px 10px;
  border-radius: 20px;
  letter-spacing: 0.04em;
  text-transform: uppercase;
}

.product-card__rating {
  position: absolute;
  top: 12px;
  right: 12px;
  background: rgba(10,10,10,0.75);
  backdrop-filter: blur(8px);
  border: 1px solid var(--border);
  color: var(--text-primary);
  font-size: 0.75rem;
  font-weight: 600;
  padding: 4px 10px;
  border-radius: 20px;
  display: flex;
  align-items: center;
  gap: 4px;
}

.rating-count { color: var(--text-muted); font-weight: 400; }

/* Body */
.product-card__body {
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  flex: 1;
}

.product-card__title {
  font-family: var(--font-display);
  font-size: 0.9rem;
  font-weight: 600;
  color: var(--text-primary);
  line-height: 1.4;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.product-card__footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-top: auto;
}

.product-card__price {
  font-family: var(--font-display);
  font-size: 1.2rem;
  font-weight: 800;
  color: var(--text-primary);
}

.product-card__add-btn {
  font-size: 0.8rem;
  padding: 8px 14px;
  border-radius: 8px;
  flex-shrink: 0;
}

/* Fly animation */
.fly-particle {
  position: absolute;
  top: 50%;
  right: 20px;
  font-family: var(--font-display);
  font-weight: 800;
  font-size: 1.4rem;
  color: var(--accent);
  pointer-events: none;
}

.fly-enter-active {
  animation: flyUp 0.6s var(--ease-bounce) forwards;
}

@keyframes flyUp {
  0% { opacity: 1; transform: translateY(0) scale(1); }
  100% { opacity: 0; transform: translateY(-60px) scale(1.5); }
}

/* Button icon transition */
.btn-icon-enter-active,
.btn-icon-leave-active {
  transition: all 0.15s;
}
.btn-icon-enter-from { opacity: 0; transform: scale(0.5) rotate(-90deg); }
.btn-icon-leave-to { opacity: 0; transform: scale(0.5) rotate(90deg); }
</style>
