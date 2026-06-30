<template>
  <MainLayout>
    <div class="page-section purchase-page">
      <PanelCard title="购电优化参数设置">
        <div class="filter-bar">
          <div class="form-item">
            <label>优化目标</label>
            <select v-model="target">
              <option value="cost">购电成本最小</option>
              <option value="pv">光伏消纳优先</option>
              <option value="balance">经济性与稳定性平衡</option>
            </select>
          </div>

          <div class="form-item">
            <label>电价方案</label>
            <select v-model="pricePlan">
              <option value="A">方案 A</option>
              <option value="B">方案 B</option>
              <option value="C">方案 C</option>
            </select>
          </div>

          <div class="form-item">
            <label>储能策略</label>
            <select v-model="storageMode">
              <option value="peak">削峰填谷</option>
              <option value="pv-first">光伏优先协同</option>
              <option value="economic">经济性优先</option>
            </select>
          </div>

          <div class="form-item">
            <label>优化日期</label>
            <input type="date" v-model="optimizeDate" />
          </div>

          <div class="btn-group">
            <button class="btn btn-primary" @click="handleOptimize">开始优化</button>
            <button class="btn btn-secondary" @click="handleExport">导出方案</button>
          </div>
        </div>
      </PanelCard>

      <section class="stats-grid">
        <StatCard
          v-for="item in purchaseStats"
          :key="item.title"
          :title="item.title"
          :value="item.value"
          :sub="item.sub"
        />
      </section>

      <section class="two-col-grid">
        <PanelCard title="24小时分时购电策略曲线">
          <template #headerRight>
            <span class="legend-box">
              <span class="legend-item"><i class="legend line"></i>购电功率</span>
              <span class="legend-item"><i class="legend peak"></i>峰</span>
              <span class="legend-item"><i class="legend flat"></i>平</span>
              <span class="legend-item"><i class="legend valley"></i>谷</span>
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
                <span v-for="n in 5" :key="'grid-' + n" class="grid-line"></span>
              </div>

              <div class="area-layer power-area">
                <div
                  v-for="(item, index) in purchaseBars"
                  :key="'power-area-' + index"
                  class="area-bar power-area-bar"
                  :style="{ height: item + '%' }"
                ></div>
              </div>

              <div class="line-layer">
                <div
                  v-for="(item, index) in purchaseBars"
                  :key="'power-point-' + index"
                  class="point-wrap"
                  :style="{
                    left: `${(index / (purchaseBars.length - 1)) * 100}%`,
                    bottom: `${item}%`
                  }"
                >
                  <span class="point power-point"></span>
                  <span
                    v-if="index < purchaseBars.length - 1"
                    class="segment power-segment"
                    :style="getSegmentStyle(purchaseBars, index)"
                  ></span>
                </div>
              </div>

              <div class="price-band">
                <span
                  v-for="(item, index) in priceTypes"
                  :key="'band-' + index"
                  class="price-cell"
                  :class="getPriceClass(item)"
                ></span>
              </div>

              <div class="x-axis">
                <span v-for="n in 24" :key="'x-' + n">{{ n }}</span>
              </div>
            </div>
          </div>
        </PanelCard>

        <PanelCard title="策略说明">
          <div class="info-box">
            <h4>优化逻辑</h4>
            <ul class="info-list">
              <li>白天优先消纳光伏发电，减少外部购电。</li>
              <li>峰时段优先调用储能放电，实现削峰降本。</li>
              <li>谷时段适度增加购电并进行储能充电。</li>
              <li>平时段结合负荷预测结果维持经济购电。</li>
            </ul>

            <h4>约束条件</h4>
            <ul class="info-list">
              <li>储能 SOC 上下限约束</li>
              <li>充放电功率约束</li>
              <li>分时电价约束</li>
              <li>楼宇实际用能需求约束</li>
            </ul>

            <h4>当前模式</h4>
            <p class="info-paragraph">
              当前采用 <strong>{{ targetText }}</strong>，
              储能策略为 <strong>{{ storageText }}</strong>。
            </p>
          </div>
        </PanelCard>
      </section>

      <PanelCard title="购电优化结果表">
        <template #headerRight>
          <span class="table-count">共 {{ purchaseTable.length }} 条</span>
        </template>

        <PurchaseStrategyTable :data="purchaseTable" />
      </PanelCard>
    </div>
  </MainLayout>
</template>

<script setup>
import { computed, ref } from 'vue'
import MainLayout from '../components/layout/MainLayout.vue'
import PanelCard from '../components/common/PanelCard.vue'
import StatCard from '../components/common/StatCard.vue'
import PurchaseStrategyTable from '../components/common/PurchaseStrategyTable.vue'
import { useMessageStore } from '../stores/message'
import { purchaseStats, purchaseTable, purchaseBars, priceTypes } from '../mock/purchase'

const messageStore = useMessageStore()

const target = ref('cost')
const pricePlan = ref('A')
const storageMode = ref('peak')
const optimizeDate = ref('2026-03-16')

const targetText = computed(() => {
  if (target.value === 'cost') return '购电成本最小'
  if (target.value === 'pv') return '光伏消纳优先'
  return '经济性与稳定性平衡'
})

const storageText = computed(() => {
  if (storageMode.value === 'peak') return '削峰填谷'
  if (storageMode.value === 'pv-first') return '光伏优先协同'
  return '经济性优先'
})

const getPriceClass = (type) => {
  if (type === '峰') return 'peak-band'
  if (type === '平') return 'flat-band'
  if (type === '谷') return 'valley-band'
  return ''
}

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

const handleOptimize = () => {
  messageStore.showMessage('购电优化方案已生成', 'success')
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
  flex-wrap: wrap;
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

.legend.line {
  background: #216bff;
}

.legend.peak {
  background: #ff8c8c;
}

.legend.flat {
  background: #6fa8ff;
}

.legend.valley {
  background: #72c98a;
}

.chart-card-wrap {
  display: flex;
  gap: 12px;
}

.y-axis-labels {
  width: 28px;
  height: 320px;
  padding: 16px 0 54px;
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
  height: 320px;
  flex: 1;
  padding: 16px 0 54px;
  overflow: hidden;
}

.chart-grid {
  position: absolute;
  inset: 16px 0 54px 0;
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
  bottom: 54px;
  top: 16px;
  display: flex;
  align-items: flex-end;
  gap: 6px;
  opacity: 0.16;
}

.area-bar {
  flex: 1;
  min-height: 6px;
  border-radius: 8px 8px 0 0;
}

.power-area-bar {
  background: linear-gradient(180deg, #90b8ff, #216bff);
}

.line-layer {
  position: absolute;
  inset: 16px 0 54px 0;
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

.power-point {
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

.power-segment {
  background: linear-gradient(90deg, #5b8cff, #216bff);
}

.price-band {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 24px;
  height: 16px;
  display: flex;
  gap: 6px;
}

.price-cell {
  flex: 1;
  border-radius: 6px;
}

.peak-band {
  background: rgba(239, 91, 91, 0.28);
}

.flat-band {
  background: rgba(79, 132, 239, 0.22);
}

.valley-band {
  background: rgba(78, 174, 107, 0.24);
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

.info-box h4 {
  margin: 0 0 10px;
  font-size: 15px;
  color: var(--color-text-main);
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