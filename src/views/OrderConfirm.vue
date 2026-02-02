<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useSceneStore } from '@/stores/scene'
import { useCartStore } from '@/stores/cart'
import { useOrderStore } from '@/stores/order'
import { showToast } from 'vant'
import { createOrder } from '@/api/order'

const router = useRouter()
const sceneStore = useSceneStore()
const cartStore = useCartStore()
const orderStore = useOrderStore()

const submitting = ref(false)

const sceneLabel = {
  'dine-in': '堂食',
  'delivery': '外卖',
  'pickup': '自提'
}

const handleSubmit = async () => {
  submitting.value = true
  try {
    const orderData = {
      scene: sceneStore.currentScene,
      storeId: sceneStore.storeId,
      storeName: sceneStore.storeName,
      items: cartStore.items,
      total: cartStore.total,
      tableNumber: sceneStore.tableNumber,
      deliveryAddress: sceneStore.deliveryAddress,
      pickupTime: sceneStore.pickupTime
    }

    const order = await createOrder(orderData)

    // 保存订单ID
    orderStore.setCurrentOrder(order.orderId)

    // 清空购物车
    cartStore.clear()

    showToast('下单成功')

    // 跳转订单详情
    router.replace(`/order/${order.orderId}`)
  } catch (error) {
    showToast('下单失败，请重试')
  } finally {
    submitting.value = false
  }
}
</script>

<template>
  <div class="order-confirm-page">
    <van-nav-bar
      title="确认订单"
      left-arrow
      @click-left="router.back()"
    />

    <div class="page-content">
      <!-- 场景信息 -->
      <div class="section">
        <h3 class="section-title">{{ sceneLabel[sceneStore.currentScene] }}信息</h3>
        <van-cell-group inset>
          <van-cell
            v-if="sceneStore.currentScene === 'dine-in'"
            title="桌号"
            :value="sceneStore.tableNumber"
          />
          <van-cell
            v-if="sceneStore.currentScene === 'delivery'"
            title="配送地址"
            :value="sceneStore.deliveryAddress"
          />
          <van-cell
            v-if="sceneStore.currentScene === 'pickup'"
            title="自提时间"
            :value="sceneStore.pickupTime"
          />
          <van-cell
            title="门店"
            :value="sceneStore.storeName"
          />
        </van-cell-group>
      </div>

      <!-- 商品列表 -->
      <div class="section">
        <h3 class="section-title">商品清单</h3>
        <van-cell-group inset>
          <van-cell
            v-for="item in cartStore.items"
            :key="item.dishId"
            :title="item.name"
          >
            <template #label>
              <span>¥{{ item.price }} × {{ item.quantity }}</span>
            </template>
            <template #value>
              <span class="item-subtotal">¥{{ (item.price * item.quantity).toFixed(2) }}</span>
            </template>
          </van-cell>
        </van-cell-group>
      </div>

      <!-- 价格明细 -->
      <div class="section">
        <h3 class="section-title">价格明细</h3>
        <van-cell-group inset>
          <van-cell title="菜品总价" :value="`¥${cartStore.total.toFixed(2)}`" />
          <van-cell title="合计" class="total-cell">
            <template #value>
              <span class="total-amount">¥{{ cartStore.total.toFixed(2) }}</span>
            </template>
          </van-cell>
        </van-cell-group>
      </div>
    </div>

    <!-- 提交按钮 -->
    <div class="footer fixed-bottom safe-area-bottom">
      <van-button
        type="success"
        block
        :loading="submitting"
        @click="handleSubmit"
      >
        确认下单
      </van-button>
    </div>
  </div>
</template>

<style scoped>
.order-confirm-page {
  min-height: 100vh;
  background: var(--color-background);
  padding-bottom: 80px;
}

.page-content {
  padding: 12px 0;
}

.section {
  margin-bottom: 12px;
}

.section-title {
  font-size: var(--font-size-medium);
  font-weight: var(--font-weight-medium);
  padding: 12px 16px;
}

.item-subtotal {
  color: var(--color-text-secondary);
}

.total-cell {
  font-weight: var(--font-weight-bold);
}

.total-amount {
  font-size: 18px;
  color: var(--color-price);
}

.footer {
  padding: 12px 16px;
  background: white;
}
</style>
