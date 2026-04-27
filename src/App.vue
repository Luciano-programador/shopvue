<template>
  <div id="app-root">
    <Navbar />
    <ProductList />
    <Cart />
    <ToastNotification />
  </div>
</template>

<script setup>
import Navbar from '@/components/Navbar.vue'
import ProductList from '@/components/ProductList.vue'
import Cart from '@/components/Cart.vue'
import ToastNotification from '@/components/ToastNotification.vue'
</script>

<style>
#app-root {
  min-height: 100vh;
}
</style>
