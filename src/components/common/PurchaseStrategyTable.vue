<template>
  <div class="table-wrap">
    <table>
      <thead>
        <tr>
          <th>时段</th>
          <th>电价类型</th>
          <th>负荷(kW)</th>
          <th>光伏(kW)</th>
          <th>储能调节(kW)</th>
          <th>电网购电(kW)</th>
          <th>策略说明</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="row in data" :key="row.time">
          <td>{{ row.time }}</td>
          <td>
            <span class="tag" :class="getTagClass(row.priceType)">
              {{ row.priceType }}
            </span>
          </td>
          <td>{{ row.load }}</td>
          <td>{{ row.pv }}</td>
          <td>{{ row.storage }}</td>
          <td>{{ row.grid }}</td>
          <td>{{ row.strategy }}</td>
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

const getTagClass = (type) => {
  if (type === '峰') return 'peak'
  if (type === '平') return 'flat'
  if (type === '谷') return 'valley'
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
  min-width: 960px;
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

.tag.peak {
  background: #ffe8e8;
  color: #d43838;
}

.tag.flat {
  background: #e8f1ff;
  color: #216bff;
}

.tag.valley {
  background: #eaf8ea;
  color: #2f8f4e;
}
</style>