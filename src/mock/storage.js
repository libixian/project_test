export const storageStats = [
  { title: '当前 SOC', value: '68%', sub: '处于正常工作区间' },
  { title: '今日充电量', value: '126.4 kWh', sub: '主要发生在谷时段' },
  { title: '今日放电量', value: '118.7 kWh', sub: '主要用于峰段削峰' },
  { title: '循环效率', value: '92.6%', sub: '运行状态良好' }
]

export const socBars = [56, 54, 52, 50, 49, 55, 62, 70, 78, 80, 76, 68, 60, 58, 56, 54, 52, 48, 44, 46, 52, 60, 66, 68]

export const powerBars = [18, 16, 14, 12, 10, 22, 28, -8, -14, -20, -24, -18, -12, -10, -8, -6, 4, 10, 16, 20, 24, 18, 12, 8]

export const storageTable = [
  { time: '00:00', soc: 56, power: 18, mode: '充电', action: '谷段补能' },
  { time: '06:00', soc: 62, power: 28, mode: '充电', action: '谷段持续充电' },
  { time: '09:00', soc: 78, power: -8, mode: '放电', action: '平段辅助供能' },
  { time: '11:00', soc: 76, power: -20, mode: '放电', action: '峰段削峰' },
  { time: '12:00', soc: 68, power: -24, mode: '放电', action: '峰段持续放电' },
  { time: '18:00', soc: 44, power: 16, mode: '充电', action: '低价补电' },
  { time: '22:00', soc: 66, power: 12, mode: '充电', action: '谷段充电恢复' }
]