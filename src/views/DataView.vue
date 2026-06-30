<template>
  <MainLayout>
    <div class="page-section data-page">
      <section class="stats-grid">
        <StatCard
          v-for="item in dataStats"
          :key="item.title"
          :title="item.title"
          :value="item.value"
          :sub="item.sub"
        />
      </section>

      <PanelCard title="数据筛选与导入">
        <div class="filter-bar">
          <div class="form-item">
            <label>数据类型</label>
            <select v-model="selectedType">
              <option value="">全部</option>
              <option value="负荷数据">负荷数据</option>
              <option value="光伏数据">光伏数据</option>
              <option value="电价数据">电价数据</option>
              <option value="储能参数">储能参数</option>
            </select>
          </div>

          <div class="form-item">
            <label>起始日期</label>
            <input type="date" v-model="startDate" />
          </div>

          <div class="form-item">
            <label>结束日期</label>
            <input type="date" v-model="endDate" />
          </div>

          <div class="btn-group">
            <button class="btn btn-primary" @click="handleSearch">查询</button>
            <button class="btn btn-secondary">导入数据</button>
          </div>
        </div>
      </PanelCard>

      <section class="two-col-grid">
        <PanelCard title="数据列表">
          <template #headerRight>
            <span class="table-count">共 {{ filteredTable.length }} 条</span>
          </template>

          <DataTable :data="filteredTable" />
        </PanelCard>

        <PanelCard title="数据接入说明">
          <div class="info-box">
            <h4>支持的数据类型</h4>
            <ul class="info-list">
              <li>楼宇历史负荷数据</li>
              <li>光伏出力数据</li>
              <li>分时电价数据</li>
              <li>储能系统参数数据</li>
            </ul>

            <h4>推荐文件格式</h4>
            <ul class="info-list">
              <li>CSV：时序数据导入</li>
              <li>Excel：批量参数表导入</li>
              <li>JSON：系统配置项导入</li>
            </ul>

            <h4>字段建议</h4>
            <ul class="info-list">
              <li>时间戳</li>
              <li>负荷功率 / 光伏功率</li>
              <li>电价类型</li>
              <li>储能 SOC 及功率限制</li>
            </ul>
          </div>
        </PanelCard>
      </section>
    </div>
  </MainLayout>
</template>

<script setup>
import { computed, ref } from 'vue'
import MainLayout from '../components/layout/MainLayout.vue'
import StatCard from '../components/common/StatCard.vue'
import PanelCard from '../components/common/PanelCard.vue'
import DataTable from '../components/common/DataTable.vue'
import { dataStats, dataTable } from '../mock/data'
import { useMessageStore } from '../stores/message'


const messageStore = useMessageStore()
const selectedType = ref('')
const startDate = ref('')
const endDate = ref('')

const filteredTable = computed(() => {
  return dataTable.filter((item) => {
    const matchType = selectedType.value
      ? item.type === selectedType.value
      : true

    const matchStart = startDate.value
      ? item.startTime === '-' || item.startTime >= startDate.value
      : true

    const matchEnd = endDate.value
      ? item.endTime === '-' || item.endTime <= endDate.value
      : true

    return matchType && matchStart && matchEnd
  })
})

const handleSearch = () => {
  console.log('查询条件：', {
    type: selectedType.value,
    startDate: startDate.value,
    endDate: endDate.value
  })

  messageStore.showMessage(`查询完成，共匹配 ${filteredTable.value.length} 条数据`, 'success')
}
</script>

<style scoped>
.info-box h4 {
  margin: 0 0 10px;
  font-size: 15px;
  color: var(--color-text-main);
}
</style>