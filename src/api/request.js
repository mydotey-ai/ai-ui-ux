import axios from 'axios'
import { showToast, showLoadingToast, closeToast } from 'vant'

const request = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json'
  }
})

request.interceptors.request.use(
  config => {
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

request.interceptors.response.use(
  response => {
    closeToast()
    const { code, data, message } = response.data
    if (code === 200) {
      return data
    }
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
      switch (error.response.status) {
        case 400: message = '请求参数错误'; break
        case 401: message = '未授权，请重新登录'; break
        case 403: message = '拒绝访问'; break
        case 404: message = '请求的资源不存在'; break
        case 500: message = '服务器错误'; break
        default: message = error.response.data?.message || '请求失败'
      }
    } else if (error.request) {
      message = '网络连接失败'
    }
    showToast({ message, type: 'fail' })
    return Promise.reject(error)
  }
)

export default request
