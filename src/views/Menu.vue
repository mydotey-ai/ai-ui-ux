<script setup>
import { ref, onMounted, computed } from 'vue'
import { useRoute } from 'vue-router'
import { useSceneStore } from '@/stores/scene'
import SceneSwitcher from '@/components/SceneSwitcher.vue'
import DishCard from '@/components/DishCard.vue'
import CartBar from '@/components/CartBar.vue'
import { getCategories, getDishesList } from '@/api/menu'

const route = useRoute()
const sceneStore = useSceneStore()

const storeId = route.params.storeId
const loading = ref(false)
const categories = ref([])
const dishes = ref([])
const activeCategoryId = ref(null)

onMounted(async () => {
  loading.value = true
  try {
    const [categoriesRes, dishesRes] = await Promise.all([
      getCategories(),
      getDishesList({ storeId })
    ])
    categories.value = categoriesRes
    dishes.value = dishesRes.list || []
    if (categories.value.length > 0) {
      activeCategoryId.value = categories.value[0].id
    }
  } finally {
    loading.value = false
  }
})

const currentDishes = computed(() => {
  if (!activeCategoryId.value) return []
  return dishes.value.filter(dish => dish.categoryId === activeCategoryId.value)
})

const handleCategoryClick = (categoryId) => {
  activeCategoryId.value = categoryId
}
</script>

<template>
  <div class="menu-page">
    <SceneSwitcher />

    <div class="menu-container">
      <div class="category-sidebar">
        <div
          v-for="category in categories"
          :key="category.id"
          class="category-item"
          :class="{ active: category.id === activeCategoryId }"
          @click="handleCategoryClick(category.id)"
        >
          {{ category.name }}
        </div>
      </div>

      <div class="dish-content">
        <div v-if="loading" class="loading-container">
          <van-loading type="spinner">加载中...</van-loading>
        </div>

        <div v-else class="dish-list">
          <DishCard
            v-for="dish in currentDishes"
            :key="dish.id"
            :dish="dish"
          />
        </div>
      </div>
    </div>

    <CartBar />
  </div>
</template>

<style scoped>
.menu-page {
  height: 100vh;
  display: flex;
  flex-direction: column;
  background: var(--color-background);
}

.menu-container {
  flex: 1;
  display: flex;
  overflow: hidden;
}

.category-sidebar {
  width: 80px;
  background: var(--color-background);
  overflow-y: auto;
  flex-shrink: 0;
}

.category-item {
  height: 50px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: var(--font-size-small);
  color: var(--color-text-secondary);
  cursor: pointer;
  background: white;
  border-left: 3px solid transparent;
}

.category-item.active {
  background: var(--color-background);
  color: var(--color-text-primary);
  font-weight: var(--font-weight-medium);
  border-left-color: var(--color-primary);
}

.dish-content {
  flex: 1;
  overflow-y: auto;
  background: white;
}

.loading-container {
  display: flex;
  justify-content: center;
  padding: 60px 0;
}

.dish-list {
  padding-bottom: 80px;
}
</style>
