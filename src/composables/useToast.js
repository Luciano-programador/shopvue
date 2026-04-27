import { ref } from 'vue'

const toasts = ref([])
let counter = 0

export function useToast() {
  function addToast(message, duration = 2500) {
    const id = ++counter
    toasts.value.push({ id, message })
    setTimeout(() => {
      toasts.value = toasts.value.filter(t => t.id !== id)
    }, duration)
  }

  return { toasts, addToast }
}
