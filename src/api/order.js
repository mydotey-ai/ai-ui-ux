import { mockData, generateOrderNo, delay } from './mock'

// 创建订单
export const createOrder = async (orderData) => {
  await delay(500)

  const order = {
    id: mockData.orders.length + 1,
    orderNo: generateOrderNo(),
    ...orderData,
    status: 'pending', // pending: 待支付, paid: 已支付, cooking: 制作中, delivering: 配送中, completed: 已完成, cancelled: 已取消
    createTime: new Date().toISOString(),
    updateTime: new Date().toISOString()
  }

  mockData.orders.push(order)

  return order
}

// 获取订单详情
export const getOrderDetail = async (orderId) => {
  await delay()

  const order = mockData.orders.find(o => o.id === Number(orderId))

  if (!order) {
    throw new Error('订单不存在')
  }

  return order
}

// 获取订单列表
export const getOrderList = async (params = {}) => {
  await delay()

  let orders = [...mockData.orders]

  // 按状态筛选
  if (params.status) {
    orders = orders.filter(order => order.status === params.status)
  }

  // 按时间排序（最新的在前）
  orders.sort((a, b) => new Date(b.createTime) - new Date(a.createTime))

  return {
    list: orders,
    total: orders.length
  }
}

// 取消订单
export const cancelOrder = async (orderId) => {
  await delay()

  const order = mockData.orders.find(o => o.id === Number(orderId))

  if (!order) {
    throw new Error('订单不存在')
  }

  if (order.status !== 'pending') {
    throw new Error('只能取消待支付订单')
  }

  order.status = 'cancelled'
  order.updateTime = new Date().toISOString()

  return order
}

// 支付订单
export const payOrder = async (orderId, paymentMethod) => {
  await delay(1000)

  const order = mockData.orders.find(o => o.id === Number(orderId))

  if (!order) {
    throw new Error('订单不存在')
  }

  if (order.status !== 'pending') {
    throw new Error('订单状态异常')
  }

  // 模拟支付成功
  order.status = 'paid'
  order.paymentMethod = paymentMethod
  order.payTime = new Date().toISOString()
  order.updateTime = new Date().toISOString()

  // 模拟自动进入制作状态
  setTimeout(() => {
    order.status = 'cooking'
    order.updateTime = new Date().toISOString()
  }, 2000)

  return {
    success: true,
    order
  }
}
