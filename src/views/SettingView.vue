<template>
  <MainLayout>
    <div class="page-section setting-page">
      <PanelCard title="系统设置概览">
        <section class="stats-grid">
          <StatCard
            v-for="item in settingStats"
            :key="item.title"
            :title="item.title"
            :value="item.value"
            :sub="item.sub"
          />
        </section>
      </PanelCard>

      <section class="two-col-grid">
        <PanelCard title="预测模型参数">
          <div class="form-grid">
            <div class="form-item">
              <label>默认模型</label>
              <select v-model="modelForm.modelName">
                <option value="PSR-SRMN">PSR-SRMN</option>
                <option value="LSTM">LSTM</option>
                <option value="GRU">GRU</option>
                <option value="Transformer">Transformer</option>
              </select>
            </div>

            <div class="form-item">
              <label>时间粒度</label>
              <select v-model="modelForm.granularity">
                <option value="10分钟">10分钟</option>
                <option value="30分钟">30分钟</option>
                <option value="1小时">1小时</option>
              </select>
            </div>

            <div class="form-item">
              <label>默认预测步长</label>
              <input v-model="modelForm.step" type="number" />
            </div>

            <div class="form-item">
              <label>训练轮数</label>
              <input v-model="modelForm.epochs" type="number" />
            </div>

            <div class="form-item full-row">
              <label>模型说明</label>
              <textarea v-model="modelForm.desc" rows="4"></textarea>
            </div>
          </div>
        </PanelCard>

        <PanelCard title="分时电价参数">
          <div class="form-grid">
            <div class="form-item">
              <label>峰段电价 (元/kWh)</label>
              <input v-model="priceForm.peak" type="number" step="0.01" />
            </div>

            <div class="form-item">
              <label>平段电价 (元/kWh)</label>
              <input v-model="priceForm.flat" type="number" step="0.01" />
            </div>

            <div class="form-item">
              <label>谷段电价 (元/kWh)</label>
              <input v-model="priceForm.valley" type="number" step="0.01" />
            </div>

            <div class="form-item">
              <label>默认电价方案</label>
              <select v-model="priceForm.plan">
                <option value="A">方案 A</option>
                <option value="B">方案 B</option>
                <option value="C">方案 C</option>
              </select>
            </div>

            <div class="form-item full-row">
              <label>电价时段备注</label>
              <textarea v-model="priceForm.remark" rows="4"></textarea>
            </div>
          </div>
        </PanelCard>
      </section>

      <section class="two-col-grid">
        <PanelCard title="储能运行参数">
          <div class="form-grid">
            <div class="form-item">
              <label>额定容量 (kWh)</label>
              <input v-model="storageForm.capacity" type="number" />
            </div>

            <div class="form-item">
              <label>最大充电功率 (kW)</label>
              <input v-model="storageForm.maxCharge" type="number" />
            </div>

            <div class="form-item">
              <label>最大放电功率 (kW)</label>
              <input v-model="storageForm.maxDischarge" type="number" />
            </div>

            <div class="form-item">
              <label>SOC 下限 (%)</label>
              <input v-model="storageForm.socMin" type="number" />
            </div>

            <div class="form-item">
              <label>SOC 上限 (%)</label>
              <input v-model="storageForm.socMax" type="number" />
            </div>

            <div class="form-item">
              <label>默认运行模式</label>
              <select v-model="storageForm.mode">
                <option value="peak">削峰填谷</option>
                <option value="pv-first">光伏优先协同</option>
                <option value="economic">经济性优先</option>
              </select>
            </div>
          </div>
        </PanelCard>

        <PanelCard title="系统基础设置">
          <div class="form-grid">
            <div class="form-item">
              <label>系统名称</label>
              <input v-model="systemForm.name" type="text" />
            </div>

            <div class="form-item">
              <label>管理员名称</label>
              <input v-model="systemForm.admin" type="text" />
            </div>

            <div class="form-item">
              <label>默认主题</label>
              <select v-model="systemForm.theme">
                <option value="light">浅色主题</option>
                <option value="blue">蓝色主题</option>
              </select>
            </div>

            <div class="form-item">
              <label>结果保留天数</label>
              <input v-model="systemForm.keepDays" type="number" />
            </div>

            <div class="form-item full-row">
              <label>系统说明</label>
              <textarea v-model="systemForm.desc" rows="4"></textarea>
            </div>
          </div>
        </PanelCard>
      </section>

      <PanelCard title="操作区">
        <div class="action-bar">
          <button class="btn btn-primary" @click="handleSave">保存设置</button>
          <button class="btn btn-secondary" @click="handleReset">恢复默认</button>
        </div>
      </PanelCard>
    </div>
  </MainLayout>
</template>

<script setup>
import { reactive } from 'vue'
// import { reactive } from 'vue'
import { useMessageStore } from '../stores/message'
import MainLayout from '../components/layout/MainLayout.vue'
import PanelCard from '../components/common/PanelCard.vue'
import StatCard from '../components/common/StatCard.vue'

const messageStore = useMessageStore()

const settingStats = [
  { title: '当前模型', value: 'PSR-SRMN', sub: '已设为默认模型' },
  { title: '当前电价方案', value: '方案 A', sub: '峰平谷参数已启用' },
  { title: '储能运行模式', value: '削峰填谷', sub: '支持协同优化' },
  { title: '系统状态', value: '正常', sub: '配置可正常加载' }
]

const modelForm = reactive({
  modelName: 'PSR-SRMN',
  granularity: '1小时',
  step: 24,
  epochs: 100,
  desc: '用于楼宇短期多步负荷预测，为购电优化模块提供未来负荷输入。'
})

const priceForm = reactive({
  peak: 1.08,
  flat: 0.76,
  valley: 0.42,
  plan: 'A',
  remark: '峰平谷电价根据时段配置，用于生成分时购电优化方案。'
})

const storageForm = reactive({
  capacity: 200,
  maxCharge: 50,
  maxDischarge: 50,
  socMin: 20,
  socMax: 95,
  mode: 'peak'
})

const systemForm = reactive({
  name: '光伏楼宇短期负荷预测及购电策略优化平台',
  admin: '管理员',
  theme: 'blue',
  keepDays: 30,
  desc: '本系统用于实现楼宇负荷预测、分时购电优化、光伏消纳分析及储能调度辅助决策。'
})

const handleSave = () => {
  console.log('保存设置', {
    modelForm,
    priceForm,
    storageForm,
    systemForm
  })

  messageStore.showMessage('系统设置已保存', 'success')
}

const handleReset = () => {
  modelForm.modelName = 'PSR-SRMN'
  modelForm.granularity = '1小时'
  modelForm.step = 24
  modelForm.epochs = 100
  modelForm.desc = '用于楼宇短期多步负荷预测，为购电优化模块提供未来负荷输入。'

  priceForm.peak = 1.08
  priceForm.flat = 0.76
  priceForm.valley = 0.42
  priceForm.plan = 'A'
  priceForm.remark = '峰平谷电价根据时段配置，用于生成分时购电优化方案。'

  storageForm.capacity = 200
  storageForm.maxCharge = 50
  storageForm.maxDischarge = 50
  storageForm.socMin = 20
  storageForm.socMax = 95
  storageForm.mode = 'peak'

  systemForm.name = '光伏楼宇短期负荷预测及购电策略优化平台'
  systemForm.admin = '管理员'
  systemForm.theme = 'blue'
  systemForm.keepDays = 30
  systemForm.desc = '本系统用于实现楼宇负荷预测、分时购电优化、光伏消纳分析及储能调度辅助决策。'

  messageStore.showMessage('已恢复默认设置', 'warning')
}
</script>

<style scoped>
.form-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
}

.full-row {
  grid-column: 1 / -1;
}

.action-bar {
  display: flex;
  gap: 12px;
}

@media (max-width: 768px) {
  .form-grid {
    grid-template-columns: 1fr;
  }

  .full-row {
    grid-column: auto;
  }

  .action-bar {
    width: 100%;
  }

  .action-bar .btn {
    flex: 1;
  }
}
</style>