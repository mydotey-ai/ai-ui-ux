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
