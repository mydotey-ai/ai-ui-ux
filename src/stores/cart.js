import { defineStore } from 'pinia'
import { ref, computed, watch } from 'vue'
import { storage } from '@/utils/storage'

export const useCartStore = defineStore('cart', () => {
  const items = ref([])

  const loadFromStorage = () => {
    const saved = storage.get()
    if (saved && Array.isArray(saved)) {
      items.value = saved
    }
  }

  loadFromStorage()

  watch(items, (newItems) => {
    storage.set(newItems)
  }, { deep: true })

  const itemCount = computed(() => {
    return items.value.reduce((sum, item) => sum + item.quantity, 0)
  })

  const total = computed(() => {
    return items.value.reduce((sum, item) => {
      return sum + (item.price * item.quantity)
    }, 0)
  })

  function addItem(dish) {
    const existingItem = items.value.find(item => item.dishId === dish.dishId)
    if (existingItem) {
      existingItem.quantity++
    } else {
      items.value.push({
        dishId: dish.dishId,
        name: dish.name,
        price: dish.price,
        quantity: 1,
        specs: dish.specs || ''
      })
    }
  }

  function decreaseItem(dishId) {
    const item = items.value.find(i => i.dishId === dishId)
    if (item) {
      item.quantity--
      if (item.quantity <= 0) {
        removeItem(dishId)
      }
    }
  }

  function removeItem(dishId) {
    const index = items.value.findIndex(i => i.dishId === dishId)
    if (index > -1) {
      items.value.splice(index, 1)
    }
  }

  function updateQuantity(dishId, quantity) {
    const item = items.value.find(i => i.dishId === dishId)
    if (item) {
      if (quantity <= 0) {
        removeItem(dishId)
      } else {
        item.quantity = quantity
      }
    }
  }

  function clear() {
    items.value = []
    storage.clear()
  }

  function getItemQuantity(dishId) {
    const item = items.value.find(i => i.dishId === dishId)
    return item ? item.quantity : 0
  }

  return {
    items, itemCount, total,
    addItem, decreaseItem, removeItem, updateQuantity, clear, getItemQuantity
  }
})
