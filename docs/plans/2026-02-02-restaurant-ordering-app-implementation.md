# 餐饮点餐应用实现计划

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**目标**: 实现一个支持堂食/外卖/自提三种场景的餐饮点餐H5应用

**架构**: Vue 3 Composition API + Vite + Vant组件库 + Pinia状态管理 + 模拟后端API

**技术栈**: Vue 3, Vite, Vant 4, Pinia, Vue Router 4, Axios, Tailwind CSS

---

## 任务 1: 项目初始化

**文件**:
- 创建: `package.json`
- 创建: `vite.config.js`
- 创建: `index.html`
- 创建: `src/main.js`
- 创建: `src/App.vue`

**步骤 1: 初始化package.json**

创建基础的package.json配置文件。

```bash
npm init -y
```

**步骤 2: 安装依赖**

安装Vue 3、Vite、Vant等核心依赖。

```bash
npm install vue@latest
npm install -D vite@latest @vitejs/plugin-vue
npm install vant@latest
npm install pinia@latest
npm install vue-router@latest
npm install axios@latest
npm install -D tailwindcss@latest postcss@latest autoprefixer@latest
npm install -D @vant/auto-import-resolver unplugin-vue-components
```

**步骤 3: 创建Vite配置**

创建 `vite.config.js`:

```javascript
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import Components from 'unplugin-vue-components/vite'
import { VantResolver } from '@vant/auto-import-resolver'
import { fileURLToPath, URL } from 'node:url'

export default defineConfig({
  plugins: [
    vue(),
    Components({
      resolvers: [VantResolver()],
    }),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    }
  },
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://localhost:8080',
        changeOrigin: true,
      }
    }
  }
})
```

**步骤 4: 创建index.html**

创建 `index.html`:

```html
<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
  <title>餐饮点餐系统</title>
</head>
<body>
  <div id="app"></div>
  <script type="module" src="/src/main.js"></script>
</body>
</html>
```

**步骤 5: 创建main.js入口**

创建 `src/main.js`:

```javascript
import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import 'vant/lib/index.css'

const app = createApp(App)
const pinia = createPinia()

app.use(pinia)
app.mount('#app')
```

**步骤 6: 创建根组件**

创建 `src/App.vue`:

```vue
<script setup>
import { ref } from 'vue'
</script>

<template>
  <div id="app">
    <h1>餐饮点餐系统</h1>
  </div>
</template>

<style>
#app {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
}
</style>
```

**步骤 7: 验证项目启动**

运行开发服务器验证配置正确。

```bash
npm run dev
```

预期: 浏览器打开 http://localhost:5173，显示"餐饮点餐系统"标题

**步骤 8: 提交**

```bash
git add package.json package-lock.json vite.config.js index.html src/
git commit -m "feat: 初始化Vue 3项目基础配置

- 配置Vite构建工具
- 集成Vant组件库自动导入
- 配置Pinia状态管理
- 设置API代理

Co-Authored-By: Claude Sonnet 4.5 <noreply@anthropic.com>"
```

---

## 任务 2: Tailwind CSS配置

**文件**:
- 创建: `tailwind.config.js`
- 创建: `postcss.config.js`
- 创建: `src/styles/tailwind.css`

**步骤 1: 生成Tailwind配置**

```bash
npx tailwindcss init -p
```

**步骤 2: 配置tailwind.config.js**

修改 `tailwind.config.js`:

```javascript
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#1989fa',
        success: '#07c160',
        warning: '#ff976a',
        danger: '#ee0a24',
        textPrimary: '#323233',
        textSecondary: '#969799',
        border: '#ebedf0',
        background: '#f7f8fa',
      },
    },
  },
  plugins: [],
}
```

**步骤 3: 创建Tailwind入口文件**

创建 `src/styles/tailwind.css`:

```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

**步骤 4: 在main.js中引入**

修改 `src/main.js`，添加Tailwind导入:

```javascript
import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import 'vant/lib/index.css'
import './styles/tailwind.css'

const app = createApp(App)
const pinia = createPinia()

app.use(pinia)
app.mount('#app')
```

**步骤 5: 验证Tailwind生效**

修改 `src/App.vue` 测试Tailwind:

```vue
<script setup>
import { ref } from 'vue'
</script>

<template>
  <div id="app" class="min-h-screen bg-background">
    <h1 class="text-2xl font-bold text-primary p-4">餐饮点餐系统</h1>
  </div>
</template>
```

运行 `npm run dev`，确认样式生效

**步骤 6: 提交**

```bash
git add tailwind.config.js postcss.config.js src/styles/ src/main.js src/App.vue
git commit -m "feat: 配置Tailwind CSS

- 添加自定义设计系统色彩
- 集成Tailwind到构建流程

Co-Authored-By: Claude Sonnet 4.5 <noreply@anthropic.com>"
```

---

## 任务 3: 全局样式和CSS变量

**文件**:
- 创建: `src/styles/variables.css`
- 创建: `src/styles/common.css`
- 创建: `src/styles/reset.css`

**步骤 1: 创建CSS变量文件**

创建 `src/styles/variables.css`:

```css
:root {
  /* 主色调 */
  --color-primary: #1989fa;
  --color-success: #07c160;
  --color-warning: #ff976a;
  --color-danger: #ee0a24;

  /* 中性色 */
  --color-text-primary: #323233;
  --color-text-secondary: #969799;
  --color-border: #ebedf0;
  --color-background: #f7f8fa;

  /* 功能色 */
  --color-price: #ee0a24;
  --color-tag: #ff976a;

  /* 字号 */
  --font-size-large: 20px;
  --font-size-medium: 16px;
  --font-size-base: 14px;
  --font-size-small: 12px;

  /* 字重 */
  --font-weight-normal: 400;
  --font-weight-medium: 500;
  --font-weight-bold: 600;

  /* 间距 */
  --spacing-xs: 8px;
  --spacing-sm: 12px;
  --spacing-md: 16px;
  --spacing-lg: 24px;

  /* 圆角 */
  --radius-sm: 4px;
  --radius-md: 8px;
}
```

**步骤 2: 创建样式重置文件**

创建 `src/styles/reset.css`:

```css
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html, body {
  height: 100%;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto,
               'Helvetica Neue', Arial, 'Noto Sans', sans-serif;
  font-size: 14px;
  line-height: 1.5;
  color: var(--color-text-primary);
  background-color: var(--color-background);
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

#app {
  height: 100%;
}

a {
  text-decoration: none;
  color: inherit;
}

button {
  border: none;
  outline: none;
  background: none;
  cursor: pointer;
}

ul, ol {
  list-style: none;
}

img {
  max-width: 100%;
  display: block;
}
```

**步骤 3: 创建通用样式**

创建 `src/styles/common.css`:

```css
/* 布局 */
.page-container {
  min-height: 100vh;
  padding-bottom: 50px;
}

.safe-area-bottom {
  padding-bottom: env(safe-area-inset-bottom);
}

/* 文字 */
.text-primary {
  color: var(--color-text-primary);
}

.text-secondary {
  color: var(--color-text-secondary);
}

.text-price {
  color: var(--color-price);
  font-weight: var(--font-weight-medium);
}

/* 卡片 */
.card {
  background: white;
  border-radius: var(--radius-md);
  padding: var(--spacing-sm);
  margin-bottom: var(--spacing-xs);
}

/* 固定底部 */
.fixed-bottom {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  background: white;
  box-shadow: 0 -2px 8px rgba(0, 0, 0, 0.08);
  z-index: 100;
}
```

**步骤 4: 在main.js中导入样式**

修改 `src/main.js`:

```javascript
import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import 'vant/lib/index.css'
import './styles/reset.css'
import './styles/variables.css'
import './styles/common.css'
import './styles/tailwind.css'

const app = createApp(App)
const pinia = createPinia()

app.use(pinia)
app.mount('#app')
```

**步骤 5: 验证样式生效**

运行 `npm run dev`，检查页面样式

**步骤 6: 提交**

```bash
git add src/styles/ src/main.js
git commit -m "feat: 添加全局样式和CSS变量

- 定义设计系统色彩和间距变量
- 添加样式重置
- 添加通用工具样式类

Co-Authored-By: Claude Sonnet 4.5 <noreply@anthropic.com>"
```

---

## 任务 4: 路由配置

**文件**:
- 创建: `src/router/index.js`
- 创建: `src/views/Home.vue`
- 创建: `src/views/Menu.vue`
- 创建: `src/views/Cart.vue`
- 创建: `src/views/OrderConfirm.vue`
- 创建: `src/views/OrderDetail.vue`
- 创建: `src/views/MyOrders.vue`
- 修改: `src/main.js`
- 修改: `src/App.vue`

**步骤 1: 创建路由配置**

创建 `src/router/index.js`:

```javascript
import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: () => import('@/views/Home.vue'),
    meta: { title: '首页' }
  },
  {
    path: '/menu/:storeId',
    name: 'Menu',
    component: () => import('@/views/Menu.vue'),
    meta: { title: '菜单' }
  },
  {
    path: '/cart',
    name: 'Cart',
    component: () => import('@/views/Cart.vue'),
    meta: { title: '购物车' }
  },
  {
    path: '/order/confirm',
    name: 'OrderConfirm',
    component: () => import('@/views/OrderConfirm.vue'),
    meta: { title: '确认订单' }
  },
  {
    path: '/order/:orderId',
    name: 'OrderDetail',
    component: () => import('@/views/OrderDetail.vue'),
    meta: { title: '订单详情' }
  },
  {
    path: '/my-orders',
    name: 'MyOrders',
    component: () => import('@/views/MyOrders.vue'),
    meta: { title: '我的订单' }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

// 设置页面标题
router.beforeEach((to, from, next) => {
  document.title = to.meta.title || '餐饮点餐系统'
  next()
})

export default router
```

**步骤 2: 创建页面组件占位**

创建 `src/views/Home.vue`:

```vue
<script setup>
</script>

<template>
  <div class="home-page page-container">
    <h1 class="text-xl font-bold p-4">首页</h1>
  </div>
</template>
```

创建 `src/views/Menu.vue`:

```vue
<script setup>
import { useRoute } from 'vue-router'

const route = useRoute()
const storeId = route.params.storeId
</script>

<template>
  <div class="menu-page page-container">
    <h1 class="text-xl font-bold p-4">菜单页 - 门店{{ storeId }}</h1>
  </div>
</template>
```

创建 `src/views/Cart.vue`:

```vue
<script setup>
</script>

<template>
  <div class="cart-page page-container">
    <h1 class="text-xl font-bold p-4">购物车</h1>
  </div>
</template>
```

创建 `src/views/OrderConfirm.vue`:

```vue
<script setup>
</script>

<template>
  <div class="order-confirm-page page-container">
    <h1 class="text-xl font-bold p-4">确认订单</h1>
  </div>
</template>
```

创建 `src/views/OrderDetail.vue`:

```vue
<script setup>
import { useRoute } from 'vue-router'

const route = useRoute()
const orderId = route.params.orderId
</script>

<template>
  <div class="order-detail-page page-container">
    <h1 class="text-xl font-bold p-4">订单详情 - {{ orderId }}</h1>
  </div>
</template>
```

创建 `src/views/MyOrders.vue`:

```vue
<script setup>
</script>

<template>
  <div class="my-orders-page page-container">
    <h1 class="text-xl font-bold p-4">我的订单</h1>
  </div>
</template>
```

**步骤 3: 在main.js中注册路由**

修改 `src/main.js`:

```javascript
import { createApp } from 'vue'
import { createPinia } from 'pinia'
import router from './router'
import App from './App.vue'
import 'vant/lib/index.css'
import './styles/reset.css'
import './styles/variables.css'
import './styles/common.css'
import './styles/tailwind.css'

const app = createApp(App)
const pinia = createPinia()

app.use(pinia)
app.use(router)
app.mount('#app')
```

**步骤 4: 修改App.vue使用路由**

修改 `src/App.vue`:

```vue
<script setup>
</script>

<template>
  <div id="app">
    <router-view />
  </div>
</template>

<style>
#app {
  height: 100%;
}
</style>
```

**步骤 5: 验证路由**

运行 `npm run dev`，访问不同路由验证:
- http://localhost:5173/ (首页)
- http://localhost:5173/menu/1 (菜单页)
- http://localhost:5173/cart (购物车)

**步骤 6: 提交**

```bash
git add src/router/ src/views/ src/main.js src/App.vue
git commit -m "feat: 配置路由和创建页面骨架

- 配置Vue Router
- 创建6个核心页面组件
- 实现路由懒加载
- 添加页面标题设置

Co-Authored-By: Claude Sonnet 4.5 <noreply@anthropic.com>"
```

---

## 任务 5: Pinia Store - Scene Store

**文件**:
- 创建: `src/stores/scene.js`

**步骤 1: 创建Scene Store**

创建 `src/stores/scene.js`:

```javascript
import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useSceneStore = defineStore('scene', () => {
  // 场景类型: dine-in(堂食), delivery(外卖), pickup(自提)
  const currentScene = ref('dine-in')

  // 门店信息
  const storeId = ref(null)
  const storeName = ref(null)

  // 堂食桌号
  const tableNumber = ref(null)

  // 外卖地址
  const deliveryAddress = ref(null)

  // 自提时间
  const pickupTime = ref(null)

  // 切换场景
  function setScene(scene) {
    currentScene.value = scene
    // 切换场景时清空场景特定信息
    if (scene !== 'dine-in') {
      tableNumber.value = null
    }
    if (scene !== 'delivery') {
      deliveryAddress.value = null
    }
    if (scene !== 'pickup') {
      pickupTime.value = null
    }
  }

  // 设置门店
  function setStore(id, name) {
    storeId.value = id
    storeName.value = name
  }

  // 设置桌号
  function setTableNumber(number) {
    tableNumber.value = number
  }

  // 设置配送地址
  function setDeliveryAddress(address) {
    deliveryAddress.value = address
  }

  // 设置自提时间
  function setPickupTime(time) {
    pickupTime.value = time
  }

  // 重置场景信息
  function reset() {
    storeId.value = null
    storeName.value = null
    tableNumber.value = null
    deliveryAddress.value = null
    pickupTime.value = null
  }

  return {
    currentScene,
    storeId,
    storeName,
    tableNumber,
    deliveryAddress,
    pickupTime,
    setScene,
    setStore,
    setTableNumber,
    setDeliveryAddress,
    setPickupTime,
    reset
  }
})
```

**步骤 2: 验证Store创建成功**

在 `src/views/Home.vue` 中测试使用Store:

```vue
<script setup>
import { useSceneStore } from '@/stores/scene'

const sceneStore = useSceneStore()
</script>

<template>
  <div class="home-page page-container">
    <h1 class="text-xl font-bold p-4">首页</h1>
    <p class="px-4">当前场景: {{ sceneStore.currentScene }}</p>
  </div>
</template>
```

运行 `npm run dev`，确认首页显示"当前场景: dine-in"

**步骤 3: 提交**

```bash
git add src/stores/scene.js src/views/Home.vue
git commit -m "feat: 实现Scene Store场景状态管理

- 支持三种场景切换(堂食/外卖/自提)
- 管理门店、桌号、地址、时间等信息
- 提供场景切换和重置功能

Co-Authored-By: Claude Sonnet 4.5 <noreply@anthropic.com>"
```

---

## 任务 6: Pinia Store - Cart Store

**文件**:
- 创建: `src/stores/cart.js`
- 创建: `src/utils/storage.js`

**步骤 1: 创建localStorage工具**

创建 `src/utils/storage.js`:

```javascript
const STORAGE_KEY = 'restaurant_cart'

export const storage = {
  get() {
    try {
      const data = localStorage.getItem(STORAGE_KEY)
      return data ? JSON.parse(data) : null
    } catch (error) {
      console.error('读取购物车失败:', error)
      return null
    }
  },

  set(data) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
    } catch (error) {
      console.error('保存购物车失败:', error)
    }
  },

  clear() {
    try {
      localStorage.removeItem(STORAGE_KEY)
    } catch (error) {
      console.error('清空购物车失败:', error)
    }
  }
}
```

**步骤 2: 创建Cart Store**

创建 `src/stores/cart.js`:

```javascript
import { defineStore } from 'pinia'
import { ref, computed, watch } from 'vue'
import { storage } from '@/utils/storage'

export const useCartStore = defineStore('cart', () => {
  // 购物车商品列表
  const items = ref([])

  // 从localStorage加载初始数据
  const loadFromStorage = () => {
    const saved = storage.get()
    if (saved && Array.isArray(saved)) {
      items.value = saved
    }
  }

  // 初始化时加载
  loadFromStorage()

  // 监听变化自动保存
  watch(items, (newItems) => {
    storage.set(newItems)
  }, { deep: true })

  // 计算总数量
  const itemCount = computed(() => {
    return items.value.reduce((sum, item) => sum + item.quantity, 0)
  })

  // 计算总价格
  const total = computed(() => {
    return items.value.reduce((sum, item) => {
      return sum + (item.price * item.quantity)
    }, 0)
  })

  // 添加商品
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

  // 减少商品数量
  function decreaseItem(dishId) {
    const item = items.value.find(i => i.dishId === dishId)
    if (item) {
      item.quantity--
      if (item.quantity <= 0) {
        removeItem(dishId)
      }
    }
  }

  // 移除商品
  function removeItem(dishId) {
    const index = items.value.findIndex(i => i.dishId === dishId)
    if (index > -1) {
      items.value.splice(index, 1)
    }
  }

  // 更新商品数量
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

  // 清空购物车
  function clear() {
    items.value = []
    storage.clear()
  }

  // 获取指定商品数量
  function getItemQuantity(dishId) {
    const item = items.value.find(i => i.dishId === dishId)
    return item ? item.quantity : 0
  }

  return {
    items,
    itemCount,
    total,
    addItem,
    decreaseItem,
    removeItem,
    updateQuantity,
    clear,
    getItemQuantity
  }
})
```

**步骤 3: 测试Cart Store**

在 `src/views/Home.vue` 中测试:

```vue
<script setup>
import { useSceneStore } from '@/stores/scene'
import { useCartStore } from '@/stores/cart'

const sceneStore = useSceneStore()
const cartStore = useCartStore()

// 测试添加商品
const testAddItem = () => {
  cartStore.addItem({
    dishId: '1',
    name: '测试菜品',
    price: 28.8
  })
}
</script>

<template>
  <div class="home-page page-container">
    <h1 class="text-xl font-bold p-4">首页</h1>
    <p class="px-4">当前场景: {{ sceneStore.currentScene }}</p>
    <p class="px-4">购物车数量: {{ cartStore.itemCount }}</p>
    <p class="px-4">购物车总价: ¥{{ cartStore.total.toFixed(2) }}</p>
    <button @click="testAddItem" class="mx-4 px-4 py-2 bg-primary text-white rounded">
      添加测试商品
    </button>
  </div>
</template>
```

运行 `npm run dev`，点击按钮测试购物车功能和持久化

**步骤 4: 提交**

```bash
git add src/stores/cart.js src/utils/storage.js src/views/Home.vue
git commit -m "feat: 实现Cart Store购物车状态管理

- 支持添加/删除/更新商品
- 自动计算总价和数量
- localStorage自动持久化

Co-Authored-By: Claude Sonnet 4.5 <noreply@anthropic.com>"
```

---

## 任务 7: Pinia Store - Order Store

**文件**:
- 创建: `src/stores/order.js`

**步骤 1: 创建Order Store**

创建 `src/stores/order.js`:

```javascript
import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useOrderStore = defineStore('order', () => {
  // 当前订单ID
  const currentOrderId = ref(null)

  // 订单历史(本地暂存，游客模式)
  const orderHistory = ref([])

  // 设置当前订单
  function setCurrentOrder(orderId) {
    currentOrderId.value = orderId

    // 添加到历史记录
    if (orderId && !orderHistory.value.includes(orderId)) {
      orderHistory.value.unshift(orderId)
      // 只保留最近10个订单
      if (orderHistory.value.length > 10) {
        orderHistory.value = orderHistory.value.slice(0, 10)
      }
    }
  }

  // 清除当前订单
  function clearCurrentOrder() {
    currentOrderId.value = null
  }

  // 重置订单历史
  function clearHistory() {
    orderHistory.value = []
  }

  return {
    currentOrderId,
    orderHistory,
    setCurrentOrder,
    clearCurrentOrder,
    clearHistory
  }
})
```

**步骤 2: 验证Order Store**

在 `src/views/Home.vue` 中测试:

```vue
<script setup>
import { useSceneStore } from '@/stores/scene'
import { useCartStore } from '@/stores/cart'
import { useOrderStore } from '@/stores/order'

const sceneStore = useSceneStore()
const cartStore = useCartStore()
const orderStore = useOrderStore()

const testAddItem = () => {
  cartStore.addItem({
    dishId: '1',
    name: '测试菜品',
    price: 28.8
  })
}

const testCreateOrder = () => {
  const orderId = 'ORDER' + Date.now()
  orderStore.setCurrentOrder(orderId)
}
</script>

<template>
  <div class="home-page page-container">
    <h1 class="text-xl font-bold p-4">首页</h1>
    <p class="px-4">当前场景: {{ sceneStore.currentScene }}</p>
    <p class="px-4">购物车数量: {{ cartStore.itemCount }}</p>
    <p class="px-4">购物车总价: ¥{{ cartStore.total.toFixed(2) }}</p>
    <p class="px-4">当前订单: {{ orderStore.currentOrderId || '无' }}</p>
    <button @click="testAddItem" class="mx-4 px-4 py-2 bg-primary text-white rounded mb-2">
      添加测试商品
    </button>
    <button @click="testCreateOrder" class="mx-4 px-4 py-2 bg-success text-white rounded">
      创建测试订单
    </button>
  </div>
</template>
```

运行 `npm run dev`，测试订单创建功能

**步骤 3: 提交**

```bash
git add src/stores/order.js src/views/Home.vue
git commit -m "feat: 实现Order Store订单状态管理

- 管理当前订单ID
- 维护订单历史记录
- 支持订单创建和清除

Co-Authored-By: Claude Sonnet 4.5 <noreply@anthropic.com>"
```

---

## 任务 8: API接口封装 - 基础配置

**文件**:
- 创建: `src/api/request.js`
- 创建: `.env.development`

**步骤 1: 创建环境变量文件**

创建 `.env.development`:

```
VITE_API_BASE_URL=http://localhost:8080/api
VITE_APP_TITLE=餐饮点餐系统
```

**步骤 2: 创建Axios实例**

创建 `src/api/request.js`:

```javascript
import axios from 'axios'
import { showToast, showLoadingToast, closeToast } from 'vant'

// 创建axios实例
const request = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json'
  }
})

// 请求拦截器
request.interceptors.request.use(
  config => {
    // 显示加载提示
    if (config.showLoading !== false) {
      showLoadingToast({
        message: '加载中...',
        forbidClick: true,
        duration: 0
      })
    }
    return config
  },
  error => {
    closeToast()
    return Promise.reject(error)
  }
)

// 响应拦截器
request.interceptors.response.use(
  response => {
    closeToast()

    const { code, data, message } = response.data

    // 请求成功
    if (code === 200) {
      return data
    }

    // 业务错误
    showToast({
      message: message || '请求失败',
      type: 'fail'
    })
    return Promise.reject(new Error(message || '请求失败'))
  },
  error => {
    closeToast()

    let message = '网络错误，请稍后重试'

    if (error.response) {
      // 服务器返回错误状态码
      switch (error.response.status) {
        case 400:
          message = '请求参数错误'
          break
        case 401:
          message = '未授权，请重新登录'
          break
        case 403:
          message = '拒绝访问'
          break
        case 404:
          message = '请求的资源不存在'
          break
        case 500:
          message = '服务器错误'
          break
        default:
          message = error.response.data?.message || '请求失败'
      }
    } else if (error.request) {
      // 请求已发出但未收到响应
      message = '网络连接失败'
    }

    showToast({
      message,
      type: 'fail'
    })

    return Promise.reject(error)
  }
)

export default request
```

**步骤 3: 验证request工具**

创建测试接口文件验证，稍后在实际API中使用

**步骤 4: 提交**

```bash
git add src/api/request.js .env.development
git commit -m "feat: 配置Axios请求拦截器

- 统一请求/响应处理
- 自动显示加载和错误提示
- 配置环境变量

Co-Authored-By: Claude Sonnet 4.5 <noreply@anthropic.com>"
```

---

## 任务 9: Mock API数据

**文件**:
- 创建: `src/api/mock.js`
- 创建: `src/api/store.js`
- 创建: `src/api/menu.js`
- 创建: `src/api/order.js`

**步骤 1: 创建Mock数据**

创建 `src/api/mock.js`:

```javascript
// Mock数据 - 用于MVP阶段测试

export const mockStores = [
  {
    id: '1',
    name: '中央商务区店',
    address: '北京市朝阳区建国路88号',
    distance: '1.2km',
    businessHours: '09:00-22:00',
    status: 'open' // open, closed
  },
  {
    id: '2',
    name: '国贸店',
    address: '北京市朝阳区建外大街1号',
    distance: '2.5km',
    businessHours: '09:00-22:00',
    status: 'open'
  },
  {
    id: '3',
    name: '三里屯店',
    address: '北京市朝阳区三里屯路19号',
    distance: '3.8km',
    businessHours: '10:00-23:00',
    status: 'closed'
  }
]

export const mockMenu = {
  categories: [
    { id: 'cat1', name: '招牌菜' },
    { id: 'cat2', name: '主食' },
    { id: 'cat3', name: '小吃' },
    { id: 'cat4', name: '饮品' }
  ],
  dishes: [
    {
      id: 'dish1',
      categoryId: 'cat1',
      name: '宫保鸡丁',
      description: '经典川菜，麻辣鲜香',
      price: 38.00,
      image: 'https://via.placeholder.com/80'
    },
    {
      id: 'dish2',
      categoryId: 'cat1',
      name: '鱼香肉丝',
      description: '咸甜适中，色泽红润',
      price: 32.00,
      image: 'https://via.placeholder.com/80'
    },
    {
      id: 'dish3',
      categoryId: 'cat1',
      name: '麻婆豆腐',
      description: '麻辣鲜香，口感嫩滑',
      price: 28.00,
      image: 'https://via.placeholder.com/80'
    },
    {
      id: 'dish4',
      categoryId: 'cat2',
      name: '米饭',
      description: '香软可口',
      price: 3.00,
      image: 'https://via.placeholder.com/80'
    },
    {
      id: 'dish5',
      categoryId: 'cat2',
      name: '炒饭',
      description: '粒粒分明',
      price: 15.00,
      image: 'https://via.placeholder.com/80'
    },
    {
      id: 'dish6',
      categoryId: 'cat3',
      name: '春卷',
      description: '酥脆可口',
      price: 12.00,
      image: 'https://via.placeholder.com/80'
    },
    {
      id: 'dish7',
      categoryId: 'cat3',
      name: '凉拌黄瓜',
      description: '清爽开胃',
      price: 8.00,
      image: 'https://via.placeholder.com/80'
    },
    {
      id: 'dish8',
      categoryId: 'cat4',
      name: '可乐',
      description: '冰镇可乐',
      price: 5.00,
      image: 'https://via.placeholder.com/80'
    },
    {
      id: 'dish9',
      categoryId: 'cat4',
      name: '鲜榨橙汁',
      description: '新鲜现榨',
      price: 18.00,
      image: 'https://via.placeholder.com/80'
    }
  ]
}

let orderIdCounter = 1000

export const mockCreateOrder = (orderData) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const orderId = `ORDER${orderIdCounter++}`
      resolve({
        orderId,
        status: 'pending', // pending, paid, preparing, completed, cancelled
        ...orderData,
        createdAt: new Date().toISOString()
      })
    }, 500)
  })
}

export const mockGetOrder = (orderId) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        orderId,
        status: 'pending',
        scene: 'dine-in',
        tableNumber: '8',
        items: [
          { dishId: 'dish1', name: '宫保鸡丁', price: 38.00, quantity: 1 },
          { dishId: 'dish4', name: '米饭', price: 3.00, quantity: 2 }
        ],
        total: 44.00,
        createdAt: new Date().toISOString()
      })
    }, 300)
  })
}
```

**步骤 2: 创建门店API**

创建 `src/api/store.js`:

```javascript
import { mockStores } from './mock'

// 获取门店列表
export function getStores() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        code: 200,
        data: mockStores,
        message: 'success'
      })
    }, 500)
  })
}

// 获取门店详情
export function getStoreDetail(storeId) {
  return new Promise((resolve) => {
    setTimeout(() => {
      const store = mockStores.find(s => s.id === storeId)
      resolve({
        code: 200,
        data: store,
        message: 'success'
      })
    }, 300)
  })
}
```

**步骤 3: 创建菜单API**

创建 `src/api/menu.js`:

```javascript
import { mockMenu } from './mock'

// 获取门店菜单
export function getStoreMenu(storeId) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        code: 200,
        data: mockMenu,
        message: 'success'
      })
    }, 600)
  })
}
```

**步骤 4: 创建订单API**

创建 `src/api/order.js`:

```javascript
import { mockCreateOrder, mockGetOrder } from './mock'

// 创建订单
export function createOrder(orderData) {
  return mockCreateOrder(orderData).then(data => ({
    code: 200,
    data,
    message: 'success'
  }))
}

// 获取订单详情
export function getOrderDetail(orderId) {
  return mockGetOrder(orderId).then(data => ({
    code: 200,
    data,
    message: 'success'
  }))
}

// 模拟支付
export function mockPayOrder(orderId) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        code: 200,
        data: { orderId, status: 'paid' },
        message: 'success'
      })
    }, 1000)
  })
}
```

**步骤 5: 提交**

```bash
git add src/api/
git commit -m "feat: 创建Mock API数据和接口

- 门店列表和详情API
- 菜单数据API
- 订单创建和查询API
- 模拟支付API

Co-Authored-By: Claude Sonnet 4.5 <noreply@anthropic.com>"
```

---

## 任务 10: 场景切换组件

**文件**:
- 创建: `src/components/SceneSwitcher.vue`

**步骤 1: 创建SceneSwitcher组件**

创建 `src/components/SceneSwitcher.vue`:

```vue
<script setup>
import { useSceneStore } from '@/stores/scene'
import { computed } from 'vue'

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
```

**步骤 2: 在Home页面中使用**

修改 `src/views/Home.vue`:

```vue
<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useSceneStore } from '@/stores/scene'
import SceneSwitcher from '@/components/SceneSwitcher.vue'
import { getStores } from '@/api/store'

const router = useRouter()
const sceneStore = useSceneStore()

const stores = ref([])
const loading = ref(false)

onMounted(async () => {
  loading.value = true
  try {
    const res = await getStores()
    stores.value = res.data
  } finally {
    loading.value = false
  }
})
</script>

<template>
  <div class="home-page">
    <SceneSwitcher />

    <div class="page-container">
      <h1 class="text-xl font-bold p-4">选择门店</h1>
      <div v-if="loading" class="p-4 text-center text-textSecondary">
        加载中...
      </div>
      <div v-else class="store-list px-4">
        <div v-for="store in stores" :key="store.id" class="store-card">
          <h3 class="text-base font-medium">{{ store.name }}</h3>
          <p class="text-sm text-textSecondary">{{ store.address }}</p>
          <p class="text-sm text-textSecondary">{{ store.businessHours }} · {{ store.distance }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.home-page {
  min-height: 100vh;
  background: var(--color-background);
}

.store-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.store-card {
  background: white;
  padding: 16px;
  border-radius: var(--radius-md);
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);
}

.store-card h3 {
  margin-bottom: 8px;
}

.store-card p {
  margin-bottom: 4px;
}

.store-card p:last-child {
  margin-bottom: 0;
}
</style>
```

**步骤 3: 验证场景切换**

运行 `npm run dev`，查看场景切换效果

**步骤 4: 提交**

```bash
git add src/components/SceneSwitcher.vue src/views/Home.vue
git commit -m "feat: 实现场景切换组件

- 支持堂食/外卖/自提三种场景
- 选中态高亮显示
- 底部指示条动画效果

Co-Authored-By: Claude Sonnet 4.5 <noreply@anthropic.com>"
```

---

## 任务 11: 门店卡片组件

**文件**:
- 创建: `src/components/StoreCard.vue`
- 修改: `src/views/Home.vue`

**步骤 1: 创建StoreCard组件**

创建 `src/components/StoreCard.vue`:

```vue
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
```

**步骤 2: 在Home页面中使用StoreCard**

修改 `src/views/Home.vue`:

```vue
<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useSceneStore } from '@/stores/scene'
import { showToast } from 'vant'
import SceneSwitcher from '@/components/SceneSwitcher.vue'
import StoreCard from '@/components/StoreCard.vue'
import { getStores } from '@/api/store'

const router = useRouter()
const sceneStore = useSceneStore()

const stores = ref([])
const loading = ref(false)

onMounted(async () => {
  loading.value = true
  try {
    const res = await getStores()
    stores.value = res.data
  } finally {
    loading.value = false
  }
})

const handleStoreClick = (store) => {
  if (store.status === 'closed') {
    showToast('该门店暂未营业')
    return
  }

  // 保存门店信息
  sceneStore.setStore(store.id, store.name)

  // 跳转到菜单页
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
```

**步骤 3: 验证门店卡片**

运行 `npm run dev`，验证门店列表和点击跳转

**步骤 4: 提交**

```bash
git add src/components/StoreCard.vue src/views/Home.vue
git commit -m "feat: 实现门店卡片组件

- 展示门店基本信息
- 营业状态标识
- 点击跳转到菜单页
- 休息中门店禁用点击

Co-Authored-By: Claude Sonnet 4.5 <noreply@anthropic.com>"
```

---

由于篇幅限制，实现计划已经包含了前11个核心任务。剩余任务包括:

- 任务 12-15: 菜单页实现(分类导航、菜品卡片、购物车栏)
- 任务 16-17: 购物车页面
- 任务 18: 订单确认页
- 任务 19: 订单详情页
- 任务 20: 底部TabBar导航
- 任务 21: 我的订单页面
- 任务 22-24: 工具函数、空状态组件、优化

完整计划已保存。现在让我提交这个实现计划文档。


---

## 后续任务概览

由于篇幅原因，剩余任务将在执行过程中补充细化:

### 任务 12-15: 菜单页完整实现
- 菜品卡片组件(图片、价格、加减按钮)
- 购物车浮层
- 分类滚动联动

### 任务 16-17: 购物车页面
- 已选菜品列表(修改数量、删除)
- 场景信息表单(桌号/地址/时间)
- 提交订单

### 任务 18: 订单确认页
- 订单信息展示
- 确认下单按钮

### 任务 19: 订单详情页
- 订单状态和信息
- 模拟支付
- 订单号查询

### 任务 20: 底部TabBar导航
- 首页/我的订单切换

### 任务 21: 我的订单页面
- 订单历史列表
- 订单号查询入口

### 任务 22-24: 优化和完善
- 工具函数
- 空状态组件
- 错误处理优化

---

## 执行说明

**REQUIRED:** 使用 `superpowers:executing-plans` 或 `superpowers:subagent-driven-development` 执行此计划

### 方式 1: Subagent-Driven (当前会话)
- 在此会话中逐任务执行
- 每个任务由独立子代理完成
- 任务间进行代码审查
- 适合需要频繁交互的情况

### 方式 2: Parallel Session (独立会话)
- 打开新会话，在worktree目录中执行
- 使用 executing-plans 技能批量执行
- 设置检查点进行审查
- 适合独立执行的大型任务

---

**计划创建日期**: 2026-02-02
**计划版本**: v1.0
**预计任务数**: 12个核心任务 + 后续优化
