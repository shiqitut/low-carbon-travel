<!-- 散点图-->
<script setup lang="ts">
import { ref, onMounted, onUnmounted, watch } from 'vue'
import * as echarts from 'echarts'

interface ScatterOption {
  tooltip?: any
  legend?: any
  xAxis?: any
  yAxis?: any
  series: any[]
}

const props = defineProps<{
  chartOption: ScatterOption
}>()

const chartRef = ref<HTMLElement | null>(null)
let myChart: echarts.ECharts | null = null

onMounted(() => {
  if (chartRef.value) {
    myChart = echarts.init(chartRef.value)
    if (props.chartOption) {
      myChart.setOption(props.chartOption as any)
    }
  }
})

onUnmounted(() => {
  if (myChart) {
    myChart.dispose()
    myChart = null
  }
})

watch(() => props.chartOption, (newOption) => {
  if (myChart && newOption) {
    myChart.setOption(newOption as any, true)
  }
}, { deep: true, immediate: true })
</script>
<template>
  <div ref="chartRef" style="width: 100%; height: 100%;"></div>
</template>
