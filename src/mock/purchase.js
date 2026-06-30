export const purchaseStats = [
  { title: '优化前购电成本', value: '¥ 1026.38', sub: '原始购电方案' },
  { title: '优化后购电成本', value: '¥ 865.24', sub: '分时优化结果' },
  { title: '成本降低比例', value: '15.70%', sub: '综合节约效果' },
  { title: '光伏消纳率', value: '87.4%', sub: '优先利用光伏出力' }
]

export const purchaseTable = [
  {
    time: '00:00-01:00',
    priceType: '谷',
    load: 62.3,
    pv: 0,
    storage: 12.0,
    grid: 74.3,
    strategy: '低价购电并储能充电'
  },
  {
    time: '08:00-09:00',
    priceType: '平',
    load: 96.2,
    pv: 18.4,
    storage: -6.0,
    grid: 71.8,
    strategy: '常规购电'
  },
  {
    time: '11:00-12:00',
    priceType: '峰',
    load: 115.8,
    pv: 42.7,
    storage: -12.0,
    grid: 61.1,
    strategy: '储能放电削峰'
  },
  {
    time: '12:00-13:00',
    priceType: '峰',
    load: 119.1,
    pv: 47.6,
    storage: -14.0,
    grid: 57.5,
    strategy: '光伏优先+储能放电'
  },
  {
    time: '15:00-16:00',
    priceType: '平',
    load: 106.8,
    pv: 28.1,
    storage: -4.5,
    grid: 74.2,
    strategy: '平段优化购电'
  },
  {
    time: '22:00-23:00',
    priceType: '谷',
    load: 70.4,
    pv: 0,
    storage: 10.0,
    grid: 80.4,
    strategy: '谷段充电'
  }
]

export const purchaseBars = [78, 82, 85, 88, 72, 66, 58, 70, 74, 80, 62, 57, 60, 64, 72, 76, 81, 90, 96, 88, 79, 68, 72, 84]
export const priceTypes = ['谷', '谷', '谷', '谷', '平', '平', '平', '平', '平', '平', '峰', '峰', '峰', '峰', '平', '平', '平', '峰', '峰', '峰', '平', '平', '谷', '谷']