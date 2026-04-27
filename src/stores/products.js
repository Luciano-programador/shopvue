import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useProductsStore = defineStore('products', () => {
  // ── State ──────────────────────────────────────────────────────────
  const products = ref([])
  const loading = ref(false)
  const error = ref(null)
  const selectedCategory = ref('all')
  const sortOrder = ref('default')
  const searchQuery = ref('')

  // ── Getters ────────────────────────────────────────────────────────
  const categories = computed(() => {
    const cats = [...new Set(products.value.map(p => p.category))]
    return ['all', ...cats]
  })

  const filteredProducts = computed(() => {
    let result = [...products.value]

    // Filter by category
    if (selectedCategory.value !== 'all') {
      result = result.filter(p => p.category === selectedCategory.value)
    }

    // Filter by search
    if (searchQuery.value.trim()) {
      const q = searchQuery.value.toLowerCase()
      result = result.filter(p =>
        p.title.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
      )
    }

    // Sort
    if (sortOrder.value === 'price-asc') result.sort((a, b) => a.price - b.price)
    if (sortOrder.value === 'price-desc') result.sort((a, b) => b.price - a.price)
    if (sortOrder.value === 'rating') result.sort((a, b) => b.rating.rate - a.rating.rate)
    if (sortOrder.value === 'name') result.sort((a, b) => a.title.localeCompare(b.title))

    return result
  })

  // ── Actions ────────────────────────────────────────────────────────
  async function fetchProducts() {
    loading.value = true
    error.value = null
    try {
      const res = await fetch('https://fakestoreapi.com/products')
      if (!res.ok) throw new Error('Error al cargar productos')
      products.value = await res.json()
    } catch (e) {
      error.value = e.message
      // Fallback mock data
      products.value = getMockProducts()
    } finally {
      loading.value = false
    }
  }

  function setCategory(cat) { selectedCategory.value = cat }
  function setSortOrder(order) { sortOrder.value = order }
  function setSearch(query) { searchQuery.value = query }

  // ── Mock fallback ──────────────────────────────────────────────────
  function getMockProducts() {
    return [
      { id: 1, title: "Fjallraven Backpack", price: 109.95, category: "men's clothing", image: "https://fakestoreapi.com/img/81fAn1drFdL._AC_UL1500_.jpg", rating: { rate: 3.9, count: 120 }, description: "Lightweight backpack for everyday use." },
      { id: 2, title: "Casual Slim Fit T-Shirt", price: 22.3, category: "men's clothing", image: "https://fakestoreapi.com/img/71-3HjGNDUL._AC_SY879._SX._UX._SY._UY_.jpg", rating: { rate: 4.1, count: 259 }, description: "Slim-fitting style, contrast raglan long sleeve." },
      { id: 3, title: "Mens Cotton Jacket", price: 55.99, category: "men's clothing", image: "https://fakestoreapi.com/img/71li-ujtlUL._AC_UX679_.jpg", rating: { rate: 4.7, count: 500 }, description: "Great outerwear jackets for Spring/Autumn/Winter." },
      { id: 4, title: "Mens Casual Slim Fit", price: 15.99, category: "men's clothing", image: "https://fakestoreapi.com/img/71YXzeOuslL._AC_UY879_.jpg", rating: { rate: 2.1, count: 430 }, description: "The color could be slightly different." },
      { id: 5, title: "Women's Sling Bag", price: 56.99, category: "women's clothing", image: "https://fakestoreapi.com/img/71z3kpMAYsL._AC_UY879_.jpg", rating: { rate: 3.1, count: 130 }, description: "100% Polyester bag." },
      { id: 6, title: "Solid Gold Petite Micropave", price: 168, category: "jewelery", image: "https://fakestoreapi.com/img/61sbMiUnoGL._AC_UL640_FMwebp_QL65_.jpg", rating: { rate: 3.9, count: 70 }, description: "Satisfaction Guaranteed." },
    ]
  }

  return {
    products,
    loading,
    error,
    selectedCategory,
    sortOrder,
    searchQuery,
    categories,
    filteredProducts,
    fetchProducts,
    setCategory,
    setSortOrder,
    setSearch
  }
})
