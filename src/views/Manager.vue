<script setup lang="ts">
import { ref, onMounted, onUnmounted, watch } from 'vue'
// 侧边导航引入
import SideNav from '../components/SideNav.vue'
// 引入折线图组件
import LineSeriesOption from '../ECharts/LineSeriesOption.vue'
// 引入饼图组件
import Pie from '../ECharts/Pie.vue'
// 引入柱状图组件
import Bar from '../ECharts/Bar.vue'
// 引入echarts
import * as echarts from 'echarts/core'

// 实时监控时间 众所不周知，日期是0-11 so需要+1
const currentTime = ref('')
const currentDate = ref('')
const chartDates = ref<string[]>([])

const updateTime = () => {
  const now = new Date()
  const year = now.getFullYear()
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const day = String(now.getDate()).padStart(2, '0')
  const hours = String(now.getHours()).padStart(2, '0')
  const minutes = String(now.getMinutes()).padStart(2, '0')
  const seconds = String(now.getSeconds()).padStart(2, '0')
  currentTime.value = `${hours}:${minutes}:${seconds}`
  currentDate.value = `${year}/${month}/${day}`
}

// 生成基于当前日期的图表日期数组
const generateChartDates = () => {
  const dates: string[] = []
  const now = new Date()
  
  // 生成7个日期，间隔5天
  for (let i = 6; i >= 0; i--) {
    const date = new Date(now)
    date.setDate(now.getDate() - i * 5)
    const month = date.getMonth() + 1
    const day = date.getDate()
    dates.push(`${month}/${day}`)
  }
  
  chartDates.value = dates
}

let timer: number | null = null
onMounted(() => {
  updateTime()
  generateChartDates()
  timer = window.setInterval(updateTime, 1000)
})
onUnmounted(() => {
  if (timer) {
    clearInterval(timer)
  }
})
const cardData = [
  {name: '累计总里程/km', icon: '/src/assets/icon/mileage.png',num:'284.8万',value:'+12.4%'},
  {name: '累计碳减排/吨CO₂', icon: '/src/assets/icon/carbon.png',num:'189.4',value:'+18.7%'},
  {name: '在线车辆/辆', icon: '/src/assets/icon/zx.png',num:'12,847',value:'+5.2%'},
  {name: '活跃用户/人', icon: '/src/assets/icon/people.png',num:'38,921',value:'+9.3%'}
]

// 碳减排趋势图数据配置
const carbonChartOption = ref({
  tooltip: {
    trigger: 'axis',
    formatter: function(params: any) {
      const date = params[0].name;
      let result = `<div style="font-weight:bold;margin-bottom:5px;">${date}</div>`;
      params.forEach((item: any) => {
        result += `<div style="display:flex;justify-content:space-between;align-items:center;margin:2px 0;">
          <span style="color:${item.color};">${item.seriesName}</span>
          <span style="font-weight:bold;">${item.value} 吨</span>
        </div>`;
      });
      return result;
    }
  },
  grid: {
    left: '3%',
    right: '4%',
    bottom: '3%',
    top: '10%',
    containLabel: true
  },
  xAxis: {
    type: 'category',
    boundaryGap: false,
    data: [],
    axisLine: {
      lineStyle: {
        color: '#E0E0E0'
      }
    },
    axisLabel: {
      color: '#999999'
    }
  },
  yAxis: {
    type: 'value',
    axisLine: {
      show: false
    },
    axisTick: {
      show: false
    },
    splitLine: {
      lineStyle: {
        color: '#F0F0F0'
      }
    },
    axisLabel: {
      color: '#999999'
    }
  },
  series: [
    {
      name: '共享单车',
      type: 'line',
      smooth: true,
      symbol: 'none',
      lineStyle: {
        color: '#4CAF50',
        width: 3
      },
      areaStyle: {
        color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
          { offset: 0, color: 'rgba(76, 175, 80, 0.3)' },
          { offset: 1, color: 'rgba(76, 175, 80, 0.05)' }
        ])
      },
      data: [2.5, 3.2, 4.1, 3.8, 5.2, 4.9, 6.8]
    },
    {
      name: '共享电车',
      type: 'line',
      smooth: true,
      symbol: 'none',
      lineStyle: {
        color: '#81C784',
        width: 3
      },
      areaStyle: {
        color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
          { offset: 0, color: 'rgba(129, 199, 132, 0.3)' },
          { offset: 1, color: 'rgba(129, 199, 132, 0.05)' }
        ])
      },
      data: [2.2, 2.8, 3.5, 3.2, 4.5, 4.2, 5.9]
    }
  ]
})

// 监听chartDates变化，更新图表配置
// 注意TS中强调类型，需要定义类型，最开始用了JS语法（未定义类型）导致报错，已修复
watch(() => chartDates.value, (newDates) => {
  ;(carbonChartOption.value.xAxis as { type: string; boundaryGap: boolean; data: string[]; axisLine: object; axisLabel: object }).data = newDates
}, { deep: true })

// 车辆类型分布饼图配置
const totalVehicles = 12847
const pieChartOption = ref({
  tooltip: {
    trigger: 'item',
    formatter: function(params: any) {
      const count = Math.round(params.value / 100 * totalVehicles)
      return `${params.name}<br/>${count} 辆`
    }
  },
  series: [
    {
      type: 'pie',
      radius: ['40%', '60%'],
      data: [
        { value: 53.2, name: '共享单车' },
        { value: 35.2, name: '共享电车' },
        { value: 11.6, name: '电动助力车' }
      ],
      label: {
        show: false
      },
      labelLine: {
        show: false
      },
      itemStyle: {
        color: function(params: any) {
          const colors = ['#4CAF50', '#81C784', '#A5D6A7']
          return colors[params.dataIndex]
        }
      }
    }
  ]
})

// 24小时使用热度分布柱状图配置
const hourChartOption = ref({
  tooltip: {
    trigger: 'axis',
    axisPointer: {
      type: 'shadow'
    }
  },
  grid: {
    left: '3%',
    right: '4%',
    bottom: '3%',
    top: '10%',
    containLabel: true
  },
  xAxis: {
    type: 'category',
    data: ['0时', '2时', '4时', '6时', '8时', '10时', '12时', '14时', '16时', '18时', '20时', '22时'],
    axisLine: {
      lineStyle: {
        color: '#E0E0E0'
      }
    },
    axisLabel: {
      color: '#999999'
    }
  },
  yAxis: {
    type: 'value',
    axisLine: {
      show: false
    },
    axisTick: {
      show: false
    },
    splitLine: {
      lineStyle: {
        color: '#F0F0F0'
      }
    },
    axisLabel: {
      color: '#999999'
    }
  },
  series: [
    {
      name: '共享单车',
      type: 'bar',
      data: [120, 80, 60, 750, 2000, 1600, 1400, 1200, 1900, 2600, 1800, 1100],
      itemStyle: {
        color: '#4CAF50'
      }
    },
    {
      name: '共享电车',
      type: 'bar',
      data: [100, 60, 40, 500, 1500, 1200, 1100, 900, 1600, 2200, 1500, 900],
      itemStyle: {
        color: '#81C784'
      }
    }
  ]
})
</script>
<template>
  <div class="container">
    <SideNav/>
    <div class="main-content">
      <!-- 头部信息渲染 -->
      <div class="header">
        <div class="header-left">
          <!-- <h2>实时监控概览</h2> -->
          <h2 class="nav-title" style="color: black; font-size: 20px; margin-bottom: 10px;">实时监控概览</h2>
          <p>数据更新于：<span>{{ currentTime }}</span></p>
        </div>
        <div class="header-right">
           <div style="background: #EBF7F3; padding: 4px 8px; border-radius: 10px;">
            <span class="status">
             <!-- 实时监控状态,激活指示器 --> 
            <span class="status-dot"></span>
            实时监控中
          </span>
           </div> 
           <div style="background: #EBF7F3; padding: 4px 8px; border-radius: 10px;">
            <span class="region">低碳区域</span>&nbsp;&nbsp;·
            <span class="date">{{ currentDate }}</span>
           </div>
        </div>
      </div>
      <!-- 卡片数据渲染 -->
      <div class="cards-container">
        <div v-for="(item, index) in cardData" :key="index" class="card">
          <div class="card-header">
            <img :src="item.icon" alt="" class="card-icon">
            <span class="card-value">{{ item.value }}</span>
          </div>
          <div class="card-content">
            <h3 class="card-number">{{ item.num }}</h3>
            <p class="card-name">{{ item.name }}</p>
          </div>
        </div>
      </div>
      <!-- 图表区域 -->
      <div class="charts-container">
        <!-- 碳减排趋势分析 -->
        <div class="chart-card carbon-chart">
          <div class="chart-header">
            <div class="chart-title">
              <h3>碳减排趋势分析</h3>
              <p>近30天 · 按车辆类型分类</p>
            </div>
            <span class="chart-total">本月累计 189.4 吨</span>
          </div>
          <div class="chart-content">
            <LineSeriesOption :chart-option="carbonChartOption"/>
          </div>
        </div>
        
        <!-- 车辆类型分布 -->
        <div class="chart-card vehicle-chart">
          <div class="chart-header">
            <div class="chart-title">
              <h3>车辆类型分布</h3>
              <p>在线车辆占比统计</p>
            </div>
          </div>
          <div class="chart-content vehicle-distribution">
            <div class="vehicle-chart-container">
              <!-- 饼图 -->
              <div class="pie-container">
                <Pie :chart-option="pieChartOption"/>
              </div>
              <!-- 图例和数据 -->
              <div class="vehicle-stats">
                <div class="stat-item">
                  <span class="stat-color bike"></span>
                  <span class="stat-name">共享单车</span>
                  <div class="stat-bar">
                    <div class="stat-progress" style="width: 53.2%"></div>
                  </div>
                  <span class="stat-value">53.2%</span>
                </div>
                <div class="stat-item">
                  <span class="stat-color ebike"></span>
                  <span class="stat-name">共享电车</span>
                  <div class="stat-bar">
                    <div class="stat-progress" style="width: 35.2%"></div>
                  </div>
                  <span class="stat-value">35.2%</span>
                </div>
                <div class="stat-item">
                  <span class="stat-color scooter"></span>
                  <span class="stat-name">电动助力车</span>
                  <div class="stat-bar">
                    <div class="stat-progress" style="width: 11.6%"></div>
                  </div>
                  <span class="stat-value">11.6%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
<!-- 24小时骑行对比区域 -->
 <!-- 样式复用即可 -->
  <div class="charts-container">
    <div class="chart-card hour-chart">
      <div class="chart-header">
        <div class="chart-title">
          <h3>24小时使用热度分布</h3>
          <p>共享单车 vs 共享电车骑行频次</p>
        </div>
      </div>
      <div class="chart-content">
        <Bar :chart-option="hourChartOption"/>
      </div>
    </div>
  </div>
    </div>
  </div>
</template>
<style scoped>
/* 实时监控文字修饰 */
.status {
  display: flex;
  align-items: center;
  gap: 8px;
  color: #4CAF50;
  font-weight: 500;
  font-size: 14px;
}
/* 激活指示器 */
.status-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background-color: #4CAF50;
}

.region {
  color: #666666;
  font-size: 14px;
}

.date {
  color: #999999;
  font-size: 14px;
}

</style>
