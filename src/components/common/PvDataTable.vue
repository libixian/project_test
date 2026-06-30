<template>
  <div class="table-wrap">
    <table>
      <thead>
        <tr>
          <th>时间</th>
          <th>辐照度(W/㎡)</th>
          <th>组件温度(℃)</th>
          <th>光伏出力(kW)</th>
          <th>本地消纳(kW)</th>
          <th>弃光(kW)</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="row in data" :key="row.time">
          <td>{{ row.time }}</td>
          <td>{{ row.irradiance }}</td>
          <td>{{ row.temperature }}</td>
          <td>{{ row.pvPower }}</td>
          <td>{{ row.selfUse }}</td>
          <td>{{ row.curtailment }}</td>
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
  min-width: 760px;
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
</style>