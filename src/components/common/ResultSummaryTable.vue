<template>
  <div class="table-wrap">
    <table>
      <thead>
        <tr>
          <th>分析项目</th>
          <th>优化前</th>
          <th>优化后</th>
          <th>改善情况</th>
          <th>备注</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="row in data" :key="row.item">
          <td>{{ row.item }}</td>
          <td>{{ row.before }}</td>
          <td>{{ row.after }}</td>
          <td class="improve">{{ row.improvement }}</td>
          <td>{{ row.remark }}</td>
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
  min-width: 820px;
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

.improve {
  color: #216bff;
  font-weight: 600;
}
</style>