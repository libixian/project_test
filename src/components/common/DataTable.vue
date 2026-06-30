<template>
  <div class="table-wrap">
    <table>
      <thead>
        <tr>
          <th>数据名称</th>
          <th>数据类型</th>
          <th>时间粒度</th>
          <th>开始时间</th>
          <th>结束时间</th>
          <th>状态</th>
          <th>更新时间</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="row in data" :key="row.name + row.updateTime">
          <td>{{ row.name }}</td>
          <td>{{ row.type }}</td>
          <td>{{ row.granularity }}</td>
          <td>{{ row.startTime }}</td>
          <td>{{ row.endTime }}</td>
          <td>
            <span class="tag" :class="getTagClass(row.status)">
              {{ row.status }}
            </span>
          </td>
          <td>{{ row.updateTime }}</td>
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

const getTagClass = (status) => {
  if (status === '已接入') return 'success'
  if (status === '启用中') return 'primary'
  if (status === '已归档') return 'gray'
  return ''
}
</script>

<style scoped>
.table-wrap {
  width: 100%;
  overflow-x: auto;
}

table {
  width: 100%;
  border-collapse: collapse;
  min-width: 980px;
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

.tag {
  display: inline-block;
  padding: 4px 10px;
  border-radius: 999px;
  font-size: 12px;
}

.tag.success {
  background: #eaf8ea;
  color: #2f8f4e;
}

.tag.primary {
  background: #e8f1ff;
  color: #216bff;
}

.tag.gray {
  background: #f0f2f5;
  color: #6f7f97;
}
</style>