import request from './request'

export const getStorageStatsApi = (params) => {
  return request({
    url: '/storage/stats',
    method: 'get',
    params
  })
}

export const getStorageTrendApi = (params) => {
  return request({
    url: '/storage/trend',
    method: 'get',
    params
  })
}

export const getStorageTableApi = (params) => {
  return request({
    url: '/storage/table',
    method: 'get',
    params
  })
}

export const runStorageDispatchApi = (data) => {
  return request({
    url: '/storage/dispatch',
    method: 'post',
    data
  })
}