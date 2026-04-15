<!-- 折线图组件 -->
<template>
  <!-- 碳减排趋势分析图表容器 -->
  <div ref="chartRef" class="carbon-line-chart"></div>
</template>

<script setup lang="ts">
// watch ：响应式数据监听函数，用于监听 props.chartOption 的变化。
// 当图表配置更新时，自动调用 myChart.setOption 更新图表内容，确保图表与数据保持同步。
// 这里是为了让折线图反复利用，每次传递props.chartOption即可更新图表数据。
// 同时，折线图数据在需要页面中自定义，这里只是负责渲染图表。
import { ref, onMounted, onUnmounted, watch } from 'vue'
import * as echarts from 'echarts/core'
import { LineChart } from 'echarts/charts'
import { TitleComponent, TooltipComponent, GridComponent, LegendComponent } from 'echarts/components'
import { CanvasRenderer } from 'echarts/renderers'

// 注册必要的组件
echarts.use([
  TitleComponent,
  TooltipComponent,
  GridComponent,
  LegendComponent,
  LineChart,
  CanvasRenderer
])

interface ChartOption {
  grid: any
  xAxis: any
  yAxis: any
  series: any[]
}

const props = defineProps<{
  chartOption: ChartOption
}>()

const chartRef = ref<HTMLDivElement>()
let myChart: echarts.ECharts | null = null

onMounted(() => {
  if (!chartRef.value) return
  
  myChart = echarts.init(chartRef.value)
  
  if (props.chartOption) {
    myChart.setOption(props.chartOption as any)
  }
  
  // 响应式处理
  const handleResize = () => {
    myChart?.resize()
  }
  window.addEventListener('resize', handleResize)
  
  // 清理函数
  onUnmounted(() => {
    window.removeEventListener('resize', handleResize)
    myChart?.dispose()
  })
})

// 监听配置变化，重新渲染图表
watch(() => props.chartOption, (newOption) => {
  if (myChart && newOption) {
    myChart.setOption(newOption as any)
  }
}, { deep: true })
</script>

<style scoped>
.carbon-line-chart {
  width: 100%;
  height: 100%;
  min-height: 250px;
}
</style>
