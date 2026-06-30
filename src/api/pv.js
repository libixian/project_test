import request from './request'

export const getPvStatsApi = (params) => {
  return request({
    url: '/pv/stats',
    method: 'get',
    params
  })
}

export const getPvTrendApi = (params) => {
  return request({
    url: '/pv/trend',
    method: 'get',
    params
  })
}

export const getPvTableApi = (params) => {
  return request({
    url: '/pv/table',
    method: 'get',
    params
  })
}

export const runPvAnalysisApi = (data) => {
  return request({
    url: '/pv/analyze',
    method: 'post',
    data
  })
}