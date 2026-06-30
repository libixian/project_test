import request from './request'

export const getHomeData = () => {
  return request({
    url: '/home/data',
    method: 'get'
  })
}