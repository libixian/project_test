import request from './request'

export const loginApi = (data) => {
  return request({
    url: '/auth/login',
    method: 'post',
    data
  })
}

export const logoutApi = () => {
  return request({
    url: '/auth/logout',
    method: 'post'
  })
}

export const getUserInfoApi = () => {
  return request({
    url: '/auth/user',
    method: 'get'
  })
}