<template>
  <MainLayout>
    <div class="page-section home-page">
      <section class="stats-grid">
        <StatCard
          v-for="item in stats"
          :key="item.title"
          :title="item.title"
          :value="item.value"
          :sub="item.sub"
        />
      </section>

      <section class="two-col-grid home-grid">
        <PanelCard title="24小时负荷预测曲线">
          <template #headerRight>
            <button class="btn btn-primary" @click="goForecastDetail">查看详情</button>
          </template>

          <div class="chart-card-wrap">
            <div class="y-axis-labels">
              <span>高</span>
              <span>中</span>
              <span>低</span>
            </div>

            <div class="mock-line-chart">
              <div class="chart-grid">
                <span v-for="n in 5" :key="'grid-' + n" class="grid-line"></span>
              </div>

              <div class="area-layer predict-area">
                <div
                  v-for="(item, index) in predictBars"
                  :key="'predict-area-' + index"
                  class="area-bar predict-area-bar"
                  :style="{ height: item + '%' }"
                ></div>
              </div>

              <div class="line-layer">
                <div
                  v-for="(item, index) in actualBars"
                  :key="'actual-point-' + index"
                  class="point-wrap"
                  :style="{
                    left: `${(index / (actualBars.length - 1)) * 100}%`,
                    bottom: `${item}%`
                  }"
                >
                  <span class="point actual-point"></span>
                  <span
                    v-if="index < actualBars.length - 1"
                    class="segment actual-segment"
                    :style="getSegmentStyle(actualBars, index)"
                  ></span>
                </div>

                <div
                  v-for="(item, index) in predictBars"
                  :key="'predict-point-' + index"
                  class="point-wrap"
                  :style="{
                    left: `${(index / (predictBars.length - 1)) * 100}%`,
                    bottom: `${item}%`
                  }"
                >
                  <span class="point predict-point"></span>
                  <span
                    v-if="index < predictBars.length - 1"
                    class="segment predict-segment"
                    :style="getSegmentStyle(predictBars, index)"
                  ></span>
                </div>
              </div>

              <div class="x-axis">
                <span v-for="n in 24" :key="n">{{ n }}</span>
              </div>
            </div>
          </div>

          <div class="chart-legend">
            <span class="legend-item">
              <i class="legend-color actual-legend"></i>
              实际负荷
            </span>
            <span class="legend-item">
              <i class="legend-color predict-legend"></i>
              预测负荷
            </span>
          </div>
        </PanelCard>

        <PanelCard title="购电策略建议">
          <ul class="info-list">
            <li>峰时段优先储能放电，减少高价购电。</li>
            <li>平时段按预测负荷维持常规购电。</li>
            <li>谷时段进行低价充电，提升次日调节能力。</li>
            <li>白天优先消纳光伏出力，降低外部购电依赖。</li>
          </ul>
        </PanelCard>

        <PanelCard title="分时购电计划" class="full-width-panel">
          <template #headerRight>
            <button class="btn btn-primary" @click="handleExport">导出表格</button>
          </template>

          <PurchasePlanTable :data="tableData" />
        </PanelCard>
      </section>
    </div>
  </MainLayout>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { useMessageStore } from '../stores/message'
import MainLayout from '../components/layout/MainLayout.vue'
import StatCard from '../components/common/StatCard.vue'
import PanelCard from '../components/common/PanelCard.vue'
import PurchasePlanTable from '../components/common/PurchasePlanTable.vue'

const router = useRouter()
const messageStore = useMessageStore()

const stats = [
  { title: '今日预测负荷峰值', value: '126.5 kW', sub: '较昨日 +4.2%' },
  { title: '今日光伏预计发电', value: '382.8 kWh', sub: '光伏优先消纳' },
  { title: '今日购电成本', value: '¥865.24', sub: '优化后节约 12.6%' },
  { title: '当前储能SOC', value: '68%', sub: '运行状态正常' }
]

// 更像真实负荷变化的模拟数据
const actualBars = [26, 24, 22, 20, 19, 25, 38, 52, 67, 79, 87, 93, 96, 91, 84, 77, 75, 82, 95, 100, 90, 72, 54, 38]
const predictBars = [24, 23, 21, 19, 18, 27, 36, 50, 64, 76, 85, 91, 94, 89, 82, 75, 73, 80, 92, 97, 87, 69, 50, 34]

const tableData = [
  { time: '08:00-09:00', load: 96.2, pv: 18.4, storage: -6.0, purchase: 71.8, priceType: '平' },
  { time: '09:00-10:00', load: 102.6, pv: 24.8, storage: -8.5, purchase: 69.3, priceType: '平' },
  { time: '10:00-11:00', load: 108.3, pv: 36.2, storage: -10.0, purchase: 62.1, priceType: '平' },
  { time: '11:00-12:00', load: 115.8, pv: 42.7, storage: -12.0, purchase: 61.1, priceType: '峰' },
  { time: '12:00-13:00', load: 119.1, pv: 47.6, storage: -14.0, purchase: 57.5, priceType: '峰' },
  { time: '13:00-14:00', load: 112.4, pv: 45.3, storage: -10.0, purchase: 57.1, priceType: '峰' }
]

const getSegmentStyle = (arr, index) => {
  const current = arr[index]
  const next = arr[index + 1]

  const dx = 100 / (arr.length - 1)
  const dy = next - current
  const length = Math.sqrt(dx * dx + dy * dy)
  const angle = Math.atan2(dy, dx) * 180 / Math.PI

  return {
    width: `${length}%`,
    transform: `rotate(${angle}deg)`
  }
}

const goForecastDetail = () => {
  router.push('/forecast')
}

const handleExport = () => {
  messageStore.showMessage('导出功能开发中，当前为演示占位', 'info')
}
</script>

<style scoped>
.home-grid {
  align-items: start;
}

.full-width-panel {
  grid-column: 1 / -1;
}

.chart-card-wrap {
  display: flex;
  gap: 12px;
}

.y-axis-labels {
  width: 28px;
  height: 300px;
  padding: 16px 0 34px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: center;
  color: var(--color-text-secondary);
  font-size: 12px;
  flex-shrink: 0;
}

.mock-line-chart {
  position: relative;
  height: 300px;
  flex: 1;
  padding: 16px 0 34px;
  overflow: hidden;
}

.chart-grid {
  position: absolute;
  inset: 16px 0 34px 0;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  pointer-events: none;
}

.grid-line {
  width: 100%;
  border-top: 1px dashed #e4ebf5;
}

.area-layer {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 34px;
  top: 16px;
  display: flex;
  align-items: flex-end;
  gap: 6px;
  pointer-events: none;
}

.predict-area {
  opacity: 0.16;
}

.area-bar {
  flex: 1;
  min-height: 6px;
  border-radius: 8px 8px 0 0;
}

.predict-area-bar {
  background: linear-gradient(180deg, #ffd08a, #ffaf3f);
}

.line-layer {
  position: absolute;
  inset: 16px 0 34px 0;
}

.point-wrap {
  position: absolute;
  transform: translateX(-50%);
}

.point {
  display: block;
  width: 10px;
  height: 10px;
  border-radius: 50%;
  border: 2px solid #ffffff;
  position: relative;
  z-index: 2;
}

.actual-point {
  background: #216bff;
  box-shadow: 0 2px 8px rgba(33, 107, 255, 0.25);
}

.predict-point {
  background: #ff9f2f;
  box-shadow: 0 2px 8px rgba(255, 159, 47, 0.22);
}

.segment {
  position: absolute;
  left: 50%;
  top: 50%;
  height: 3px;
  transform-origin: left center;
  border-radius: 999px;
  z-index: 1;
}

.actual-segment {
  background: linear-gradient(90deg, #5b8cff, #216bff);
}

.predict-segment {
  background: linear-gradient(90deg, #ffd08a, #ff9f2f);
  opacity: 0.95;
}

.x-axis {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  display: flex;
  gap: 6px;
}

.x-axis span {
  flex: 1;
  text-align: center;
  font-size: 11px;
  color: var(--color-text-secondary);
}

.chart-legend {
  display: flex;
  gap: 18px;
  align-items: center;
  margin-top: 14px;
  padding-left: 40px;
}

.legend-item {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  color: var(--color-text-secondary);
}

.legend-color {
  width: 14px;
  height: 14px;
  border-radius: 4px;
  display: inline-block;
}

.actual-legend {
  background: linear-gradient(180deg, #5b8cff, #216bff);
}

.predict-legend {
  background: linear-gradient(180deg, #ffd08a, #ff9f2f);
}

@media (max-width: 1200px) {
  .full-width-panel {
    grid-column: auto;
  }
}

@media (max-width: 768px) {
  .chart-card-wrap {
    gap: 8px;
  }

  .y-axis-labels {
    width: 20px;
    font-size: 11px;
  }

  .chart-legend {
    padding-left: 28px;
    flex-wrap: wrap;
    gap: 10px;
  }
}
</style>