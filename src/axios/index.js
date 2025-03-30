import axios from 'axios'
import swal from 'sweetalert2'

// 设置post请求参数格式为json
axios.defaults.headers.post['Content-Type'] = 'application/json;charset=UTF-8'

// 发送请求携带请求头
axios.interceptors.request.use(config => {
  config.headers.Authorization = localStorage.getItem('matrix-sphereSsoToken') === null ? null : `Bearer ${localStorage.getItem('matrix-sphereSsoToken')}`
  return config
})

// 返回值如果是4003需要登录
axios.interceptors.response.use(res => {
  if (res.data.code === 4003) {
    swal({
      title: '登录已失效，请重新登录！',
      type: 'error',
      timer: '2500',
      confirmButtonText: '确定',
      showCancelButton: false
    }).then(() => {
      localStorage.removeItem('matrix-sphereSsoToken')
      localStorage.removeItem('matrix-sphereSsoRefreshToken')
      window.location.href = '/matrix-sphere-management/client/login'
    })
  }
  return res
}, error => {
  return Promise.reject(error)
})

export default axios
