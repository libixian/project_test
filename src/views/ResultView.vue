<template>
  <MainLayout>
    <div class="page-section result-page">
      <PanelCard title="结果分析条件">
        <div class="filter-bar">
          <div class="form-item">
            <label>分析周期</label>
            <select v-model="period">
              <option value="day">日分析</option>
              <option value="week">周分析</option>
              <option value="month">月分析</option>
            </select>
          </div>

          <div class="form-item">
            <label>分析日期</label>
            <input type="date" v-model="analysisDate" />
          </div>

          <div class="form-item">
            <label>结果类型</label>
            <select v-model="resultType">
              <option value="all">综合结果</option>
              <option value="forecast">预测结果</option>
              <option value="purchase">购电结果</option>
            </select>
          </div>

          <div class="btn-group">
            <button class="btn btn-primary" @click="handleAnalysis">开始分析</button>
            <button class="btn btn-secondary">导出报告</button>
          </div>
        </div>
      </PanelCard>

      <section class="stats-grid">
        <StatCard
          v-for="item in resultStats"
          :key="item.title"
          :title="item.title"
          :value="item.value"
          :sub="item.sub"
        />
      </section>

      <section class="two-col-grid">
        <PanelCard title="成本对比分析">
          <div class="compare-chart">
            <div class="compare-row" v-for="item in costCompare" :key="item.name">
              <div class="label">{{ item.name }}</div>
              <div class="bar-wrap">
                <div class="bar blue" :style="{ width: item.value + '%' }"></div>
              </div>
              <div class="value">{{ item.value }}%</div>
            </div>
          </div>
        </PanelCard>

        <PanelCard title="能源构成占比">
          <div class="mix-chart">
            <div class="mix-item" v-for="item in energyMix" :key="item.name">
              <div class="mix-top">
                <span>{{ item.name }}</span>
                <strong>{{ item.value }}%</strong>
              </div>
              <div class="mix-track">
                <div
                  class="mix-fill"
                  :class="getMixClass(item.name)"
                  :style="{ width: item.value + '%' }"
                ></div>
              </div>
            </div>
          </div>
        </PanelCard>
      </section>

      <section class="two-col-grid">
        <PanelCard title="关键结论">
          <div class="conclusion-box">
            <ul class="info-list">
              <li>负荷预测结果能够较好反映楼宇日内负荷变化趋势。</li>
              <li>购电优化后，峰时段购电量明显降低，总成本下降显著。</li>
              <li>光伏优先消纳策略提升了新能源利用率，减少了外部购电依赖。</li>
              <li>储能参与削峰填谷后，系统运行的经济性与灵活性均有所提高。</li>
              <li>预测与优化协同后，能够为楼宇智能购电决策提供有效支持。</li>
            </ul>
          </div>
        </PanelCard>

        <PanelCard title="综合评价">
          <div class="score-box">
            <div class="score-circle">
              <span>91</span>
            </div>
            <div class="score-text">
              <h4>系统综合评分</h4>
              <p class="info-paragraph">
                当前方案在经济性、稳定性和新能源利用率方面表现较优，
                适合继续作为推荐购电策略。
              </p>
            </div>
          </div>
        </PanelCard>
      </section>

      <PanelCard title="结果汇总表">
        <template #headerRight>
          <span class="table-count">共 {{ resultTable.length }} 项</span>
        </template>

        <ResultSummaryTable :data="resultTable" />
      </PanelCard>
    </div>
  </MainLayout>
</template>

<script setup>
import { ref } from 'vue'
import MainLayout from '../components/layout/MainLayout.vue'
import PanelCard from '../components/common/PanelCard.vue'
import StatCard from '../components/common/StatCard.vue'
import ResultSummaryTable from '../components/common/ResultSummaryTable.vue'
import {
  resultStats,
  costCompare,
  energyMix,
  resultTable
} from '../mock/result'

const period = ref('day')
const analysisDate = ref('2026-03-16')
const resultType = ref('all')

const handleAnalysis = () => {
  console.log('开始结果分析：', {
    period: period.value,
    analysisDate: analysisDate.value,
    resultType: resultType.value
  })
}

const getMixClass = (name) => {
  if (name === '电网购电') return 'blue'
  if (name === '光伏供能') return 'green'
  if (name === '储能调节') return 'orange'
  return ''
}
</script>

<style scoped>
.compare-chart {
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.compare-row {
  display: grid;
  grid-template-columns: 130px 1fr 60px;
  align-items: center;
  gap: 12px;
}

.compare-row .label {
  font-size: 14px;
  color: var(--color-text-main);
}

.bar-wrap {
  height: 14px;
  background: #edf2f7;
  border-radius: 999px;
  overflow: hidden;
}

.bar {
  height: 100%;
  border-radius: 999px;
}

.bar.blue {
  background: linear-gradient(90deg, #7fb0ff, #216bff);
}

.compare-row .value {
  font-size: 13px;
  color: var(--color-text-secondary);
  text-align: right;
}

.mix-chart {
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.mix-item {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.mix-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  color: var(--color-text-main);
  font-size: 14px;
}

.mix-track {
  height: 12px;
  background: #edf2f7;
  border-radius: 999px;
  overflow: hidden;
}

.mix-fill {
  height: 100%;
  border-radius: 999px;
}

.mix-fill.blue {
  background: linear-gradient(90deg, #7fb0ff, #216bff);
}

.mix-fill.green {
  background: linear-gradient(90deg, #9ee0ac, #3fae5c);
}

.mix-fill.orange {
  background: linear-gradient(90deg, #ffd08a, #ff9f2f);
}

.score-box {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 18px;
  padding: 10px 0;
}

.score-circle {
  width: 120px;
  height: 120px;
  border-radius: 50%;
  background: linear-gradient(135deg, #d8e7ff, #216bff);
  display: flex;
  align-items: center;
  justify-content: center;
}

.score-circle span {
  font-size: 34px;
  font-weight: 700;
  color: #fff;
}

.score-text {
  text-align: center;
}

.score-text h4 {
  margin: 0 0 10px;
  color: var(--color-text-main);
}

@media (max-width: 768px) {
  .compare-row {
    grid-template-columns: 1fr;
    gap: 8px;
  }

  .compare-row .value {
    text-align: left;
  }
}
</style>