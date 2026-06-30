import request from './request'

export const getHomeOverviewApi = () => {
  return request({
    url: '/home/overview',
    method: 'get'
  })
}

export const getHomeLoadTrendApi = (params) => {
  return request({
    url: '/home/load-trend',
    method: 'get',
    params
  })
}

export const getHomePurchasePlanApi = (params) => {
  return request({
    url: '/home/purchase-plan',
    method: 'get',
    params
  })
}