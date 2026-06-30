export const resultStats = [
  { title: '预测平均误差', value: '4.18%', sub: '负荷预测整体精度' },
  { title: '优化后总成本', value: '¥ 865.24', sub: '当日购电成本' },
  { title: '成本节约率', value: '15.70%', sub: '较原始方案下降' },
  { title: '综合收益指数', value: '0.91', sub: '经济性与稳定性综合评价' }
]

export const costCompare = [
  { name: '原始购电方案', value: 100 },
  { name: '优化购电方案', value: 84 },
  { name: '光伏优先协同', value: 78 },
]

export const energyMix = [
  { name: '电网购电', value: 68 },
  { name: '光伏供能', value: 24 },
  { name: '储能调节', value: 18 },
]

export const resultTable = [
  {
    item: '负荷预测精度',
    before: '—',
    after: 'MAPE 4.18%',
    improvement: '预测精度满足日内调度需求',
    remark: '表现良好'
  },
  {
    item: '购电成本',
    before: '¥ 1026.38',
    after: '¥ 865.24',
    improvement: '下降 15.70%',
    remark: '优化明显'
  },
  {
    item: '光伏消纳率',
    before: '72.5%',
    after: '87.4%',
    improvement: '提升 14.9%',
    remark: '新能源利用率提升'
  },
  {
    item: '储能利用率',
    before: '48.2%',
    after: '63.8%',
    improvement: '提升 15.6%',
    remark: '调节能力增强'
  },
  {
    item: '峰时段购电量',
    before: '高',
    after: '中低',
    improvement: '峰段削减明显',
    remark: '削峰效果较好'
  }
]