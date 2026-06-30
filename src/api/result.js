import request from './request'

export const getResultStatsApi = (params) => {
  return request({
    url: '/result/stats',
    method: 'get',
    params
  })
}

export const getCostCompareApi = (params) => {
  return request({
    url: '/result/cost-compare',
    method: 'get',
    params
  })
}

export const getEnergyMixApi = (params) => {
  return request({
    url: '/result/energy-mix',
    method: 'get',
    params
  })
}

export const getResultTableApi = (params) => {
  return request({
    url: '/result/table',
    method: 'get',
    params
  })
}

export const exportResultReportApi = (params) => {
  return request({
    url: '/result/export',
    method: 'get',
    params,
    responseType: 'blob'
  })
}