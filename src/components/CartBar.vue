<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useCartStore } from '@/stores/cart'

const router = useRouter()
const cartStore = useCartStore()

const isEmpty = computed(() => cartStore.itemCount === 0)

const goToCart = () => {
  if (!isEmpty.value) {
    router.push('/cart')
  }
}
</script>

<template>
  <div class="cart-bar fixed-bottom safe-area-bottom">
    <div class="cart-info" @click="goToCart">
      <div class="cart-icon-wrapper">
        <van-icon name="shopping-cart-o" size="24" />
        <van-badge v-if="!isEmpty" :content="cartStore.itemCount" />
      </div>
      <span class="cart-price">¥{{ cartStore.total.toFixed(2) }}</span>
    </div>
    <van-button
      type="success"
      :disabled="isEmpty"
      @click="goToCart"
    >
      去结算
    </van-button>
  </div>
</template>

<style scoped>
.cart-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 16px;
  height: 60px;
}

.cart-info {
  display: flex;
  align-items: center;
  gap: 12px;
  cursor: pointer;
}

.cart-icon-wrapper {
  position: relative;
}

.cart-price {
  font-size: var(--font-size-medium);
  font-weight: var(--font-weight-bold);
  color: var(--color-text-primary);
}
</style>
