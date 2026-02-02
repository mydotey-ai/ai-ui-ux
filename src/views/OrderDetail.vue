<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { showToast } from 'vant'
import { getOrderDetail, payOrder } from '@/api/order'

const route = useRoute()
const router = useRouter()

const orderId = route.params.orderId
const loading = ref(false)
const paying = ref(false)
const order = ref(null)

const statusMap = {
  'pending': '待支付',
  'paid': '已支付',
  'preparing': '制作中',
  'completed': '已完成',
  'cancelled': '已取消'
}

const sceneLabel = {
  'dine-in': '堂食',
  'delivery': '外卖',
  'pickup': '自提'
}

onMounted(async () => {
  await loadOrder()
})

const loadOrder = async () => {
  loading.value = true
  try {
    order.value = await getOrderDetail(orderId)
  } catch (error) {
    showToast('获取订单失败')
  } finally {
    loading.value = false
  }
}

const handlePay = async () => {
  paying.value = true
  try {
    await payOrder(orderId)
    showToast('支付成功')
    await loadOrder()
  } catch (error) {
    showToast('支付失败')
  } finally {
    paying.value = false
  }
}

const goHome = () => {
  router.push('/')
}
</script>

<template>
  <div class="order-detail-page">
    <van-nav-bar
      title="订单详情"
      left-arrow
      @click-left="router.back()"
    />

    <div v-if="loading" class="loading-container">
      <van-loading type="spinner">加载中...</van-loading>
    </div>

    <div v-else-if="order" class="page-content">
      <!-- 订单状态 -->
      <div class="status-section">
        <van-icon name="success" size="48" color="#07c160" v-if="order.status === 'paid' || order.status === 'completed'" />
        <van-icon name="clock-o" size="48" color="#ff976a" v-else-if="order.status === 'pending'" />
        <h2 class="status-text">{{ statusMap[order.status] }}</h2>
        <p class="order-id">订单号：{{ order.orderId }}</p>
      </div>

      <!-- 场景信息 -->
      <div class="section">
        <h3 class="section-title">{{ sceneLabel[order.scene] }}信息</h3>
        <van-cell-group inset>
          <van-cell
            v-if="order.scene === 'dine-in'"
            title="桌号"
            :value="order.tableNumber"
          />
          <van-cell
            v-if="order.scene === 'delivery'"
            title="配送地址"
            :value="order.deliveryAddress"
          />
          <van-cell
            v-if="order.scene === 'pickup'"
            title="自提时间"
            :value="order.pickupTime"
          />
          <van-cell
            title="门店"
            :value="order.storeName"
          />
        </van-cell-group>
      </div>

      <!-- 商品列表 -->
      <div class="section">
        <h3 class="section-title">商品清单</h3>
        <van-cell-group inset>
          <van-cell
            v-for="item in order.items"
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

      <!-- 价格信息 -->
      <div class="section">
        <h3 class="section-title">订单金额</h3>
        <van-cell-group inset>
          <van-cell title="合计" class="total-cell">
            <template #value>
              <span class="total-amount">¥{{ order.total.toFixed(2) }}</span>
            </template>
          </van-cell>
        </van-cell-group>
      </div>

      <!-- 订单时间 -->
      <div class="section">
        <van-cell-group inset>
          <van-cell title="下单时间" :value="order.createdAt" />
        </van-cell-group>
      </div>

      <!-- 操作按钮 -->
      <div class="actions">
        <van-button
          v-if="order.status === 'pending'"
          type="success"
          block
          :loading="paying"
          @click="handlePay"
        >
          模拟支付
        </van-button>
        <van-button type="primary" block @click="goHome">
          返回首页
        </van-button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.order-detail-page {
  min-height: 100vh;
  background: var(--color-background);
}

.loading-container {
  display: flex;
  justify-content: center;
  padding: 100px 0;
}

.page-content {
  padding: 0 0 20px;
}

.status-section {
  background: white;
  padding: 40px 20px;
  text-align: center;
  margin-bottom: 12px;
}

.status-text {
  font-size: 24px;
  font-weight: var(--font-weight-bold);
  margin: 12px 0;
}

.order-id {
  font-size: var(--font-size-small);
  color: var(--color-text-secondary);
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

.actions {
  padding: 20px 16px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}
</style>
