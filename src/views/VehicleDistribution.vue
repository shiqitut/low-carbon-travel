<script setup lang="ts">
import SideNav from '../components/SideNav.vue'
import Cross from '../ECharts/Cross.vue'
import Pie from '../ECharts/Pie.vue'
import Bar from '../ECharts/Bar.vue'
import { ref, computed } from 'vue'
// 实时统计数据表。后续图片需要进行更新
// const RealTimeData = ref([
//   {name: '在线总量', icon: '/src/assets/icon/mileage.png',num:'12,847辆'},
//   {name: '调度中车辆', icon: '/src/assets/icon/carbon.png',num:'778辆'},
//   {name: '在线车辆/辆', icon: '/src/assets/icon/zx.png',num:'892辆'},
//   {name: '活跃用户/人', icon: '/src/assets/icon/people.png',num:'1,284个'}
// ])
const RealTimeData =[
  {name: '在线总量', icon: '/src/assets/icon/mileage.png',num:'12,847辆'},
  {name: '调度中车辆', icon: '/src/assets/icon/carbon.png',num:'778辆'},
  {name: '在线车辆/辆', icon: '/src/assets/icon/zx.png',num:'892辆'},
  {name: '活跃用户/人', icon: '/src/assets/icon/people.png',num:'1,284个'}
]
// 车辆状态分布饼图数据
const pieChartOption = {
  tooltip: {
    trigger: 'item',
    formatter: '{b}: {c} ({d}%)'
  },
  series: [
    {
      type: 'pie',
      radius: ['40%', '60%'],
      center: ['50%', '50%'],
      data: [
        { value: 6, name: '调整中', itemStyle: { color: '#9E9E9E' } },
        { value: 49, name: '停放中', itemStyle: { color: '#81C784' } },
        { value: 7, name: '维护中', itemStyle: { color: '#FF9800' } },
        { value: 38, name: '使用中', itemStyle: { color: '#4CAF50' } }
      ],
      emphasis: {
        itemStyle: {
          shadowBlur: 10,
          shadowOffsetX: 0,
          shadowColor: 'rgba(0, 0, 0, 0.5)'
        }
      }
    }
  ]
}

// 本周每日活跃车辆趋势数据
const weeklyActiveChartOption = {
  tooltip: {
    trigger: 'axis',
    axisPointer: { type: 'shadow' }
  },
  grid: { left: '1%', right: '1%', bottom: '1%', top: '8%', containLabel: true },
  xAxis: {
    type: 'category',
    data: ['周一', '周二', '周三', '周四', '周五', '周六', '周日'],
    axisLine: { lineStyle: { color: '#E0E0E0' } },
    axisLabel: { color: '#999999' }
  },
  yAxis: {
    type: 'value',
    min: 0,
    max: 10000,
    interval: 2500,
    axisLine: { show: false },
    axisTick: { show: false },
    splitLine: { lineStyle: { color: '#F0F0F0' } },
    axisLabel: { color: '#999999' }
  },
  series: [
    { 
      name: '共享单车', 
      type: 'bar', 
      barWidth: '35%',
      data: [5000, 5500, 6000, 5800, 7500, 8500, 7000],
      itemStyle: { color: '#4CAF50' }
    },
    { 
      name: '共享电车', 
      type: 'bar', 
      barWidth: '35%',
      data: [3000, 3200, 3500, 3300, 4500, 5000, 4200],
      itemStyle: { color: '#81C784' }
    }
  ]
}

// 各区域车辆对比数据
const areaVehicleData = [
  { id: 1, name: '朝阳区', total: 2100, bike: 1250, scooter: 850 },
  { id: 2, name: '海淀区', total: 1950, bike: 1150, scooter: 800 },
  { id: 3, name: '通州区', total: 1650, bike: 980, scooter: 670 },
  { id: 4, name: '东城区', total: 1580, bike: 950, scooter: 630 },
  { id: 5, name: '西城区', total: 1420, bike: 850, scooter: 570 }
]
const activeTab = ref('all')

const bikeData = [
  [7, 2200, 5],
  [8, 2800, 5],
  [9, 1900, 4],
  [12, 1900, 4],
  [17, 2300, 5],
  [18, 2900, 5],
  [19, 2000, 4],
  [0, 200, 1],
  [2, 150, 1],
  [4, 100, 1],
  [6, 900, 2],
  [10, 1300, 3],
  [11, 1500, 3],
  [13, 1100, 3],
  [14, 1300, 3],
  [15, 1200, 3],
  [16, 1600, 3],
  [20, 1700, 3],
  [21, 1500, 3],
  [22, 700, 2],
  [23, 300, 2]
]

const scooterData = [
  [7, 2400, 5],
  [8, 2600, 5],
  [9, 2100, 4],
  [12, 1700, 4],
  [17, 2500, 5],
  [18, 2800, 5],
  [19, 2200, 4],
  [0, 300, 1],
  [2, 130, 1],
  [4, 140, 1],
  [6, 700, 2],
  [10, 1400, 3],
  [11, 1300, 3],
  [13, 1200, 3],
  [14, 1100, 3],
  [15, 1300, 3],
  [16, 1400, 3],
  [20, 1800, 3],
  [21, 1300, 3],
  [22, 800, 2],
  [23, 200, 2]
]

const handleTabClick = (tab: string) => {
  activeTab.value = tab
}
// updateChartData()设置响应式数据不知道为啥不能同步更新
// 将 scatterChartOption 从 ref 改为 computed 属性，让他自动去追踪 activeTab 变化，更新图表
// 给 setOption 添加第二个参数 true ，强制完全替换配置而不是合并，添加 immediate: true 确保 watch 立即执行
const currentSeries = computed(() => {
  if (activeTab.value === 'all') {
    return [
      {
        name: '共享单车',
        type: 'scatter',
        symbolSize: (val: any) => val[2] * 5,
        itemStyle: { color: '#4CAF50' },
        data: bikeData
      },
      {
        name: '共享电车',
        type: 'scatter',
        symbolSize: (val: any) => val[2] * 5,
        itemStyle: { color: '#2196F3' },
        data: scooterData
      }
    ]
  } else if (activeTab.value === 'bike') {
    return [
      {
        name: '共享单车',
        type: 'scatter',
        symbolSize: (val: any) => val[2] * 5,
        itemStyle: { color: '#4CAF50' },
        data: bikeData
      }
    ]
  } else {
    return [
      {
        name: '共享电车',
        type: 'scatter',
        symbolSize: (val: any) => val[2] * 5,
        itemStyle: { color: '#2196F3' },
        data: scooterData
      }
    ]
  }
})

const currentLegendData = computed(() => {
  if (activeTab.value === 'all') return ['共享单车', '共享电车']
  if (activeTab.value === 'bike') return ['共享单车']
  return ['共享电车']
})

const scatterChartOption = computed(() => ({
  title: { text: '实时车辆分布热力图', left: 'center' },
  tooltip: {
    trigger: 'item',
    formatter: (params: any) => 
      `${params.seriesName}<br/>时间: ${params.value[0]}:00<br/>车流量: ${params.value[1]}<br/>密度: ${params.value[2]}`
  },
  legend: { data: currentLegendData.value, right: 10, top: 30 },
  grid: { left: '10%', right: '10%', bottom: '15%', top: '20%', containLabel: true },
  xAxis: {
    type: 'value',
    name: '时间（点）',
    min: 0,
    max: 24,
    axisLabel: { color: '#999999', formatter: '{value}:00' },
    splitLine: { lineStyle: { color: '#F0F0F0' } }
  },
  yAxis: {
    type: 'value',
    name: '车流量/密度',
    min: 0,
    max: 3000,
    axisLabel: { color: '#999999', formatter: '{value}' },
    splitLine: { lineStyle: { color: '#F0F0F0' } }
  },
  series: currentSeries.value
}))
</script>
<template>
    <div class="container">
    <SideNav/>
        <div class="main-content">
            <div class="header">
                <div class="header-left">
                    <h2 class="nav-title" style="color: black; font-size: 20px; margin-bottom: 10px;">车辆分布监控</h2>
                    <p>低碳区域 · 实时车辆位置与密度热力图</p>
                </div>
                <div class="header-right">
                    <div class="tab-buttons">
                        <button class="tab-button" :class="{ active: activeTab === 'all' }" @click="handleTabClick('all')">全部</button>
                        <button class="tab-button" :class="{ active: activeTab === 'bike' }" @click="handleTabClick('bike')">共享单车</button>
                        <button class="tab-button" :class="{ active: activeTab === 'scooter' }" @click="handleTabClick('scooter')">共享电车</button>
                    </div>
                </div>
            </div>
            <!-- 热力图和右侧容器 -->
            <!-- <div class="charts-container" style="grid-template-columns: 2fr 1fr; gap: 20px;"> -->
            <div class="charts-container" id="grid">
                <!-- 左侧：散点图 -->
                <div class="chart-card carbon-chart">
                    <div class="chart-header">
                        <div class="chart-title">
                            <h3>实时车辆分布热力图</h3>
                            <p>圆圈大小代表车辆密度</p>
                        </div>
                    </div>
                    <div class="chart-content">
                        <Cross :chartOption="scatterChartOption"/>
                    </div>
                </div>
                <!-- 右侧：饼图和实时统计 -->
                <div style="display: flex; flex-direction: column; gap: 20px;">
                    <!-- 饼图 -->
                    <div class="chart-card vehicle-chart">
                        <div class="chart-header">
                            <div class="chart-title">
                                <h3>车辆状态分布</h3>
                            </div>
                        </div>
                        <div class="pie-container">
                            <Pie :chartOption="pieChartOption"/>
                        </div>
                    </div>
                    <!-- 实时统计卡片 -->
                    <div class="chart-card">
                        <div class="chart-header">
                            <div class="chart-title">
                                <h3>实时统计</h3>
                            </div>
                        </div>
                        <!-- 实时统计内容 -->
                        <div class="vehicle-stats">
                            <div v-for="(item, index) in RealTimeData" :key="index" class="stat-item">
                                <div class="stat-item-left">
                                    <img :src="item.icon" class="card-icon" alt=""/>
                                    <span class="stat-name">{{ item.name }}</span>
                                </div>
                                <span class="stat-value">{{ item.num }}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <!--数据对比区域-->
            <!-- <div class="charts-container" style="grid-template-columns: 2fr 1fr; gap: 20px; margin-top: 20px;"> -->
            <div class="charts-container" id="grid">
                <!-- 本周每日活跃车辆趋势 -->
                <div class="chart-card">
                    <div class="chart-header">
                        <div class="chart-title">
                            <h3>本周每日活跃车辆趋势</h3>
                            <p>单车 vs 电车日均活跃量对比</p>
                        </div>
                    </div>
                    <div class="chart-content">
                        <Bar :chartOption="weeklyActiveChartOption"/>
                    </div>
                </div>
                <!-- 各区域车辆数量排名 -->
                <div class="chart-card">
                    <div class="chart-header">
                        <div class="chart-title">
                            <h3>各区域车辆对比</h3>
                        </div>
                    </div>
                    <div class="area-stats">
                        <div v-for="(item, index) in areaVehicleData" :key="item.id" class="area-item">
                            <div class="area-item-left">
                                <div class="area-rank">{{ index + 1 }}</div>
                                <span class="area-name">{{ item.name }}</span>
                            </div>
                            <div class="area-item-right">
                                <div class="area-total">{{ item.total }}辆</div>
                                <div class="area-detail">
                                    <span class="area-bike">单{{ item.bike }}</span>
                                    <span class="area-separator">|</span>
                                    <span class="area-scooter">电{{ item.scooter }}</span>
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
.tab-buttons {
    display: flex;
    gap: 10px;
}

.tab-button {
    padding: 8px 16px;
    border: 1px solid #E0E0E0;
    border-radius: 4px;
    background-color: #FFFFFF;
    color: #666666;
    cursor: pointer;
    font-size: 14px;
    transition: all 0.3s ease;
}

.tab-button:hover {
    border-color: #4CAF50;
    color: #4CAF50;
}

.tab-button.active {
    background-color: #4CAF50;
    border-color: #4CAF50;
    color: #FFFFFF;
}

/* 实时统计样式 */
.vehicle-stats {
    display: flex;
    flex-direction: column;
    gap: 12px;
    padding: 0 10px;
}

.stat-item {
    display: flex;
    align-items: center;
    justify-content: space-between;
    white-space: nowrap;
}

.stat-item-left {
    display: flex;
    align-items: center;
    gap: 10px;
    flex: 1;
}

.stat-item-left .card-icon {
    width: 16px;
    height: 16px;
    flex-shrink: 0;
}

.stat-item-left .stat-name {
    flex: 1;
}

.stat-value {
    font-weight: 800;
    color: #333;
    flex-shrink: 0;
    min-width: 80px;
    text-align: right;
}

/* 区域车辆对比样式 */
.area-stats {
    display: flex;
    flex-direction: column;
    gap: 12px;
    padding: 10px;
}

.area-item {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 8px 0;
    border-bottom: 1px solid #F0F0F0;
}

.area-item-left {
    display: flex;
    align-items: center;
    gap: 15px;
    flex: 1;
}

.area-rank {
    width: 24px;
    height: 24px;
    border-radius: 50%;
    background-color: #4CAF50;
    color: white;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 12px;
    font-weight: bold;
}

.area-name {
    flex: 1;
    font-weight: 500;
    color: #333;
}

.area-item-right {
    flex: 0 0 120px;
    text-align: right;
}

.area-total {
    font-size: 14px;
    font-weight: 600;
    color: #333;
}

.area-detail {
    font-size: 12px;
    color: #666;
}

.area-bike {
    color: #4CAF50;
}

.area-separator {
    margin: 0 5px;
}

.area-scooter {
    color: #81C784;
}
</style>
