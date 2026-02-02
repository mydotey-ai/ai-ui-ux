import { mockData, delay } from './mock'

// 获取菜品分类
export const getCategories = async (storeId) => {
  await delay()
  return mockData.categories
}

// 获取菜品列表
export const getDishesList = async (params = {}) => {
  await delay()

  let dishes = [...mockData.dishes]

  // 按门店筛选
  if (params.storeId) {
    dishes = dishes.filter(dish => dish.storeId === Number(params.storeId))
  }

  // 按分类筛选
  if (params.categoryId) {
    dishes = dishes.filter(dish => dish.categoryId === Number(params.categoryId))
  }

  // 搜索
  if (params.keyword) {
    dishes = dishes.filter(dish =>
      dish.name.includes(params.keyword) ||
      dish.description.includes(params.keyword) ||
      dish.tags.some(tag => tag.includes(params.keyword))
    )
  }

  return {
    list: dishes,
    total: dishes.length
  }
}

// 获取菜品详情
export const getDishDetail = async (dishId) => {
  await delay()

  const dish = mockData.dishes.find(d => d.id === Number(dishId))

  if (!dish) {
    throw new Error('菜品不存在')
  }

  return dish
}
