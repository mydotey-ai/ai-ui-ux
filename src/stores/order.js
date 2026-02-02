import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useOrderStore = defineStore('order', () => {
  const currentOrderId = ref(null)
  const orderHistory = ref([])

  function setCurrentOrder(orderId) {
    currentOrderId.value = orderId
    if (orderId && !orderHistory.value.includes(orderId)) {
      orderHistory.value.unshift(orderId)
      if (orderHistory.value.length > 10) {
        orderHistory.value = orderHistory.value.slice(0, 10)
      }
    }
  }

  function clearCurrentOrder() {
    currentOrderId.value = null
  }

  function clearHistory() {
    orderHistory.value = []
  }

  return {
    currentOrderId, orderHistory,
    setCurrentOrder, clearCurrentOrder, clearHistory
  }
})
