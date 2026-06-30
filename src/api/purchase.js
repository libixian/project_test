import request from './request'

export const getPurchaseStatsApi = (params) => {
  return request({
    url: '/purchase/stats',
    method: 'get',
    params
  })
}

export const runPurchaseOptimizeApi = (data) => {
  return request({
    url: '/purchase/optimize',
    method: 'post',
    data
  })
}

export const getPurchaseStrategyApi = (params) => {
  return request({
    url: '/purchase/strategy',
    method: 'get',
    params
  })
}

export const getPurchaseTableApi = (params) => {
  return request({
    url: '/purchase/table',
    method: 'get',
    params
  })
}

export const exportPurchaseApi = (params) => {
  return request({
    url: '/purchase/export',
    method: 'get',
    params,
    responseType: 'blob'
  })
}