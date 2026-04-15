<script setup lang="ts">
import SideNav from '../components/SideNav.vue'
import Bar from '../ECharts/Bar.vue'
import { ref } from 'vue'
const carbonEmissionData = [
  {name: '累计碳减排总量', icon: '/src/assets/icon/carbon.png',num:'189.4 吨CO₂',value:'+18.7%'},
  {name: '本月碳减排量', icon: '/src/assets/icon/carbon.png',num:'24.8 吨CO₂',value:'+12.4%'},
  {name: '相当于种树数', icon: '/src/assets/icon/people.png',num:'3,420 棵',value:'+15.2%'},
  {name: '减少燃油消耗', icon: '/src/assets/icon/mileage.png',num:'684 升',value:'+18.7%'}
]

// 生成统计周期
const getStatisticsPeriod = () => {
  const now = new Date()
  const currentYear = now.getFullYear()
  const currentMonth = String(now.getMonth() + 1).padStart(2, '0')
  const previousYear = currentYear - 1
  return `${previousYear}.${currentMonth} — ${currentYear}.${currentMonth}`
}

const carbonChartOption = ref({
  tooltip: {
    trigger: 'axis',
    axisPointer: { type: 'shadow' }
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
    data: ['10月', '11月', '12月', '1月', '2月', '3月'],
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
    max: 60,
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
      color: '#999999',
      formatter: '{value}t'
    }
  },
  series: [
    {
      name: '共享单车',
      type: 'bar',
      stack: 'total',
      data: [18, 22, 20, 24, 26, 18],
      itemStyle: {
        color: '#4CAF50'
      }
    },
    {
      name: '共享电车',
      type: 'bar',
      stack: 'total',
      data: [12, 13, 12, 18, 16, 9],
      itemStyle: {
        color: '#81C784'
      }
    }
  ]
})

// 月度减排目标达成数据
const monthlyTargetData = [
  { month: '10月', actual: 168, target: 200, percentage: 84, color: '#FFC107' },
  { month: '11月', actual: 195, target: 210, percentage: 92.9, color: '#4CAF50' },
  { month: '12月', actual: 179, target: 215, percentage: 83.3, color: '#4CAF50' },
  { month: '1月', actual: 220, target: 225, percentage: 97.8, color: '#FFC107' },
  { month: '2月', actual: 238, target: 230, percentage: 103.5, color: '#4CAF50' },
  { month: '3月', actual: 189, target: 240, percentage: 78.4, color: '#FFC107' }
]

// 年度目标数据
const annualTarget = {
  actual: 189.4,
  target: 240,
  percentage: 78.4
}

// 出行方式碳排放对比数据
const transportationEmissionData = [
  { name: '共享单车', icon: '🚲', emission: 0, emissionText: '零排放', reduction: 21.2, color: '#4CAF50' },
  { name: '共享电车', icon: '🛵', emission: 1.8, emissionText: '1.8 g/km', reduction: 18.6, color: '#81C784' },
  { name: '新能源公交', icon: '🚌', emission: 4.2, emissionText: '4.2 g/km', reduction: 15.4, color: '#03A9F4' },
  { name: '地铁', icon: '🚇', emission: 5.1, emissionText: '5.1 g/km', reduction: 14.5, color: '#9C27B0' },
  { name: '新能源汽车', icon: '🚗', emission: 18.5, emissionText: '18.5 g/km', reduction: 11.1, color: '#FF9800' },
  { name: '燃油汽车', icon: '🚙', emission: 196.3, emissionText: '196.3 g/km', reduction: 0, color: '#F44336' }
]

// 各区域减排排名数据
const regionEmissionData = [
  { rank: 1, name: '哈尔滨1', emission: 42.8, rides: 28420 },
  { rank: 2, name: '哈尔滨2', emission: 31.2, rides: 20810 },
  { rank: 3, name: '哈尔滨3', emission: 28.6, rides: 19070 },
  { rank: 4, name: '哈尔滨4', emission: 26.9, rides: 17940 },
  { rank: 5, name: '哈尔滨5', emission: 22.4, rides: 14930 },
  { rank: 6, name: '哈尔滨6', emission: 18.7, rides: 12470 },
  { rank: 7, name: '哈尔滨7', emission: 15.2, rides: 10130 },
  { rank: 8, name: '哈尔滨8', emission: 11.8, rides: 7870 }
]

// 周内碳减排热力分布数据
const weeklyHeatmapData = {
  hours: ['6时', '8时', '10时', '12时', '14时', '16时', '18时', '20时', '22时'],
  days: ['周一', '周二', '周三', '周四', '周五', '周六', '周日'],
  data: [
    [12, 48, 22, 31, 18, 25, 54, 38, 15], // 周一
    [14, 52, 24, 33, 19, 27, 58, 40, 17], // 周二
    [11, 46, 20, 28, 17, 23, 51, 35, 13], // 周三
    [15, 55, 26, 35, 21, 29, 61, 42, 18], // 周四
    [18, 62, 30, 41, 24, 33, 72, 51, 24], // 周五
    [8, 28, 38, 45, 42, 48, 44, 58, 32],  // 周六
    [6, 22, 35, 42, 40, 46, 40, 54, 28]   // 周日
  ],
  // 颜色映射，根据减排量范围
  colorRanges: [
    { max: 14, color: '#E8F5E8' },
    { max: 28, color: '#C8E6C9' },
    { max: 43, color: '#A5D6A7' },
    { max: 58, color: '#81C784' },
    { max: 100, color: '#4CAF50' }
  ]
}

// 获取热力图颜色
const getHeatmapColor = (value: number) => {
  for (const range of weeklyHeatmapData.colorRanges) {
    if (value <= range.max) {
      return range.color
    }
  }
  return '#4CAF50' // 默认颜色
}

const statisticsPeriod = getStatisticsPeriod()
</script>
<template>
  <div class="container">
    <SideNav/>
    <div class="main-content">
      <!-- 头部信息渲染 -->
      <div class="header">
        <div class="header-left">
          <h2 class="nav-title" style="color: black; font-size: 20px; margin-bottom: 10px;">碳排放分析</h2>
          <div style="display: flex; gap: 20px;">
            <span style="font-size: 14px; color: #999999;">低碳出行碳减排效益追踪·多维度对比分析</span>
          </div>
        </div>
        <div class="header-right">
          <div style="display: flex; gap: 15px; align-items: center;">
            <div style="padding: 6px 12px; background-color: #E8F5E8; color: #4CAF50; border-radius: 4px; font-size: 14px; display: flex; align-items: center; gap: 5px;">
              <span>年度目标完成 78.4%</span>
            </div>
            <div style="padding: 6px 12px; background-color: #F5F5F5; color: #666666; border-radius: 4px; font-size: 14px;">
              <span>统计周期: {{ statisticsPeriod}}</span>
            </div>
          </div>
        </div>
      </div>
      <!-- 卡片数据渲染 -->
      <div class="cards-container">
        <div v-for="(item, index) in carbonEmissionData" :key="index" class="card">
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
            <div class="charts-container">
                <!-- 碳减排趋势分析 -->
                <div class="chart-card carbon-chart">
                    <div class="chart-header">
                        <div class="chart-title">
                            <h3>碳减排量趋势</h3>
                            <p>共享单车 vs 共享电车贡献分布</p>
                        </div>
                        <!-- <span class="chart-total">本月累计 189.4 吨</span> -->
                        
                    </div>  
                    <div class="chart-content">
                        <Bar :chartOption="carbonChartOption"/>
                    </div>
                </div>
          <div class="chart-card vehicle-chart">
            <div class="chart-header">
              <div class="chart-title">
                <h3>月度减排目标达成</h3>
                <p>目标 vs 实际对比</p>
              </div>
            </div>
            <div class="chart-content">
              <div class="monthly-targets">
                <div v-for="(item, index) in monthlyTargetData" :key="index" class="monthly-target-item">
                  <div class="monthly-target-header">
                    <span class="month">{{ item.month }}</span>
                    <span class="target-value">{{ item.actual }}/{{ item.target }} {{ item.percentage }}%</span>
                  </div>
                  <div class="progress-bar-container">
                    <div class="progress-bar" :style="{ width: item.percentage + '%', backgroundColor: item.color }"></div>
                  </div>
                </div>
              </div>
              <div class="annual-target">
                <div class="annual-target-header">
                  <span>本年度目标</span>
                </div>
                <div class="annual-target-value">
                  <span class="actual-value">{{ annualTarget.actual }}</span>
                  <span class="target-label">/ {{ annualTarget.target }} 吨CO₂</span>
                </div>
                <div class="progress-bar-container">
                  <div class="progress-bar" :style="{ width: annualTarget.percentage + '%', backgroundColor: '#4CAF50' }"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="charts-container">
        <!-- 出行方式碳排放对比 -->
        <div class="chart-card carbon-chart">
         <div class="chart-header">
           <div class="chart-title">
             <h3>出行方式碳排放对比</h3>
              <p>每公里CO₂排放量(gCO₂/km) · 减排量(kg/人/天)</p>
              </div>  
              </div>
              <div class="chart-content">
                <div class="transportation-list">
                  <div v-for="(item, index) in transportationEmissionData" :key="index" class="transportation-item">
                    <div class="transportation-header">
                      <div class="transportation-info">
                        <span class="transportation-icon">{{ item.icon }}</span>
                        <span class="transportation-name">{{ item.name }}</span>
                      </div>
                      <div class="transportation-emission" :style="{ color: item.color }">{{ item.emissionText }}</div>
                      <div class="transportation-reduction" v-if="item.reduction > 0">减排 {{ item.reduction }} kg</div>
                    </div>
                    <div class="emission-bar-container">
                      <div class="emission-bar" :style="{ width: (item.emission / 2) + '%', backgroundColor: item.color }"></div>
                    </div>
                  </div>
                </div>
              </div>
        </div>
          <div class="chart-card vehicle-chart">
            <div class="chart-header">
              <div class="chart-title">
                <h3>各区域减排排名</h3>
                <p>累计减排量 (吨CO₂)</p>
              </div>
            </div>
            <div class="chart-content">
              <div class="region-list">
                <div v-for="(item, index) in regionEmissionData" :key="index" class="region-item">
                  <div class="region-header">
                    <div class="region-info">
                      <span class="region-rank">{{ item.rank }}</span>
                      <span class="region-name">{{ item.name }}</span>
                    </div>
                    <span class="region-emission">{{ item.emission }}t</span>
                  </div>
                  <div class="region-rides">
                    骑行 {{ item.rides.toLocaleString() }} 次
                  </div>
                  <div class="region-bar-container">
                    <div class="region-bar" :style="{ width: (item.emission / 42.8) * 100 + '%' }"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
      </div>
      <!-- 周内碳减排热力分布 -->
      <div class="charts-container full-width">
        <div class="chart-card carbon-chart">
          <div class="chart-header">
            <div class="chart-title">
              <h3>周内碳减排热力分布</h3>
              <p>每个时段的减排量热力可视化 (单位: 吨CO₂)</p>
            </div>
            <div style="padding: 4px 10px; background-color: #E8F5E8; color: #4CAF50; border-radius: 4px; font-size: 12px; display: flex; align-items: center; gap: 5px;">
              <span>高峰时段：周五18时</span>
            </div>
          </div>
          <div class="chart-content">
            <div class="heatmap-container">
              <div class="heatmap-content">
                <div class="heatmap-header">
                  <div class="heatmap-empty-cell"></div>
                  <div v-for="(hour, index) in weeklyHeatmapData.hours" :key="index" class="heatmap-hour-cell">{{ hour }}</div>
                </div>
                <div v-for="(dayData, dayIndex) in weeklyHeatmapData.data" :key="dayIndex" class="heatmap-row">
                  <div class="heatmap-day-cell">{{ weeklyHeatmapData.days[dayIndex] }}</div>
                  <div v-for="(value, hourIndex) in dayData" :key="hourIndex" class="heatmap-cell" :style="{ backgroundColor: getHeatmapColor(value) }">
                    {{ value }}
                  </div>
                </div>
              </div>
              <div class="heatmap-legend">
                <div class="legend-label">减排量 (吨CO₂):</div>
                <div class="legend-colors">
                  <div v-for="(range, index) in weeklyHeatmapData.colorRanges" :key="index" class="legend-item">
                    <div class="legend-color" :style="{ backgroundColor: range.color }"></div>
                    <div class="legend-text">
                      {{ index === 0 ? '低' : weeklyHeatmapData.colorRanges[index-1].max + 1 }} - {{ range.max === 100 ? '极高' : range.max }}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
</div>
</template>
<style scoped>
.charts-container {
  display: grid;
  grid-template-columns: 3.1fr 1fr;
  gap: 20px;
  margin-top: 20px;
}

.chart-card {
  background-color: #FFFFFF;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
  padding: 20px;
}

.chart-header {
  margin-bottom: 20px;
}

.chart-title h3 {
  font-size: 16px;
  font-weight: 600;
  color: #333333;
  margin: 0 0 5px 0;
}

.chart-title p {
  font-size: 14px;
  color: #999999;
  margin: 0;
}

.chart-content {
  height: 300px;
  overflow-y: auto;
}

.monthly-targets {
  margin-bottom: 20px;
}

.monthly-target-item {
  margin-bottom: 15px;
}

.monthly-target-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 5px;
}

.month {
  font-size: 14px;
  color: #333333;
  font-weight: 500;
}

.target-value {
  font-size: 12px;
  color: #666666;
}

.progress-bar-container {
  width: 100%;
  height: 8px;
  background-color: #F0F0F0;
  border-radius: 4px;
  overflow: hidden;
}

.progress-bar {
  height: 100%;
  border-radius: 4px;
  transition: width 0.3s ease;
}

.annual-target {
  margin-top: 30px;
  padding-top: 20px;
  border-top: 1px solid #F0F0F0;
}

.annual-target-header {
  font-size: 14px;
  color: #333333;
  font-weight: 500;
  margin-bottom: 10px;
}

.annual-target-value {
  margin-bottom: 10px;
}

.actual-value {
  font-size: 18px;
  font-weight: 600;
  color: #4CAF50;
}

.target-label {
  font-size: 14px;
  color: #666666;
}

.transportation-list {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.transportation-item {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.transportation-header {
  display: flex;
  align-items: center;
  gap: 15px;
}

.transportation-info {
  display: flex;
  align-items: center;
  gap: 10px;
  flex: 1;
}

.transportation-icon {
  font-size: 16px;
}

.transportation-name {
  font-size: 14px;
  color: #333333;
  font-weight: 500;
}

.transportation-emission {
  font-size: 14px;
  font-weight: 500;
  flex: 1;
  text-align: right;
}

.transportation-reduction {
  font-size: 12px;
  color: #4CAF50;
  flex: 1;
  text-align: right;
}

.emission-bar-container {
  width: 100%;
  height: 6px;
  background-color: #F0F0F0;
  border-radius: 3px;
  overflow: hidden;
}

.emission-bar {
  height: 100%;
  border-radius: 3px;
  transition: width 0.3s ease;
}

.region-list {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.region-item {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.region-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.region-info {
  display: flex;
  align-items: center;
  gap: 10px;
}

.region-rank {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 20px;
  height: 20px;
  background-color: #4CAF50;
  color: white;
  border-radius: 50%;
  font-size: 12px;
  font-weight: 600;
}

.region-name {
  font-size: 14px;
  color: #333333;
  font-weight: 500;
}

.region-emission {
  font-size: 14px;
  font-weight: 600;
  color: #4CAF50;
}

.region-rides {
  font-size: 12px;
  color: #666666;
  margin-left: 30px;
}

.region-bar-container {
  width: 100%;
  height: 6px;
  background-color: #F0F0F0;
  border-radius: 3px;
  overflow: hidden;
}

.region-bar {
  height: 100%;
  background-color: #4CAF50;
  border-radius: 3px;
  transition: width 0.3s ease;
}

.heatmap-container {
  width: 100%;
  overflow-x: auto;
  display: flex;
  flex-direction: column;
}

.heatmap-content {
  flex: 1;
  min-width: 0;
}

.heatmap-header {
  display: flex;
  margin-bottom: 5px;
  width: 100%;
}

.heatmap-row {
  display: flex;
  margin-bottom: 5px;
  width: 100%;
}

.heatmap-cell {
  flex: 1;
  min-width: 60px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  color: #333333;
  border-radius: 2px;
  margin-right: 5px;
}

.heatmap-hour-cell {
  flex: 1;
  min-width: 60px;
  text-align: center;
  font-size: 12px;
  color: #666666;
  padding: 5px 0;
}

.heatmap-empty-cell {
  flex: 0 0 60px;
  min-width: 60px;
}

.heatmap-row {
  display: flex;
  margin-bottom: 5px;
  width: 100%;
}

.heatmap-day-cell {
  flex: 0 0 60px;
  min-width: 60px;
  text-align: right;
  font-size: 12px;
  color: #333333;
  font-weight: 500;
  padding: 10px 10px 10px 0;
  display: flex;
  align-items: center;
  justify-content: flex-end;
}

.heatmap-cell {
  flex: 1;
  min-width: 60px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  color: #333333;
  border-radius: 2px;
  margin-right: 5px;
}

.heatmap-legend {
  margin-top: 20px;
  display: flex;
  align-items: center;
  gap: 15px;
}

.legend-label {
  font-size: 12px;
  color: #666666;
  white-space: nowrap;
}

.legend-colors {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}

.legend-item {
  display: flex;
  align-items: center;
  gap: 5px;
}

.legend-color {
  width: 20px;
  height: 12px;
  border-radius: 2px;
}

.legend-text {
  font-size: 11px;
  color: #666666;
  white-space: nowrap;
}

.charts-container.full-width {
  grid-template-columns: 1fr;
}

/* 响应式设计 */
@media (max-width: 1200px) {
  .charts-container {
    grid-template-columns: 1fr;
  }
  
  .chart-content {
    height: 400px;
  }
}
</style>