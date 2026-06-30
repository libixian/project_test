export const pvStats = [
  { title: '今日预计发电量', value: '382.8 kWh', sub: '较昨日 +6.2%' },
  { title: '峰值出力', value: '58.4 kW', sub: '预计出现在 12:00' },
  { title: '光伏消纳率', value: '87.4%', sub: '优先本地消纳' },
  { title: '弃光率', value: '2.1%', sub: '保持较低水平' }
]

export const pvBars = [8, 12, 18, 24, 32, 40, 46, 52, 56, 58, 57, 54, 50, 44, 38, 30, 22, 14, 8, 4, 2, 1, 0, 0]

export const irradianceBars = [0, 4, 8, 15, 24, 36, 48, 62, 76, 88, 96, 100, 96, 90, 78, 64, 46, 28, 14, 6, 2, 0, 0, 0]

export const pvTable = [
  { time: '08:00', irradiance: 420, temperature: 24.1, pvPower: 26.8, selfUse: 24.7, curtailment: 2.1 },
  { time: '09:00', irradiance: 510, temperature: 25.0, pvPower: 34.2, selfUse: 31.6, curtailment: 2.6 },
  { time: '10:00', irradiance: 620, temperature: 26.4, pvPower: 42.8, selfUse: 39.5, curtailment: 3.3 },
  { time: '11:00', irradiance: 710, temperature: 27.2, pvPower: 50.1, selfUse: 46.2, curtailment: 3.9 },
  { time: '12:00', irradiance: 780, temperature: 28.0, pvPower: 58.4, selfUse: 54.6, curtailment: 3.8 },
  { time: '13:00', irradiance: 740, temperature: 28.5, pvPower: 54.2, selfUse: 50.9, curtailment: 3.3 }
]