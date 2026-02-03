# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 项目概述

这是一个基于 Vue 3 的餐饮 SaaS 平台 C 端点餐应用（MVP 版本），支持堂食、外卖、自提三种场景。采用游客模式，无需登录即可快速点餐。

## 常用命令

```bash
# 开发
npm run dev          # 启动开发服务器 (http://localhost:5173)

# 构建
npm run build        # 生产环境构建
npm run preview      # 预览生产构建

# 依赖管理
npm install          # 安装依赖（node_modules 在 .gitignore 中）
```

## 核心架构

### 技术栈
- **Vue 3** (Composition API + `<script setup>`)
- **Vite** 构建工具
- **Vant 4** 移动端 UI 组件库（自动按需导入）
- **Pinia** 状态管理
- **Vue Router 4** 路由管理
- **Axios** HTTP 客户端
- **Tailwind CSS** 样式方案

### 状态管理架构（Pinia）

#### 1. Scene Store (`src/stores/scene.js`)
管理点餐场景和场景相关数据：
- `currentScene`: 当前场景 (`'dine-in'` | `'delivery'` | `'pickup'`)
- `storeId`/`storeName`: 选中的门店
- `tableNumber`: 堂食桌号
- `deliveryAddress`: 外卖地址
- `pickupTime`: 自提时间

场景切换时会自动清空非当前场景的数据（如切换到外卖时清空桌号）。

#### 2. Cart Store (`src/stores/cart.js`)
管理购物车状态，**自动持久化到 localStorage**：
- `items`: 购物车商品列表
- `itemCount`: 计算属性，商品总数量
- `total`: 计算属性，订单总价
- 关键方法: `addItem()`, `decreaseItem()`, `removeItem()`, `updateQuantity()`, `clear()`

**重要**: Cart Store 使用 Vue 的 `watch()` 监听 items 变化并自动保存到 localStorage（通过 `@/utils/storage` 封装）。页面刷新后会自动恢复购物车数据。

#### 3. Order Store (`src/stores/order.js`)
管理订单状态：
- `currentOrderId`: 当前订单 ID
- `orderHistory`: 本地订单历史（临时存储）

### 路由结构

```
/ (Home)                    → 门店选择 + 场景切换
/menu/:storeId (Menu)       → 菜单浏览（左侧分类 + 右侧菜品）
/cart (Cart)                → 购物车 + 场景信息输入
/order/confirm (OrderConfirm) → 订单确认
/order/:orderId (OrderDetail) → 订单详情（含模拟支付）
/my-orders (MyOrders)       → 我的订单列表（TODO）
```

### API 封装结构

#### 请求封装 (`src/api/request.js`)
- 统一的 Axios 实例配置
- 请求拦截器：自动显示 Vant Loading Toast
- 响应拦截器：统一错误处理和 Toast 提示
- 响应格式: `{ code: number, data: any, message: string }`

#### API 模块
- `src/api/store.js`: 门店相关 API
- `src/api/menu.js`: 菜单相关 API
- `src/api/order.js`: 订单相关 API
- `src/api/mock.js`: 本地 Mock 数据（开发用）

**当前实现**：所有 API 模块都使用本地 Mock 数据模拟后端响应。后续需要对接真实 Java 后端时，只需修改对应 API 模块中的实现，无需改动组件代码。

### 关键组件

- `SceneSwitcher.vue`: 顶部场景切换栏（堂食/外卖/自提）
- `StoreCard.vue`: 门店卡片组件
- `DishCard.vue`: 菜品卡片组件
- `CartBar.vue`: 底部购物车栏（浮动）

### 开发注意事项

#### Vant 组件按需导入
使用 `unplugin-vue-components` + `@vant/auto-import-resolver` 实现 Vant 组件自动按需导入。无需手动 import Vant 组件，直接在模板中使用即可（如 `<van-button>`）。

#### 路径别名
`@` 别名指向 `src/` 目录（已在 `vite.config.js` 配置）。

#### 环境变量
- `.env.development`: 开发环境配置
  - `VITE_API_BASE_URL=http://localhost:8080/api`
  - `VITE_APP_TITLE=餐饮点餐系统`
- 使用 `import.meta.env.VITE_*` 访问环境变量

#### 代理配置
开发服务器已配置代理（`vite.config.js`）：
```javascript
proxy: {
  '/api': {
    target: 'http://localhost:8080',
    changeOrigin: true,
  }
}
```

#### 持久化存储
- 购物车数据通过 `src/utils/storage.js` 封装的 localStorage 自动持久化
- 存储 key 为 `'restaurant-order-cart'`
- Cart Store 使用 watch 实现自动保存和恢复

#### 代码风格
- 优先使用 Composition API (`<script setup>`)
- 组件命名使用 PascalCase
- 计算属性优先使用 `computed()`
- 异步操作必须显示加载状态

## 设计规范

详细的设计方案、视觉规范、交互细节请参考：
- `docs/plans/2026-02-02-restaurant-ordering-app-design.md` (完整设计文档)
- `docs/plans/2026-02-02-restaurant-ordering-app-implementation.md` (实现计划)

### 关键设计原则
- **商务专业风格**: 信息密度高、效率优先、视觉简洁
- **游客模式**: 无需登录，快速点餐
- **统一多场景**: 堂食/外卖/自提共用同一套界面，通过场景参数区分
- **MVP 范围**: 模拟支付，精简功能

## 开发流程注意事项

1. **修改状态时**: 优先通过 Pinia Store 的 action 方法修改，避免直接操作 state
2. **添加新 API**: 在对应 API 模块添加方法，保持统一的错误处理
3. **添加新路由**: 在 `src/router/index.js` 添加路由，并设置 `meta.title`
4. **持久化新数据**: 参考 Cart Store 的实现，使用 watch + storage 工具
5. **对接真实后端**: 移除 `src/api/mock.js` 的引用，修改各 API 模块的请求实现
