<template>
  <div class="table-wrap">
    <table>
      <thead>
        <tr>
          <th>时间</th>
          <th>SOC(%)</th>
          <th>功率(kW)</th>
          <th>运行模式</th>
          <th>调度动作</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="row in data" :key="row.time">
          <td>{{ row.time }}</td>
          <td>{{ row.soc }}</td>
          <td>
            <span :class="row.power >= 0 ? 'charge' : 'discharge'">
              {{ row.power }}
            </span>
          </td>
          <td>
            <span class="tag" :class="row.mode === '充电' ? 'charge-tag' : 'discharge-tag'">
              {{ row.mode }}
            </span>
          </td>
          <td>{{ row.action }}</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup>
defineProps({
  data: {
    type: Array,
    default: () => []
  }
})
</script>

<style scoped>
.table-wrap {
  width: 100%;
  overflow-x: auto;
}

table {
  width: 100%;
  min-width: 720px;
  border-collapse: collapse;
}

th,
td {
  text-align: center;
  padding: 12px 10px;
  border-bottom: 1px solid #edf1f5;
  font-size: 14px;
}

th {
  background: #f8fafc;
  color: #4e5d78;
  font-weight: 600;
}

td {
  color: #22324c;
}

.charge {
  color: #2f8f4e;
  font-weight: 600;
}

.discharge {
  color: #d43838;
  font-weight: 600;
}

.tag {
  display: inline-block;
  padding: 4px 10px;
  border-radius: 999px;
  font-size: 12px;
}

.charge-tag {
  background: #eaf8ea;
  color: #2f8f4e;
}

.discharge-tag {
  background: #ffe8e8;
  color: #d43838;
}
</style>