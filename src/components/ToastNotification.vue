<template>
  <Teleport to="body">
    <div class="toast-container">
      <TransitionGroup name="toast">
        <div v-for="toast in toasts" :key="toast.id" class="toast">
          <span class="dot"></span>
          {{ toast.message }}
        </div>
      </TransitionGroup>
    </div>
  </Teleport>
</template>

<script setup>
import { useToast } from '@/composables/useToast'
const { toasts } = useToast()
</script>

<style scoped>
.toast-container {
  position: fixed;
  bottom: 24px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 9999;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  pointer-events: none;
}

.toast {
  background: var(--bg-card);
  border: 1px solid rgba(var(--accent-rgb), 0.2);
  color: var(--text-primary);
  padding: 10px 20px;
  border-radius: 10px;
  font-size: 0.835rem;
  display: flex;
  align-items: center;
  gap: 10px;
  box-shadow: 0 8px 32px rgba(0,0,0,0.5), 0 0 0 1px rgba(var(--accent-rgb), 0.1);
  white-space: nowrap;
  max-width: 90vw;
  text-overflow: ellipsis;
  overflow: hidden;
}

.dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--accent);
  flex-shrink: 0;
  animation: pulse 1s infinite;
}

.toast-enter-active { animation: fadeIn 0.35s var(--ease-bounce); }
.toast-leave-active { transition: all 0.25s var(--ease); }
.toast-leave-to { opacity: 0; transform: translateY(10px) scale(0.95); }
.toast-move { transition: transform 0.3s var(--ease); }
</style>
