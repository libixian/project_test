<template>
  <MainLayout>
    <div class="page-section pv-page">
      <PanelCard title="光伏出力分析条件">
        <div class="filter-bar">
          <div class="form-item">
            <label>分析日期</label>
            <input type="date" v-model="analysisDate" />
          </div>

          <div class="form-item">
            <label>时间粒度</label>
            <select v-model="granularity">
              <option value="1小时">1小时</option>
              <option value="30分钟">30分钟</option>
              <option value="10分钟">10分钟</option>
            </select>
          </div>

          <div class="form-item">
            <label>分析模式</label>
            <select v-model="mode">
              <option value="power">出力分析</option>
              <option value="consume">消纳分析</option>
              <option value="all">综合分析</option>
            </select>
          </div>

          <div class="btn-group">
            <button class="btn btn-primary" @click="handleAnalysis">开始分析</button>
            <button class="btn btn-secondary" @click="handleExport">导出结果</button>
          </div>
        </div>
      </PanelCard>

      <section class="stats-grid">
        <StatCard
          v-for="item in pvStats"
          :key="item.title"
          :title="item.title"
          :value="item.value"
          :sub="item.sub"
        />
      </section>

      <section class="two-col-grid">
        <PanelCard title="光伏出力趋势">
          <template #headerRight>
            <span class="legend-box">
              <span class="legend-item"><i class="legend pv"></i>光伏出力</span>
            </span>
          </template>

          <div class="chart-card-wrap">
            <div class="y-axis-labels">
              <span>高</span>
              <span>中</span>
              <span>低</span>
            </div>

            <div class="mock-line-chart">
              <div class="chart-grid">
                <span v-for="n in 5" :key="'pv-grid-' + n" class="grid-line"></span>
              </div>

              <div class="area-layer pv-area">
                <div
                  v-for="(item, index) in pvBars"
                  :key="'pv-area-' + index"
                  class="area-bar pv-area-bar"
                  :style="{ height: item + '%' }"
                ></div>
              </div>

              <div class="line-layer">
                <div
                  v-for="(item, index) in pvBars"
                  :key="'pv-point-' + index"
                  class="point-wrap"
                  :style="{
                    left: `${(index / (pvBars.length - 1)) * 100}%`,
                    bottom: `${item}%`
                  }"
                >
                  <span class="point pv-point"></span>
                  <span
                    v-if="index < pvBars.length - 1"
                    class="segment pv-segment"
                    :style="getSegmentStyle(pvBars, index)"
                  ></span>
                </div>
              </div>

              <div class="x-axis">
                <span v-for="n in 24" :key="'pv-x-' + n">{{ n }}</span>
              </div>
            </div>
          </div>
        </PanelCard>

        <PanelCard title="光照条件趋势">
          <template #headerRight>
            <span class="legend-box">
              <span class="legend-item"><i class="legend light"></i>辐照强度</span>
            </span>
          </template>

          <div class="chart-card-wrap">
            <div class="y-axis-labels">
              <span>强</span>
              <span>中</span>
              <span>弱</span>
            </div>

            <div class="mock-line-chart">
              <div class="chart-grid">
                <span v-for="n in 5" :key="'ir-grid-' + n" class="grid-line"></span>
              </div>

              <div class="area-layer light-area">
                <div
                  v-for="(item, index) in irradianceBars"
                  :key="'ir-area-' + index"
                  class="area-bar light-area-bar"
                  :style="{ height: item + '%' }"
                ></div>
              </div>

              <div class="line-layer">
                <div
                  v-for="(item, index) in irradianceBars"
                  :key="'ir-point-' + index"
                  class="point-wrap"
                  :style="{
                    left: `${(index / (irradianceBars.length - 1)) * 100}%`,
                    bottom: `${item}%`
                  }"
                >
                  <span class="point light-point"></span>
                  <span
                    v-if="index < irradianceBars.length - 1"
                    class="segment light-segment"
                    :style="getSegmentStyle(irradianceBars, index)"
                  ></span>
                </div>
              </div>

              <div class="x-axis">
                <span v-for="n in 24" :key="'ir-x-' + n">{{ n }}</span>
              </div>
            </div>
          </div>
        </PanelCard>
      </section>

      <section class="two-col-grid">
        <PanelCard title="分析说明">
          <ul class="info-list">
            <li>光伏出力受辐照度、温度及天气变化影响明显。</li>
            <li>系统优先消纳本地光伏发电，减少电网购电需求。</li>
            <li>在中午高辐照时段，光伏出力达到日内峰值。</li>
            <li>可结合储能系统提升光伏消纳率并降低弃光率。</li>
          </ul>
        </PanelCard>

        <PanelCard title="运行结论">
          <p class="info-paragraph">
            当前分析结果表明，光伏系统在日间可稳定提供较高比例的楼宇供能，
            对降低购电成本和提升新能源利用率具有明显作用。
          </p>
        </PanelCard>
      </section>

      <PanelCard title="光伏出力数据表">
        <template #headerRight>
          <span class="table-count">共 {{ pvTable.length }} 条</span>
        </template>

        <PvDataTable :data="pvTable" />
      </PanelCard>
    </div>
  </MainLayout>
</template>

<script setup>
import { ref } from 'vue'
import MainLayout from '../components/layout/MainLayout.vue'
import PanelCard from '../components/common/PanelCard.vue'
import StatCard from '../components/common/StatCard.vue'
import PvDataTable from '../components/common/PvDataTable.vue'
import { useMessageStore } from '../stores/message'
import { pvStats, pvBars, irradianceBars, pvTable } from '../mock/pv'

const messageStore = useMessageStore()

const analysisDate = ref('2026-03-16')
const granularity = ref('1小时')
const mode = ref('all')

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

const handleAnalysis = () => {
  messageStore.showMessage('光伏出力分析已完成', 'success')
}

const handleExport = () => {
  messageStore.showMessage('导出功能开发中，当前为演示占位', 'info')
}
</script>

<style scoped>
.legend-box {
  display: flex;
  gap: 14px;
  align-items: center;
}

.legend-item {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
  color: var(--color-text-secondary);
}

.legend {
  width: 12px;
  height: 12px;
  border-radius: 3px;
  display: inline-block;
}

.legend.pv {
  background: #ffb347;
}

.legend.light {
  background: #6fa8ff;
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
  opacity: 0.18;
}

.area-bar {
  flex: 1;
  min-height: 6px;
  border-radius: 8px 8px 0 0;
}

.pv-area-bar {
  background: linear-gradient(180deg, #ffd08a, #ffaf3f);
}

.light-area-bar {
  background: linear-gradient(180deg, #90b8ff, #4f84ef);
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

.pv-point {
  background: #ff9f2f;
  box-shadow: 0 2px 8px rgba(255, 159, 47, 0.22);
}

.light-point {
  background: #216bff;
  box-shadow: 0 2px 8px rgba(33, 107, 255, 0.25);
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

.pv-segment {
  background: linear-gradient(90deg, #ffd08a, #ff9f2f);
}

.light-segment {
  background: linear-gradient(90deg, #5b8cff, #216bff);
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

@media (max-width: 768px) {
  .chart-card-wrap {
    gap: 8px;
  }

  .y-axis-labels {
    width: 20px;
    font-size: 11px;
  }
}
</style>