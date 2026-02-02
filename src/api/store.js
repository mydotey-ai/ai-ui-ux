import { mockData, delay } from './mock'

// 获取门店列表
export const getStoreList = async (params = {}) => {
  await delay()

  let stores = [...mockData.stores]

  // 模拟搜索
  if (params.keyword) {
    stores = stores.filter(store =>
      store.name.includes(params.keyword) ||
      store.tags.some(tag => tag.includes(params.keyword))
    )
  }

  // 模拟排序
  if (params.sortBy === 'distance') {
    stores.sort((a, b) => parseFloat(a.distance) - parseFloat(b.distance))
  } else if (params.sortBy === 'rating') {
    stores.sort((a, b) => b.rating - a.rating)
  }

  return {
    list: stores,
    total: stores.length
  }
}

// 获取门店详情
export const getStoreDetail = async (storeId) => {
  await delay()

  const store = mockData.stores.find(s => s.id === Number(storeId))

  if (!store) {
    throw new Error('门店不存在')
  }

  return store
}
