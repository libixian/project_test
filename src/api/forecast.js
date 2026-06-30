import request from './request'

export const getForecastStatsApi = (params) => {
  return request({
    url: '/forecast/stats',
    method: 'get',
    params
  })
}

export const runForecastApi = (data) => {
  return request({
    url: '/forecast/run',
    method: 'post',
    data
  })
}

export const getForecastResultApi = (params) => {
  return request({
    url: '/forecast/result',
    method: 'get',
    params
  })
}

export const exportForecastApi = (params) => {
  return request({
    url: '/forecast/export',
    method: 'get',
    params,
    responseType: 'blob'
  })
}