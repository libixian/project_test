<template>
  <MainLayout>
    <div class="page-section storage-page">
      <PanelCard title="储能调度条件">
        <div class="filter-bar">
          <div class="form-item">
            <label>调度日期</label>
            <input type="date" v-model="dispatchDate" />
          </div>

          <div class="form-item">
            <label>调度模式</label>
            <select v-model="dispatchMode">
              <option value="peak">削峰填谷</option>
              <option value="pv-first">光伏优先协同</option>
              <option value="economic">经济性优先</option>
            </select>
          </div>

          <div class="form-item">
            <label>时间粒度</label>
            <select v-model="granularity">
              <option value="1小时">1小时</option>
              <option value="30分钟">30分钟</option>
              <option value="10分钟">10分钟</option>
            </select>
          </div>

          <div class="btn-group">
            <button class="btn btn-primary" @click="handleDispatch">开始调度</button>
            <button class="btn btn-secondary" @click="handleExport">导出结果</button>
          </div>
        </div>
      </PanelCard>

      <section class="stats-grid">
        <StatCard
          v-for="item in storageStats"
          :key="item.title"
          :title="item.title"
          :value="item.value"
          :sub="item.sub"
        />
      </section>

      <section class="two-col-grid">
        <PanelCard title="SOC 变化趋势">
          <template #headerRight>
            <span class="legend-box">
              <span class="legend-item"><i class="legend soc"></i>SOC</span>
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
                <span v-for="n in 5" :key="'soc-grid-' + n" class="grid-line"></span>
              </div>

              <div class="area-layer soc-area">
                <div
                  v-for="(item, index) in socBars"
                  :key="'soc-area-' + index"
                  class="area-bar soc-area-bar"
                  :style="{ height: item + '%' }"
                ></div>
              </div>

              <div class="line-layer">
                <div
                  v-for="(item, index) in socBars"
                  :key="'soc-point-' + index"
                  class="point-wrap"
                  :style="{
                    left: `${(index / (socBars.length - 1)) * 100}%`,
                    bottom: `${item}%`
                  }"
                >
                  <span class="point soc-point"></span>
                  <span
                    v-if="index < socBars.length - 1"
                    class="segment soc-segment"
                    :style="getSegmentStyle(socBars, index)"
                  ></span>
                </div>
              </div>

              <div class="x-axis">
                <span v-for="n in 24" :key="'soc-x-' + n">{{ n }}</span>
              </div>
            </div>
          </div>
        </PanelCard>

        <PanelCard title="充放电功率趋势">
          <template #headerRight>
            <span class="legend-box">
              <span class="legend-item"><i class="legend charge"></i>充电</span>
              <span class="legend-item"><i class="legend discharge"></i>放电</span>
            </span>
          </template>

          <div class="chart-card-wrap">
            <div class="y-axis-labels">
              <span>充</span>
              <span>零</span>
              <span>放</span>
            </div>

            <div class="mock-power-chart">
              <div class="middle-line"></div>

              <div class="bars">
                <div class="power-bar-item" v-for="(value, index) in powerBars" :key="'power-' + index">
                  <div
                    class="power-bar"
                    :class="value >= 0 ? 'charge-bar' : 'discharge-bar'"
                    :style="{ height: `${Math.abs(value) * 3}%` }"
                  ></div>
                </div>
              </div>

              <div class="x-axis">
                <span v-for="n in 24" :key="'power-x-' + n">{{ n }}</span>
              </div>
            </div>
          </div>
        </PanelCard>
      </section>

      <section class="two-col-grid">
        <PanelCard title="调度说明">
          <ul class="info-list">
            <li>谷时段优先进行储能充电，提高次日调节能力。</li>
            <li>峰时段通过储能放电降低高价购电影响。</li>
            <li>可与光伏出力协同，实现新能源优先消纳。</li>
            <li>调度过程需满足 SOC 与充放电功率约束。</li>
          </ul>
        </PanelCard>

        <PanelCard title="调度结论">
          <p class="info-paragraph">
            当前储能运行策略能够有效配合光伏与购电优化模块，
            在削峰填谷、降低成本和提升系统灵活性方面表现良好。
          </p>
        </PanelCard>
      </section>

      <PanelCard title="储能调度数据表">
        <template #headerRight>
          <span class="table-count">共 {{ storageTable.length }} 条</span>
        </template>

        <StorageDataTable :data="storageTable" />
      </PanelCard>
    </div>
  </MainLayout>
</template>

<script setup>
import { ref } from 'vue'
import MainLayout from '../components/layout/MainLayout.vue'
import PanelCard from '../components/common/PanelCard.vue'
import StatCard from '../components/common/StatCard.vue'
import StorageDataTable from '../components/common/StorageDataTable.vue'
import { useMessageStore } from '../stores/message'
import { storageStats, socBars, powerBars, storageTable } from '../mock/storage'

const messageStore = useMessageStore()

const dispatchDate = ref('2026-03-16')
const dispatchMode = ref('peak')
const granularity = ref('1小时')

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

const handleDispatch = () => {
  messageStore.showMessage('储能调度分析已完成', 'success')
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

.legend.soc {
  background: #6fa8ff;
}

.legend.charge {
  background: #72c98a;
}

.legend.discharge {
  background: #ff8c8c;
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

.soc-area-bar {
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

.soc-point {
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

.soc-segment {
  background: linear-gradient(90deg, #5b8cff, #216bff);
}

.mock-power-chart {
  position: relative;
  height: 300px;
  flex: 1;
  padding: 16px 0 34px;
  overflow: hidden;
}

.middle-line {
  position: absolute;
  left: 0;
  right: 0;
  top: calc(50% - 1px);
  border-top: 2px dashed #dbe4f0;
}

.bars {
  position: absolute;
  inset: 16px 0 34px 0;
  display: flex;
  gap: 8px;
  align-items: center;
}

.power-bar-item {
  flex: 1;
  height: 100%;
  position: relative;
}

.power-bar {
  position: absolute;
  left: 10%;
  width: 80%;
  border-radius: 8px;
  min-height: 10px;
}

.charge-bar {
  bottom: 50%;
  background: linear-gradient(180deg, #9ae2ad, #4eae6b);
}

.discharge-bar {
  top: 50%;
  background: linear-gradient(180deg, #ffb0b0, #ef5b5b);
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