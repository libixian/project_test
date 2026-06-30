import request from './request'

export const getDataListApi = (params) => {
  return request({
    url: '/data/list',
    method: 'get',
    params
  })
}

export const getDataStatsApi = () => {
  return request({
    url: '/data/stats',
    method: 'get'
  })
}

export const uploadDataApi = (formData) => {
  return request({
    url: '/data/upload',
    method: 'post',
    data: formData,
    headers: {
      'Content-Type': 'multipart/form-data'
    }
  })
}

export const deleteDataApi = (id) => {
  return request({
    url: `/data/${id}`,
    method: 'delete'
  })
}