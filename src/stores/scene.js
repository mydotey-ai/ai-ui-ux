import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useSceneStore = defineStore('scene', () => {
  const currentScene = ref('dine-in')
  const storeId = ref(null)
  const storeName = ref(null)
  const tableNumber = ref(null)
  const deliveryAddress = ref(null)
  const pickupTime = ref(null)

  function setScene(scene) {
    currentScene.value = scene
    if (scene !== 'dine-in') tableNumber.value = null
    if (scene !== 'delivery') deliveryAddress.value = null
    if (scene !== 'pickup') pickupTime.value = null
  }

  function setStore(id, name) {
    storeId.value = id
    storeName.value = name
  }

  function setTableNumber(number) {
    tableNumber.value = number
  }

  function setDeliveryAddress(address) {
    deliveryAddress.value = address
  }

  function setPickupTime(time) {
    pickupTime.value = time
  }

  function reset() {
    storeId.value = null
    storeName.value = null
    tableNumber.value = null
    deliveryAddress.value = null
    pickupTime.value = null
  }

  return {
    currentScene, storeId, storeName, tableNumber, deliveryAddress, pickupTime,
    setScene, setStore, setTableNumber, setDeliveryAddress, setPickupTime, reset
  }
})
