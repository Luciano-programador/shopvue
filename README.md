# 🛒 ShopVue — Modern Ecommerce Frontend

Portfolio-ready ecommerce frontend built with **Vue 3**, **Pinia**, and **Vite**.

![ShopVue](https://img.shields.io/badge/Vue-3.x-42b883?logo=vue.js) ![Pinia](https://img.shields.io/badge/Pinia-2.x-ffd859?logo=pinia) ![Vite](https://img.shields.io/badge/Vite-5.x-646cff?logo=vite)

---

## ✨ Features

- **Product Catalog** — Grid of products fetched from [Fake Store API](https://fakestoreapi.com) with fallback mock data
- **Real-time Cart** — Add, remove, increase/decrease quantities with live total
- **Persistent Cart** — Cart saved to `localStorage` across page reloads
- **Filters & Search** — Filter by category, search by name, sort by price/rating/name
- **Animations** — Fly particle on add, cart badge bounce, sidebar slide-in, list transitions
- **Checkout Simulation** — Fake checkout flow with order number confirmation
- **Toast Notifications** — Non-intrusive feedback on add to cart
- **Skeleton Loading** — Smooth placeholder UI while fetching
- **Responsive** — Mobile-first design, works on all screen sizes

---

## 🗂 Project Structure

```
shopvue/
├── index.html
├── vite.config.js
├── package.json
└── src/
    ├── main.js
    ├── App.vue
    ├── assets/
    │   └── main.css          # Global styles & design tokens
    ├── stores/
    │   ├── cart.js            # Pinia cart store
    │   └── products.js        # Pinia products store
    ├── composables/
    │   └── useToast.js        # Toast notification composable
    └── components/
        ├── Navbar.vue         # Top navbar with search & cart icon
        ├── ProductList.vue    # Grid + filters + sort + skeleton
        ├── ProductCard.vue    # Individual product card with animation
        ├── Cart.vue           # Cart sidebar + checkout simulation
        ├── CartItem.vue       # Individual cart row
        └── ToastNotification.vue
```

---

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Run dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

---

## 🏪 Pinia Stores

### `useCartStore`
| Action | Description |
|--------|-------------|
| `agregarProducto(product)` | Add product or increase quantity |
| `eliminarProducto(id)` | Remove product from cart |
| `aumentarCantidad(id)` | Increase quantity by 1 |
| `disminuirCantidad(id)` | Decrease quantity (removes at 0) |
| `vaciarCarrito()` | Clear all items |
| `openCart / closeCart / toggleCart` | Control sidebar visibility |

Computed: `totalItems`, `totalPrice`, `isEmpty`

### `useProductsStore`
| Action | Description |
|--------|-------------|
| `fetchProducts()` | Fetch from API (with mock fallback) |
| `setCategory(cat)` | Filter by category |
| `setSortOrder(order)` | Sort products |
| `setSearch(query)` | Filter by search query |

Computed: `filteredProducts`, `categories`

---

## 🎨 Design System

- **Font**: Syne (display) + DM Sans (body)
- **Theme**: Dark mode with electric yellow (`#e8ff47`) accent
- **Colors**: CSS variables for easy theming
- **Grid**: CSS auto-fill with `minmax(240px, 1fr)`

---

## 📦 Tech Stack

| Tech | Version | Role |
|------|---------|------|
| Vue 3 | ^3.4 | UI framework |
| Pinia | ^2.1 | State management |
| Vite | ^5.0 | Dev server & bundler |
| Fake Store API | — | Product data |

---

Built with ❤️ as a portfolio project.
