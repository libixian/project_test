<template>
  <MainLayout>
    <div class="page-section forecast-page">
      <PanelCard title="预测参数设置">
        <div class="filter-bar">
          <div class="form-item">
            <label>预测模型</label>
            <select v-model="modelName">
              <option value="PSR-SRMN">PSR-SRMN</option>
              <option value="LSTM">LSTM</option>
              <option value="GRU">GRU</option>
              <option value="Transformer">Transformer</option>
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

          <div class="form-item">
            <label>预测起始日期</label>
            <input type="date" v-model="forecastDate" />
          </div>

          <div class="form-item">
            <label>预测步长</label>
            <select v-model="forecastStep">
              <option value="24">24步</option>
              <option value="48">48步</option>
              <option value="72">72步</option>
            </select>
          </div>

          <div class="btn-group">
            <button class="btn btn-primary" @click="handlePredict">开始预测</button>
            <button class="btn btn-secondary">导出结果</button>
          </div>
        </div>
      </PanelCard>

      <section class="stats-grid">
        <StatCard
          v-for="item in forecastStats"
          :key="item.title"
          :title="item.title"
          :value="item.value"
          :sub="item.sub"
        />
      </section>

      <section class="two-col-grid">
        <PanelCard title="历史值与预测值趋势对比">
          <template #headerRight>
            <span class="legend-box">
              <span class="legend-item"><i class="legend actual"></i>实际值</span>
              <span class="legend-item"><i class="legend predict"></i>预测值</span>
            </span>
          </template>

          <div class="double-chart">
            <div class="chart-group">
              <div class="bars">
                <div class="bar-pair" v-for="(item, index) in actualBars" :key="index">
                  <div class="mini-bar actual-bar" :style="{ height: item + '%' }"></div>
                  <div class="mini-bar predict-bar" :style="{ height: predictBars[index] + '%' }"></div>
                </div>
              </div>
              <div class="x-axis">
                <span v-for="n in 24" :key="n">{{ n }}</span>
              </div>
            </div>
          </div>
        </PanelCard>

        <PanelCard title="模型说明">
          <div class="info-box">
            <h4>当前模型</h4>
            <p class="info-paragraph">
              当前页面以 <strong>{{ modelName }}</strong> 作为展示模型，
              可对楼宇未来多个时段的负荷需求进行预测，并为购电优化模块提供输入。
            </p>

            <h4>输入特征</h4>
            <ul class="info-list">
              <li>历史负荷序列</li>
              <li>时间周期特征</li>
              <li>光伏出力相关信息</li>
              <li>储能运行状态参数</li>
            </ul>

            <h4>输出内容</h4>
            <ul class="info-list">
              <li>未来多时段负荷预测值</li>
              <li>误差指标统计结果</li>
              <li>预测结果表格与趋势图</li>
            </ul>
          </div>
        </PanelCard>
      </section>

      <PanelCard title="预测结果列表">
        <template #headerRight>
          <span class="table-count">共 {{ forecastTable.length }} 条</span>
        </template>

        <ForecastResultTable :data="forecastTable" />
      </PanelCard>
    </div>
  </MainLayout>
</template>

<script setup>

import { ref } from 'vue'
import { useMessageStore } from '../stores/message'
import MainLayout from '../components/layout/MainLayout.vue'
import PanelCard from '../components/common/PanelCard.vue'
import StatCard from '../components/common/StatCard.vue'
import ForecastResultTable from '../components/common/ForecastResultTable.vue'
import {
  forecastStats,
  forecastTable,
  actualBars,
  predictBars
} from '../mock/forecast'

const messageStore = useMessageStore()

const modelName = ref('PSR-SRMN')
const granularity = ref('1小时')
const forecastDate = ref('2026-03-16')
const forecastStep = ref('24')

const handlePredict = () => {
  console.log('开始预测：', {
    model: modelName.value,
    granularity: granularity.value,
    date: forecastDate.value,
    step: forecastStep.value
  })

  messageStore.showMessage(`已使用 ${modelName.value} 完成预测计算`, 'success')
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

.legend.actual {
  background: #5b8cff;
}

.legend.predict {
  background: #ffb347;
}

.double-chart {
  width: 100%;
}

.chart-group {
  height: 300px;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
}

.bars {
  flex: 1;
  display: flex;
  align-items: flex-end;
  gap: 8px;
}

.bar-pair {
  flex: 1;
  display: flex;
  align-items: flex-end;
  justify-content: center;
  gap: 4px;
  height: 100%;
}

.mini-bar {
  width: 40%;
  min-height: 12px;
  border-radius: 6px 6px 0 0;
}

.actual-bar {
  background: linear-gradient(180deg, #6d99ff, #3d73ef);
}

.predict-bar {
  background: linear-gradient(180deg, #ffd08a, #ffaf3f);
}

.x-axis {
  display: flex;
  gap: 8px;
  margin-top: 10px;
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
</style>