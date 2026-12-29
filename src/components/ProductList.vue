<template>
  <main class="product-list-page">
    <!-- Filter & Sort bar -->
    <div class="filters-bar">
      <div class="filters-bar__inner">
        <!-- Categories -->
        <div class="category-tabs">
          <button
            v-for="cat in productsStore.categories"
            :key="cat"
            class="category-tab"
            :class="{ active: productsStore.selectedCategory === cat }"
            :aria-pressed="productsStore.selectedCategory === cat"
            @click="productsStore.setCategory(cat)"
          >
            {{ cat === 'all' ? 'Todos' : formatCategory(cat) }}
          </button>
        </div>

        <!-- Sort -->
        <div class="sort-wrap">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M3 6h18M7 12h10M11 18h2"/>
          </svg>
          <select
            :value="productsStore.sortOrder"
            @change="productsStore.setSortOrder($event.target.value)"
            class="sort-select"
            aria-label="Ordenar productos"
          >
            <option value="default">Por defecto</option>
            <option value="price-asc">Precio: Menor a Mayor</option>
            <option value="price-desc">Precio: Mayor a Menor</option>
            <option value="rating">Mejor valorados</option>
            <option value="name">Nombre A-Z</option>
          </select>
        </div>
      </div>

      <!-- Results count -->
      <div class="results-info" v-if="!productsStore.loading">
        <span class="results-count">{{ productsStore.filteredProducts.length }}</span>
        productos encontrados
      </div>
    </div>

    <!-- Error state -->
    <div v-if="productsStore.error" class="state-box error-box" role="alert">
      <svg aria-hidden="true" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
        <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
      </svg>
      <p>No se pudo cargar desde la API. Mostrando datos locales.</p>
      <button class="btn btn-ghost" type="button" @click="productsStore.fetchProducts()">
        Reintentar
      </button>
    </div>

    <!-- Loading skeletons -->
    <div v-if="productsStore.loading" class="products-grid">
      <div v-for="i in 12" :key="i" class="product-skeleton">
        <div class="skeleton skeleton-image"></div>
        <div class="skeleton-body">
          <div class="skeleton skeleton-title"></div>
          <div class="skeleton skeleton-subtitle"></div>
          <div class="skeleton-footer">
            <div class="skeleton skeleton-price"></div>
            <div class="skeleton skeleton-btn"></div>
          </div>
        </div>
      </div>
    </div>

    <!-- Empty state -->
    <div v-else-if="!productsStore.loading && productsStore.filteredProducts.length === 0" class="state-box empty-box">
      <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2">
        <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
        <path d="M8 11h6M11 8v6"/>
      </svg>
      <h3>Sin resultados</h3>
      <p>Intenta con otro término o categoría</p>
      <button class="btn btn-ghost" @click="clearFilters">Limpiar filtros</button>
    </div>

    <!-- Products grid -->
    <TransitionGroup
      v-else
      name="product-list"
      tag="div"
      class="products-grid"
    >
      <ProductCard
        v-for="product in productsStore.filteredProducts"
        :key="product.id"
        :product="product"
      />
    </TransitionGroup>
  </main>
</template>

<script setup>
import { onMounted } from 'vue'
import { useProductsStore } from '@/stores/products'
import ProductCard from './ProductCard.vue'

const productsStore = useProductsStore()

onMounted(() => {
  productsStore.fetchProducts()
})

function formatCategory(cat) {
  return cat.replace(/'/g, '').replace(/\b\w/g, l => l.toUpperCase())
}

function clearFilters() {
  productsStore.setCategory('all')
  productsStore.setSearch('')
  productsStore.setSortOrder('default')
}
</script>

<style scoped>
.product-list-page {
  max-width: 1400px;
  margin: 0 auto;
  padding: calc(var(--navbar-h) + 24px) 24px 80px;
}

/* ── Filters bar ── */
.filters-bar {
  margin-bottom: 28px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.filters-bar__inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
}

.category-tabs {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.category-tab {
  background: var(--bg-secondary);
  border: 1px solid var(--border);
  color: var(--text-secondary);
  font-family: var(--font-body);
  font-size: 0.8rem;
  font-weight: 500;
  padding: 7px 16px;
  border-radius: 20px;
  cursor: pointer;
  transition: all 0.2s var(--ease);
  white-space: nowrap;
}

.category-tab:hover {
  border-color: var(--border-hover);
  color: var(--text-primary);
}

.category-tab.active {
  background: var(--accent);
  border-color: var(--accent);
  color: #0a0a0a;
  font-weight: 700;
}

.sort-wrap {
  display: flex;
  align-items: center;
  gap: 8px;
  color: var(--text-muted);
  background: var(--bg-secondary);
  border: 1px solid var(--border);
  border-radius: 10px;
  padding: 8px 14px;
}

.sort-select {
  background: transparent;
  border: none;
  color: var(--text-primary);
  font-family: var(--font-body);
  font-size: 0.85rem;
  cursor: pointer;
  outline: none;
  min-width: 180px;
}

.sort-select option { background: var(--bg-secondary); }

.results-info {
  font-size: 0.8rem;
  color: var(--text-muted);
}

.results-count {
  font-family: var(--font-display);
  font-weight: 700;
  color: var(--accent);
  margin-right: 4px;
}

/* ── Grid ── */
.products-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
  gap: 20px;
}

/* ── Skeletons ── */
.product-skeleton {
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: 16px;
  overflow: hidden;
}

.skeleton-image {
  aspect-ratio: 1;
  width: 100%;
}

.skeleton-body {
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.skeleton-title { height: 16px; width: 85%; }
.skeleton-subtitle { height: 14px; width: 60%; }
.skeleton-footer { display: flex; justify-content: space-between; align-items: center; margin-top: 4px; }
.skeleton-price { height: 22px; width: 70px; }
.skeleton-btn { height: 34px; width: 90px; border-radius: 8px; }

/* ── State boxes ── */
.state-box {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;
  text-align: center;
  padding: 80px 24px;
  color: var(--text-muted);
}

.state-box h3 {
  font-family: var(--font-display);
  font-size: 1.2rem;
  color: var(--text-secondary);
}

.error-box {
  color: var(--danger);
  background: rgba(255, 77, 77, 0.05);
  border: 1px solid rgba(255, 77, 77, 0.1);
  border-radius: 12px;
  font-size: 0.9rem;
}

/* ── TransitionGroup ── */
.product-list-enter-active,
.product-list-leave-active {
  transition: all 0.35s var(--ease);
}
.product-list-enter-from { opacity: 0; transform: scale(0.96) translateY(10px); }
.product-list-leave-to { opacity: 0; transform: scale(0.96); }
.product-list-move { transition: transform 0.4s var(--ease); }

/* ── Responsive ── */
@media (max-width: 768px) {
  .product-list-page { padding: calc(var(--navbar-h) + 16px) 16px 80px; }
  .products-grid { grid-template-columns: repeat(auto-fill, minmax(160px, 1fr)); gap: 12px; }
  .filters-bar__inner { flex-direction: column; align-items: flex-start; }
  .sort-select { min-width: 140px; }
}
</style>
