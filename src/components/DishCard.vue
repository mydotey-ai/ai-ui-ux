<script setup>
import { computed } from 'vue'
import { useCartStore } from '@/stores/cart'

const props = defineProps({
  dish: {
    type: Object,
    required: true
  }
})

const cartStore = useCartStore()

const quantity = computed(() => cartStore.getItemQuantity(props.dish.id))

const handleAdd = () => {
  cartStore.addItem({
    dishId: props.dish.id,
    name: props.dish.name,
    price: props.dish.price
  })
}

const handleDecrease = () => {
  cartStore.decreaseItem(props.dish.id)
}
</script>

<template>
  <div class="dish-card">
    <img :src="dish.image" :alt="dish.name" class="dish-image" />
    <div class="dish-info">
      <h3 class="dish-name">{{ dish.name }}</h3>
      <p class="dish-desc">{{ dish.description }}</p>
      <div class="dish-footer">
        <span class="dish-price">¥{{ dish.price }}</span>
        <div class="dish-actions">
          <van-button
            v-if="quantity > 0"
            icon="minus"
            size="small"
            round
            type="primary"
            @click="handleDecrease"
          />
          <span v-if="quantity > 0" class="quantity">{{ quantity }}</span>
          <van-button
            icon="plus"
            size="small"
            round
            type="primary"
            @click="handleAdd"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.dish-card {
  display: flex;
  padding: 12px;
  background: white;
  border-bottom: 1px solid var(--color-border);
}

.dish-image {
  width: 80px;
  height: 80px;
  border-radius: var(--radius-sm);
  object-fit: cover;
  flex-shrink: 0;
}

.dish-info {
  flex: 1;
  margin-left: 12px;
  display: flex;
  flex-direction: column;
}

.dish-name {
  font-size: var(--font-size-medium);
  font-weight: var(--font-weight-medium);
  color: var(--color-text-primary);
  margin-bottom: 4px;
}

.dish-desc {
  font-size: var(--font-size-small);
  color: var(--color-text-secondary);
  margin-bottom: 8px;
  flex: 1;
}

.dish-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.dish-price {
  font-size: var(--font-size-medium);
  font-weight: var(--font-weight-bold);
  color: var(--color-price);
}

.dish-actions {
  display: flex;
  align-items: center;
  gap: 8px;
}

.quantity {
  min-width: 24px;
  text-align: center;
  font-weight: var(--font-weight-medium);
}
</style>
