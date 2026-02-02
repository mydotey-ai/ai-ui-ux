<script setup>
import { useSceneStore } from '@/stores/scene'

const sceneStore = useSceneStore()

const scenes = [
  { value: 'dine-in', label: '堂食' },
  { value: 'delivery', label: '外卖' },
  { value: 'pickup', label: '自提' }
]

const handleSceneChange = (scene) => {
  sceneStore.setScene(scene)
}
</script>

<template>
  <div class="scene-switcher">
    <div class="scene-tabs">
      <div
        v-for="scene in scenes"
        :key="scene.value"
        class="scene-tab"
        :class="{ active: sceneStore.currentScene === scene.value }"
        @click="handleSceneChange(scene.value)"
      >
        {{ scene.label }}
      </div>
    </div>
  </div>
</template>

<style scoped>
.scene-switcher {
  background: white;
  border-bottom: 1px solid var(--color-border);
}

.scene-tabs {
  display: flex;
  height: 44px;
}

.scene-tab {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: var(--font-size-base);
  color: var(--color-text-secondary);
  cursor: pointer;
  position: relative;
  transition: color 0.3s;
}

.scene-tab.active {
  color: var(--color-primary);
  font-weight: var(--font-weight-medium);
}

.scene-tab.active::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 40px;
  height: 3px;
  background: var(--color-primary);
  border-radius: 2px 2px 0 0;
}

.scene-tab:active {
  background: var(--color-background);
}
</style>
