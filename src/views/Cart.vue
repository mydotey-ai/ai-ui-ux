<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useSceneStore } from '@/stores/scene'
import { useCartStore } from '@/stores/cart'
import { showToast, showDialog } from 'vant'

const router = useRouter()
const sceneStore = useSceneStore()
const cartStore = useCartStore()

// 场景信息
const tableNumber = ref(sceneStore.tableNumber || '')
const deliveryAddress = ref(sceneStore.deliveryAddress || '')
const phone = ref('')
const pickupTime = ref('')
const remark = ref('')

const isEmpty = computed(() => cartStore.itemCount === 0)

const handleQuantityChange = (dishId, quantity) => {
  if (quantity <= 0) {
    cartStore.removeItem(dishId)
  } else {
    cartStore.updateQuantity(dishId, quantity)
  }
}

const handleDelete = (dishId) => {
  showDialog({
    title: '确认删除',
    message: '确定要删除该商品吗？',
  }).then(() => {
    cartStore.removeItem(dishId)
  }).catch(() => {})
}

const handleClearCart = () => {
  showDialog({
    title: '清空购物车',
    message: '确定要清空购物车吗？',
  }).then(() => {
    cartStore.clear()
  }).catch(() => {})
}

const handleSubmit = () => {
  // 验证场景信息
  if (sceneStore.currentScene === 'dine-in') {
    if (!tableNumber.value) {
      showToast('请输入桌号')
      return
    }
    sceneStore.setTableNumber(tableNumber.value)
  } else if (sceneStore.currentScene === 'delivery') {
    if (!deliveryAddress.value || !phone.value) {
      showToast('请填写配送地址和联系电话')
      return
    }
    sceneStore.setDeliveryAddress(deliveryAddress.value)
  } else if (sceneStore.currentScene === 'pickup') {
    if (!pickupTime.value || !phone.value) {
      showToast('请选择自提时间和填写联系电话')
      return
    }
    sceneStore.setPickupTime(pickupTime.value)
  }

  router.push('/order/confirm')
}
</script>

<template>
  <div class="cart-page">
    <van-nav-bar
      title="购物车"
      left-arrow
      @click-left="router.back()"
    />

    <div v-if="isEmpty" class="empty-cart">
      <van-empty description="购物车是空的" />
      <van-button type="primary" @click="router.back()">去选购</van-button>
    </div>

    <div v-else class="cart-content">
      <!-- 商品列表 -->
      <div class="cart-items">
        <div class="cart-header">
          <span>已选商品</span>
          <van-button size="small" type="danger" plain @click="handleClearCart">
            清空购物车
          </van-button>
        </div>

        <div
          v-for="item in cartStore.items"
          :key="item.dishId"
          class="cart-item"
        >
          <div class="item-info">
            <h3 class="item-name">{{ item.name }}</h3>
            <p class="item-price">¥{{ item.price }}</p>
          </div>
          <div class="item-actions">
            <van-stepper
              :model-value="item.quantity"
              min="0"
              @change="(val) => handleQuantityChange(item.dishId, val)"
            />
            <van-icon
              name="delete-o"
              size="20"
              color="#ee0a24"
              @click="handleDelete(item.dishId)"
            />
          </div>
        </div>
      </div>

      <!-- 场景信息 -->
      <div class="scene-info">
        <h3 class="section-title">{{ sceneStore.currentScene === 'dine-in' ? '堂食信息' : sceneStore.currentScene === 'delivery' ? '配送信息' : '自提信息' }}</h3>

        <van-cell-group inset>
          <van-field
            v-if="sceneStore.currentScene === 'dine-in'"
            v-model="tableNumber"
            label="桌号"
            placeholder="请输入桌号"
            required
          />

          <template v-if="sceneStore.currentScene === 'delivery'">
            <van-field
              v-model="deliveryAddress"
              label="配送地址"
              placeholder="请输入配送地址"
              required
            />
            <van-field
              v-model="phone"
              label="联系电话"
              type="tel"
              placeholder="请输入联系电话"
              required
            />
          </template>

          <template v-if="sceneStore.currentScene === 'pickup'">
            <van-field
              v-model="pickupTime"
              label="自提时间"
              placeholder="请选择自提时间"
              required
            />
            <van-field
              v-model="phone"
              label="联系电话"
              type="tel"
              placeholder="请输入联系电话"
              required
            />
          </template>

          <van-field
            v-model="remark"
            label="备注"
            placeholder="选填，口味、偏好等"
            type="textarea"
            rows="2"
          />
        </van-cell-group>
      </div>

      <!-- 提交按钮 -->
      <div class="cart-footer fixed-bottom safe-area-bottom">
        <div class="total-info">
          <span class="label">合计：</span>
          <span class="amount">¥{{ cartStore.total.toFixed(2) }}</span>
        </div>
        <van-button type="success" @click="handleSubmit">
          提交订单
        </van-button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.cart-page {
  min-height: 100vh;
  background: var(--color-background);
  padding-bottom: 80px;
}

.empty-cart {
  padding: 100px 0;
  text-align: center;
}

.empty-cart .van-button {
  margin-top: 20px;
}

.cart-content {
  padding-bottom: 20px;
}

.cart-items {
  background: white;
  margin-bottom: 12px;
}

.cart-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 16px;
  border-bottom: 1px solid var(--color-border);
  font-weight: var(--font-weight-medium);
}

.cart-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 16px;
  border-bottom: 1px solid var(--color-border);
}

.cart-item:last-child {
  border-bottom: none;
}

.item-info {
  flex: 1;
}

.item-name {
  font-size: var(--font-size-base);
  font-weight: var(--font-weight-medium);
  margin-bottom: 4px;
}

.item-price {
  font-size: var(--font-size-small);
  color: var(--color-price);
}

.item-actions {
  display: flex;
  align-items: center;
  gap: 12px;
}

.scene-info {
  background: white;
  padding: 16px;
}

.section-title {
  font-size: var(--font-size-medium);
  font-weight: var(--font-weight-medium);
  margin-bottom: 12px;
}

.cart-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 16px;
  background: white;
}

.total-info {
  display: flex;
  align-items: baseline;
  gap: 8px;
}

.total-info .label {
  font-size: var(--font-size-base);
}

.total-info .amount {
  font-size: 20px;
  font-weight: var(--font-weight-bold);
  color: var(--color-price);
}
</style>
