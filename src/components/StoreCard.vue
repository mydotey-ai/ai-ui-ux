<script setup>
defineProps({
  store: {
    type: Object,
    required: true
  }
})

const emit = defineEmits(['click'])

const handleClick = () => {
  emit('click')
}
</script>

<template>
  <div
    class="store-card"
    :class="{ disabled: store.status === 'closed' }"
    @click="handleClick"
  >
    <div class="store-info">
      <h3 class="store-name">{{ store.name }}</h3>
      <p class="store-address">{{ store.address }}</p>
      <p class="store-meta">
        <span>{{ store.businessHours }}</span>
        <span class="mx-2">·</span>
        <span>{{ store.distance }}</span>
      </p>
    </div>
    <div class="store-status">
      <span v-if="store.status === 'open'" class="status-badge open">营业中</span>
      <span v-else class="status-badge closed">休息中</span>
    </div>
  </div>
</template>

<style scoped>
.store-card {
  background: white;
  padding: 16px;
  border-radius: var(--radius-md);
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);
  display: flex;
  justify-content: space-between;
  align-items: center;
  cursor: pointer;
  transition: all 0.3s;
}

.store-card:active {
  transform: scale(0.98);
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.1);
}

.store-card.disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.store-card.disabled:active {
  transform: none;
}

.store-info {
  flex: 1;
}

.store-name {
  font-size: var(--font-size-medium);
  font-weight: var(--font-weight-medium);
  color: var(--color-text-primary);
  margin-bottom: 8px;
}

.store-address {
  font-size: var(--font-size-small);
  color: var(--color-text-secondary);
  margin-bottom: 4px;
}

.store-meta {
  font-size: var(--font-size-small);
  color: var(--color-text-secondary);
}

.store-status {
  margin-left: 16px;
}

.status-badge {
  display: inline-block;
  padding: 4px 12px;
  border-radius: 12px;
  font-size: var(--font-size-small);
  font-weight: var(--font-weight-medium);
}

.status-badge.open {
  background: #e8f8f0;
  color: var(--color-success);
}

.status-badge.closed {
  background: #f5f5f5;
  color: var(--color-text-secondary);
}
</style>
