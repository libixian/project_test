<template>
  <div class="table-wrap">
    <table>
      <thead>
        <tr>
          <th>时间</th>
          <th>实际值(kW)</th>
          <th>预测值(kW)</th>
          <th>误差(kW)</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="row in data" :key="row.time">
          <td>{{ row.time }}</td>
          <td>{{ row.actual }}</td>
          <td>{{ row.predicted }}</td>
          <td>
            <span :class="row.error >= 0 ? 'positive' : 'negative'">
              {{ row.error }}
            </span>
          </td>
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
  border-collapse: collapse;
  min-width: 640px;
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

.positive {
  color: #d43838;
  font-weight: 600;
}

.negative {
  color: #2f8f4e;
  font-weight: 600;
}
</style>