export const dataStats = [
  { title: '负荷数据集', value: '12 份', sub: '含小时级与10分钟级' },
  { title: '光伏数据集', value: '6 份', sub: '已接入楼宇光伏数据' },
  { title: '电价方案', value: '4 套', sub: '峰平谷分时电价' },
  { title: '储能参数集', value: '3 组', sub: '含SOC与功率约束' }
]

export const dataTable = [
  {
    name: '楼宇历史负荷数据_2025',
    type: '负荷数据',
    granularity: '10分钟',
    startTime: '2025-01-01',
    endTime: '2025-12-31',
    status: '已接入',
    updateTime: '2026-03-15 21:30'
  },
  {
    name: '光伏出力数据_2025',
    type: '光伏数据',
    granularity: '10分钟',
    startTime: '2025-01-01',
    endTime: '2025-12-31',
    status: '已接入',
    updateTime: '2026-03-15 21:10'
  },
  {
    name: '分时电价方案_A',
    type: '电价数据',
    granularity: '日',
    startTime: '2026-01-01',
    endTime: '2026-12-31',
    status: '启用中',
    updateTime: '2026-03-12 10:00'
  },
  {
    name: '储能运行参数_1号组',
    type: '储能参数',
    granularity: '配置项',
    startTime: '-',
    endTime: '-',
    status: '已接入',
    updateTime: '2026-03-10 09:45'
  },
  {
    name: '楼宇历史负荷数据_2024',
    type: '负荷数据',
    granularity: '1小时',
    startTime: '2024-01-01',
    endTime: '2024-12-31',
    status: '已归档',
    updateTime: '2026-02-28 14:20'
  }
]