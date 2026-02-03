<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useSceneStore } from '@/stores/scene'
import { showToast } from 'vant'
import SceneSwitcher from '@/components/SceneSwitcher.vue'
import StoreCard from '@/components/StoreCard.vue'
import { getStoreList } from '@/api/store'

const router = useRouter()
const sceneStore = useSceneStore()

const stores = ref([])
const loading = ref(false)

onMounted(async () => {
  loading.value = true
  try {
    const res = await getStoreList()
    stores.value = res.list || []
  } finally {
    loading.value = false
  }
})

const handleStoreClick = (store) => {
  if (store.status === 'closed') {
    showToast('该门店暂未营业')
    return
  }
  sceneStore.setStore(store.id, store.name)
  router.push(`/menu/${store.id}`)
}
</script>

<template>
  <div class="home-page">
    <SceneSwitcher />

    <div class="page-container">
      <div class="page-header">
        <h1 class="page-title">选择门店</h1>
      </div>

      <div v-if="loading" class="loading-container">
        <van-loading type="spinner">加载中...</van-loading>
      </div>

      <div v-else class="store-list">
        <StoreCard
          v-for="store in stores"
          :key="store.id"
          :store="store"
          @click="handleStoreClick(store)"
        />
      </div>
    </div>
  </div>
</template>

<style scoped>
.home-page {
  min-height: 100vh;
  background: var(--color-background);
}

.page-container {
  padding-bottom: 20px;
}

.page-header {
  padding: 16px;
  background: white;
  margin-bottom: 8px;
}

.page-title {
  font-size: var(--font-size-large);
  font-weight: var(--font-weight-bold);
  color: var(--color-text-primary);
}

.loading-container {
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 60px 0;
}

.store-list {
  padding: 0 16px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}
</style>
