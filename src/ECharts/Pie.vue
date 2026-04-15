<!-- 饼图组件 -->
<template>
  <div ref="chartRef" class="pie-chart"></div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted, watch } from 'vue';
import * as echarts from 'echarts/core';
import { PieChart } from 'echarts/charts';
import { TitleComponent, TooltipComponent, LegendComponent } from 'echarts/components';
import { CanvasRenderer } from 'echarts/renderers';

// 注册必要的组件
echarts.use([
  TitleComponent,
  TooltipComponent,
  LegendComponent,
  PieChart,
  CanvasRenderer
]);

interface PieOption {
  tooltip?: any;
  series: any[];
}

const props = defineProps<{
  chartOption: PieOption;
}>();

const chartRef = ref<HTMLDivElement | null>(null);
let myChart: echarts.ECharts | null = null;

onMounted(() => {
  if (!chartRef.value) return;

  myChart = echarts.init(chartRef.value);
  
  if (props.chartOption) {
    myChart.setOption(props.chartOption as any);
  }
  
  // 响应式处理
  const handleResize = () => {
    myChart?.resize();
  };
  window.addEventListener('resize', handleResize);
  
  // 清理函数
  onUnmounted(() => {
    window.removeEventListener('resize', handleResize);
    myChart?.dispose();
  });
});

// 监听配置变化，重新渲染图表
watch(() => props.chartOption, (newOption) => {
  if (myChart && newOption) {
    myChart.setOption(newOption as any);
  }
}, { deep: true });
</script>

<style scoped>
.pie-chart {
  width: 100%;
  height: 100%;
  min-height: 250px;
}
</style>