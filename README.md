# ShopVue

A portfolio-ready e-commerce frontend built with Vue 3, Pinia, and Vite.

ShopVue demonstrates how I approach product interfaces, client-side state management, responsive layouts, reusable components, and user feedback in a modern frontend application.

## Highlights

- Product catalog with API data and fallback mock data
- Category filtering, search, and sorting
- Responsive product grid
- Persistent shopping cart with localStorage
- Quantity management and live totals
- Checkout simulation with order confirmation
- Toast notifications
- Skeleton loading states
- Cart animations and transitions
- Mobile-first responsive design
- Accessible filter controls with clear selected states
- Recoverable API error state with retry action

## Tech stack

- Vue 3
- Pinia
- Vite
- JavaScript
- CSS
- Fake Store API
- localStorage

## Project structure

```
src/
├── assets/
│   └── main.css
├── components/
│   ├── Cart.vue
│   ├── CartItem.vue
│   ├── Navbar.vue
│   ├── ProductCard.vue
│   ├── ProductList.vue
│   └── ToastNotification.vue
├── composables/
│   └── useToast.js
├── stores/
│   ├── cart.js
│   └── products.js
├── App.vue
└── main.js
```

## Getting started

### Requirements

- Node.js 18 or later
- npm

### Installation

```bash
git clone https://github.com/Luciano-programador/shopvue.git
cd shopvue
npm install
npm run dev
```

Open the local development URL shown by Vite in your browser.

### Production build

```bash
npm run build
npm run preview
```

## State management

The application uses Pinia to separate product and cart concerns.

### Cart store

- Add and remove products
- Increase and decrease quantities
- Calculate item count and total price
- Persist cart data in localStorage
- Control the cart drawer

### Products store

- Fetch products from the API
- Fall back to local mock data if the request fails
- Filter by category
- Search by product name
- Sort by price, rating, or name

## Accessibility and resilience

- Category filters expose their selected state through `aria-pressed`.
- The sort control has an accessible label for keyboard and assistive technology users.
- API failures are announced as an alert and provide a retry action while local fallback data remains available.
- Product images use descriptive alternative text and lazy loading.
- Cart actions provide product-specific labels for screen reader users.

## Design decisions

- A dark interface with a bright yellow accent creates a strong visual identity.
- CSS variables centralize the visual system and make future theming easier.
- Reusable components keep product, cart, and notification behavior separated.
- Loading and empty states are included to make the interface feel complete.
- The layout adapts to small screens without sacrificing the shopping flow.

## What this project demonstrates

- Component-based frontend development
- State management with Pinia
- API integration with a resilient fallback
- Responsive UI implementation
- Persistent client-side data
- Reusable composables
- Attention to interaction details and user experience

Built by [Luciano Castellanos](https://github.com/Luciano-programador).
