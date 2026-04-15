<script setup lang="ts">
import { ref } from 'vue'
import SideNav from '../components/SideNav.vue'
import LineSeriesOption from '../ECharts/LineSeriesOption.vue'
import Bar from '../ECharts/Bar.vue'

// 选项卡数据
const tabs = [
  { id: 'overview', name: '数据概览' },
  { id: 'analysis', name: '行为分析' },
  { id: 'heatmap', name: '路线热力' },
  // { id: 'ranking', name: '积分排行' }
]

// 当前选中的选项卡
const activeTab = ref('overview')

// 切换选项卡
const switchTab = (tabId: string) => {
  activeTab.value = tabId
}

const userBehaviorData=[
  {
    icon: '/src/assets/icon/carbon.png',
    value: '8.94万',
    num: '8.94万',
    name: '平台注册用户',
    subtitle: '+4,218 本月新增',
    subtitleColor: '#4CAF50'
  },
  {
    icon: '/src/assets/icon/carbon.png',
    value: '3.89万',
    num: '3.89万',
    name: '月活跃用户数',
    subtitle: '活跃度 43.5%',
    subtitleColor: '#4CAF50'
  },
  {
    icon: '/src/assets/icon/carbon.png',
    value: '22.5',
    num: '22.5',
    name: '平均骑行时长',
    subtitle: '分钟/次',
    subtitleColor: '#666666'
  },
  {
    icon: '/src/assets/icon/carbon.png',
    value: '328.5万',
    num: '328.5万',
    name: '已发放总积分',
    subtitle: '累计激励奖励',
    subtitleColor: '#FF9800'
  },
  {
    icon: '/src/assets/icon/carbon.png',
    value: '78.3',
    num: '78.3',
    name: '用户留存率',
    subtitle: '30日留存',
    subtitleColor: '#666666'
  }
]

// 高频骑行路线数据
const topRoutes = [
  { start: '哈尔滨1', end: '哈尔滨2', type: '通勤', typeClass: 'commute', distance: 4.2, time: 18, count: 12847 },
  { start: '哈尔滨3', end: '哈尔滨4', type: '通勤', typeClass: 'commute', distance: 5.8, time: 24, count: 10234 },
  { start: '哈尔滨5', end: '哈尔滨6', type: '校园', typeClass: 'campus', distance: 2.3, time: 12, count: 9876 },
  { start: '哈尔滨7', end: '哈尔滨8', type: '通勤', typeClass: 'commute', distance: 6.5, time: 28, count: 8543 },
  { start: '哈尔滨9', end: '哈尔滨10', type: '休闲', typeClass: 'leisure', distance: 3.9, time: 17, count: 7821 },
  { start: '哈尔滨11', end: '哈尔滨12', type: '购物', typeClass: 'shopping', distance: 2.8, time: 14, count: 7214 },
  { start: '哈尔滨13', end: '哈尔滨14', type: '交通', typeClass: 'transport', distance: 1.6, time: 9, count: 6892 }
]

// 生成统计周期
const getStatisticsPeriod = () => {
  const now = new Date()
  const currentYear = now.getFullYear()
  const currentMonth = String(now.getMonth() + 1).padStart(2, '0')
  // const previousYear = currentYear - 1
  return `${currentYear}.${currentMonth} 数据周期`
}

const statisticsPeriod = getStatisticsPeriod()

// 区域骑行分布数据
const regionRidingData = [
  { id: 1, region: '哈尔滨', count: 28420, growth: 12.4 },
  { id: 2, region: '哈尔滨', count: 18640, growth: 8.7 },
  { id: 3, region: '哈尔滨', count: 14280, growth: 15.2 },
  { id: 4, region: '哈尔滨', count: 11840, growth: 16.3 },
  { id: 5, region: '哈尔滨', count: 8920, growth: 18.8 },
  { id: 6, region: '哈尔滨', count: 7432, growth: 14.1 }
]

// 用户分层结构数据
const userLayerData = [
  { type: '高频用户', rides: '月骑行 20 次', count: 8942, percentage: 23, color: '#4CAF50', bgColor: '#E8F5E8' },
  { type: '活跃用户', rides: '月骑行 8-19 次', count: 14284, percentage: 36.7, color: '#4CAF50', bgColor: '#E8F5E8' },
  { type: '普通用户', rides: '月骑行 3-7 次', count: 11078, percentage: 28.5, color: '#4CAF50', bgColor: '#E8F5E8' },
  { type: '低频用户', rides: '月骑行 1-2 次', count: 4617, percentage: 11.8, color: '#FF9800', bgColor: '#FFF3E0' }
]

// 总活跃用户数
const totalActiveUsers = 38921

// 用户规模增长趋势图表数据
const userGrowthChartOption = {
  grid: {
    left: '3%',
    right: '4%',
    bottom: '3%',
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
      color: '#666666',
      fontSize: 12
    }
  },
  yAxis: {
    type: 'value',
    boundaryGap: [0, '30%'],
    axisLine: {
      lineStyle: {
        color: '#E0E0E0'
      }
    },
    axisLabel: {
      color: '#666666',
      fontSize: 12,
      formatter: (value: number) => {
        if (value >= 10000) {
          return (value / 1000) + 'k'
        }
        return value
      }
    },
    splitLine: {
      lineStyle: {
        color: '#F5F5F5'
      }
    }
  },
  series: [
    {
      name: '总注册',
      type: 'line',
      data: [75000, 78000, 82000, 86000, 91000, 98000],
      smooth: true,
      symbol: 'circle',
      symbolSize: 8,
      lineStyle: {
        color: '#4CAF50',
        width: 2
      },
      itemStyle: {
        color: '#4CAF50'
      },
      areaStyle: {
        color: {
          type: 'linear',
          x: 0,
          y: 0,
          x2: 0,
          y2: 1,
          colorStops: [{
            offset: 0, color: 'rgba(76, 175, 80, 0.1)'
          }, {
            offset: 1, color: 'rgba(76, 175, 80, 0)'
          }]
        }
      }
    },
    {
      name: '月活',
      type: 'line',
      data: [25000, 28000, 30000, 33000, 36000, 39000],
      smooth: true,
      symbol: 'circle',
      symbolSize: 8,
      lineStyle: {
        color: '#2196F3',
        width: 2
      },
      itemStyle: {
        color: '#2196F3'
      },
      areaStyle: {
        color: {
          type: 'linear',
          x: 0,
          y: 0,
          x2: 0,
          y2: 1,
          colorStops: [{
            offset: 0, color: 'rgba(33, 150, 243, 0.1)'
          }, {
            offset: 1, color: 'rgba(33, 150, 243, 0)'
          }]
        }
      }
    },
    {
      name: '新增',
      type: 'line',
      data: [5000, 6000, 7000, 8000, 9000, 10000],
      smooth: true,
      symbol: 'circle',
      symbolSize: 8,
      lineStyle: {
        color: '#FF9800',
        width: 2
      },
      itemStyle: {
        color: '#FF9800'
      },
      areaStyle: {
        color: {
          type: 'linear',
          x: 0,
          y: 0,
          x2: 0,
          y2: 1,
          colorStops: [{
            offset: 0, color: 'rgba(255, 152, 0, 0.1)'
          }, {
            offset: 1, color: 'rgba(255, 152, 0, 0)'
          }]
        }
      }
    }
  ],
  tooltip: {
    trigger: 'axis',
    axisPointer: {
      type: 'cross',
      label: {
        backgroundColor: '#666666'
      }
    }
  },
  legend: {
    data: ['总注册', '月活', '新增'],
    top: 0,
    right: 0,
    textStyle: {
      fontSize: 12,
      color: '#666666'
    },
    itemWidth: 10,
    itemHeight: 10
  }
}

// 骑行时段热力分布图表数据
const rideTimeDistributionOption = {
  tooltip: {
    trigger: 'axis',
    axisPointer: {
      type: 'shadow'
    }
  },
  legend: {
    data: ['工作日', '周末'],
    top: 0,
    right: 0,
    textStyle: {
      fontSize: 12,
      color: '#666666'
    },
    itemWidth: 10,
    itemHeight: 10
  },
  grid: {
    left: '3%',
    right: '4%',
    bottom: '3%',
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
      color: '#666666',
      fontSize: 12
    }
  },
  yAxis: {
    type: 'value',
    axisLine: {
      lineStyle: {
        color: '#E0E0E0'
      }
    },
    axisLabel: {
      color: '#666666',
      fontSize: 12
    },
    splitLine: {
      lineStyle: {
        color: '#F5F5F5'
      }
    }
  },
  series: [
    {
      name: '工作日',
      type: 'bar',
      data: [50, 30, 20, 900, 3200, 1500, 1800, 1300, 1700, 3400, 1800, 600],
      itemStyle: {
        color: '#4CAF50'
      },
      barWidth: '30%'
    },
    {
      name: '周末',
      type: 'bar',
      data: [30, 20, 10, 300, 600, 1200, 1500, 1800, 1900, 2400, 1600, 900],
      itemStyle: {
        color: '#FFC107'
      },
      barWidth: '30%'
    }
  ]
}

// 骑行时长分布数据
const rideDurationData = [
  { range: '0-10分钟', count: 52400, percentage: 18.2, color: '#4CAF50' },
  { range: '10-20分钟', count: 91800, percentage: 31.9, color: '#4CAF50' },
  { range: '20-30分钟', count: 78600, percentage: 27.3, color: '#4CAF50' },
  { range: '30-45分钟', count: 46200, percentage: 16, color: '#4CAF50' },
  { range: '45分钟以上', count: 18750, percentage: 6.6, color: '#FF9800' }
]

// 平均骑行时长
const averageRideDuration = 22.5

// 用户留存率趋势图表数据
const userRetentionOption = {
  tooltip: {
    trigger: 'axis',
    axisPointer: {
      type: 'cross'
    }
  },
  legend: {
    data: ['次日', '7日', '30日'],
    top: 0,
    right: 0,
    textStyle: {
      fontSize: 12,
      color: '#666666'
    },
    itemWidth: 10,
    itemHeight: 10
  },
  grid: {
    left: '3%',
    right: '4%',
    bottom: '3%',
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
      color: '#666666',
      fontSize: 12
    }
  },
  yAxis: {
    type: 'value',
    max: 100,
    axisLine: {
      lineStyle: {
        color: '#E0E0E0'
      }
    },
    axisLabel: {
      color: '#666666',
      fontSize: 12,
      formatter: '{value}%'
    },
    splitLine: {
      lineStyle: {
        color: '#F5F5F5'
      }
    }
  },
  series: [
    {
      name: '次日',
      type: 'line',
      data: [85, 86, 83, 86, 87, 88],
      smooth: true,
      symbol: 'circle',
      symbolSize: 6,
      lineStyle: {
        color: '#4CAF50',
        width: 2
      },
      itemStyle: {
        color: '#4CAF50'
      }
    },
    {
      name: '7日',
      type: 'line',
      data: [65, 68, 65, 69, 71, 73],
      smooth: true,
      symbol: 'circle',
      symbolSize: 6,
      lineStyle: {
        color: '#8BC34A',
        width: 2
      },
      itemStyle: {
        color: '#8BC34A'
      }
    },
    {
      name: '30日',
      type: 'line',
      data: [50, 52, 48, 54, 56, 58],
      smooth: true,
      symbol: 'circle',
      symbolSize: 6,
      lineStyle: {
        color: '#CDDC39',
        width: 2
      },
      itemStyle: {
        color: '#CDDC39'
      }
    }
  ]
}
</script>
<template>
  <div class="container">
    <SideNav/>
    <div class="main-content">
      <!-- 头部信息渲染 -->
      <div class="header">
        <div class="header-left">
          <h2 class="nav-title" style="color: black; font-size: 20px; margin-bottom: 10px;">用户行为分析</h2>
          <div style="display: flex; gap: 20px;">
            <span style="font-size: 14px; color: #999999; font-weight: 500;">行为分析</span>
            <span style="font-size: 14px; color: #999999;">路线热力</span>
            <!-- <span style="font-size: 14px; color: #999999;">积分排行</span> -->
            <!-- <span style="font-size: 14px; color: #999999;">用户留存</span> -->
          </div>
        </div>
        <div class="header-right">
          <div style="display: flex; gap: 15px; align-items: center;">
            <div style="padding: 6px 12px; background-color: #E8F5E8; color: #4CAF50; border-radius: 4px; font-size: 14px; display: flex; align-items: center; gap: 5px;">
              <span>月活 38,921 人</span>
            </div>
            <div style="padding: 6px 12px; background-color: #F5F5F5; color: #666666; border-radius: 4px; font-size: 14px;">
              <span>{{ statisticsPeriod}}</span>
            </div>
          </div>
        </div>
      </div>
      
      <!-- 选项卡组件 -->
      <div class="tabs-container">
        <div 
          v-for="tab in tabs" 
          :key="tab.id"
          class="tab-item"
          :class="{ 'active': activeTab === tab.id }"
          @click="switchTab(tab.id)"
        >
          {{ tab.name }}
        </div>
      </div>
      
      <!-- 选项卡内容 -->
      <div class="tab-content">
        <!-- 数据概览 -->
        <div v-if="activeTab === 'overview'">
          <!-- 卡片数据渲染 -->
          <div class="cards-container">
            <div v-for="(item, index) in userBehaviorData" :key="index" class="card">
              <div class="card-header">
                <img :src="item.icon" alt="" class="card-icon">
                <span :style="{ color: item.subtitleColor }" class="card-subtitle">{{ item.subtitle }}</span>
              </div>
              <div class="card-content">
                <h3 class="card-number">{{ item.num }}{{ item.name === '用户留存率' ? '%' : (item.name === '平均骑行时长' ? '分钟/次' : '人') }}</h3>
                <p class="card-name">{{ item.name }}</p>
              </div>
            </div>
          </div>
        <!-- 图表区域 -->
      <div class="charts-container">
        <!-- 用户规模增长趋势 -->
        <div class="chart-card carbon-chart">
          <div class="chart-header">
            <div class="chart-title">
              <h3>用户规模增长趋势</h3>
              <p>注册总量 · 月活用户 · 新增用户</p>
            </div>
          </div>
          <div class="chart-content">
            <LineSeriesOption :chart-option="userGrowthChartOption"/>
          </div>
        </div>
        <!-- 用户分层结构 -->
        <div class="chart-card vehicle-chart">
          <div class="chart-header">
            <div class="chart-title">
              <h3>用户分层结构</h3>
              <p>按骑行频次划分用户类型</p>
            </div>
          </div>
          <div class="vehicle-distribution">
            <div class="vehicle-chart-container">
              <div class="user-layer-list">
                <div v-for="(item, index) in userLayerData" :key="index" class="user-layer-item">
                  <div class="user-layer-info">
                    <div class="user-layer-icon" :style="{ backgroundColor: item.bgColor }">
                      <img src="/src/assets/icon/vehicle.png" alt="" class="user-layer-img">
                    </div>
                    <div class="user-layer-details">
                      <span class="user-layer-type">{{ item.type }}</span>
                      <span class="user-layer-rides">{{ item.rides }}</span>
                    </div>
                  </div>
                  <div class="user-layer-stats">
                    <span class="user-layer-percentage" :style="{ color: item.color }">{{ item.percentage }}%</span>
                    <span class="user-layer-count">{{ item.count.toLocaleString() }} 人</span>
                  </div>
                </div>
              </div>
              <div class="total-active-users">
                <span>本月活跃用户</span>
                <span class="total-count">{{ totalActiveUsers.toLocaleString() }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
        
        <!-- 行为分析 -->
        <div v-else-if="activeTab === 'analysis'">
          <!-- 骑行时段热力分布 -->
          <div class="charts-container">
            <div class="chart-card hour-chart">
              <div class="chart-header">
                <div class="chart-title">
                  <h3>骑行时段热力分布</h3>
                  <p>工作日 vs 周末活跃人次对比</p>
                </div>
              </div>
              <div class="chart-content">
                <Bar :chart-option="rideTimeDistributionOption"/>
              </div>
            </div>
          </div>
          
          <div class="analysis-container" style="margin-top: 20px;">
            <!-- 骑行时长分布 -->
            <div class="analysis-section">
              <div class="section-header">
                <h3>骑行时长分布</h3>
                <p>各时长区间骑行次数占比</p>
              </div>
              <div class="ride-duration-list">
                <div v-for="(item, index) in rideDurationData" :key="index" class="ride-duration-item">
                  <div class="ride-duration-info">
                    <span class="ride-duration-range">{{ item.range }}</span>
                  </div>
                  <div class="ride-duration-stats">
                    <div class="ride-duration-bar-container">
                      <div 
                        class="ride-duration-bar" 
                        :style="{ width: item.percentage * 4 + '%', backgroundColor: item.color }"
                      ></div>
                    </div>
                    <span class="ride-duration-count">{{ item.count.toLocaleString() }} 次</span>
                    <span class="ride-duration-percentage" :style="{ color: item.color }">{{ item.percentage }}%</span>
                  </div>
                </div>
              </div>
              <div class="average-ride-duration">
                <div class="average-info">
                  <span>平均骑行时长</span>
                  <span>10-20分钟为主流，占31.9%</span>
                </div>
                <div class="average-value">
                  <span class="average-duration">{{ averageRideDuration }}</span>
                  <span class="average-unit">分钟</span>
                </div>
              </div>
            </div>
            
            <!-- 用户留存率趋势 -->
            <div class="analysis-section">
              <div class="section-header">
                <h3>用户留存率趋势</h3>
                <p>次日/7日/30日留存率(%)</p>
              </div>
              <div class="chart-content">
                <LineSeriesOption :chart-option="userRetentionOption"/>
              </div>
            </div>
          </div>
        </div>
        
        <!-- 路线热力 -->
        <div v-else-if="activeTab === 'heatmap'">
          <div class="analysis-container">
            <!-- 区域骑行分布 -->
            <div class="analysis-section">
              <div class="section-header">
                <h3>区域骑行分布</h3>
                <p>各区域本月骑行次数及增长率</p>
                <div class="region-selector">
                  <span>哈尔滨</span>
                </div>
              </div>
              <div class="region-riding-list">
                <div v-for="item in regionRidingData" :key="item.id" class="region-riding-item">
                  <div class="region-info">
                    <span class="region-rank">{{ item.id }}</span>
                    <span class="region-name">{{ item.region }}</span>
                  </div>
                  <div class="region-stats">
                    <div class="region-bar-container">
                      <div 
                        class="region-bar" 
                        :style="{ width: (item.count / 28420) * 100 + '%' }"
                      ></div>
                    </div>
                    <span class="region-count">{{ item.count.toLocaleString() }} 次</span>
                    <span class="region-growth" :style="{ color: item.growth > 0 ? '#4CAF50' : '#FF5252' }">
                      {{ item.growth > 0 ? '↗' : '↘' }}{{ Math.abs(item.growth) }}%
                    </span>
                  </div>
                </div>
              </div>
            </div>
            
            <!-- 用户分层结构 -->
            <div class="analysis-section">
              <div class="section-header">
                <h3>用户分层结构</h3>
                <p>按骑行频次划分用户类型</p>
              </div>
              <div class="user-layer-list">
                <div v-for="(item, index) in userLayerData" :key="index" class="user-layer-item">
                  <div class="user-layer-info">
                    <div class="user-layer-icon" :style="{ backgroundColor: item.bgColor }">
                      <img src="/src/assets/icon/vehicle.png" alt="" class="user-layer-img">
                    </div>
                    <div class="user-layer-details">
                      <span class="user-layer-type">{{ item.type }}</span>
                      <span class="user-layer-rides">{{ item.rides }}</span>
                    </div>
                  </div>
                  <div class="user-layer-stats">
                    <span class="user-layer-percentage" :style="{ color: item.color }">{{ item.percentage }}%</span>
                    <span class="user-layer-count">{{ item.count.toLocaleString() }} 人</span>
                  </div>
                </div>
              </div>
              <div class="total-active-users">
                <span>本月活跃用户</span>
                <span class="total-count">{{ totalActiveUsers.toLocaleString() }}</span>
              </div>
            </div>
          </div>
          <!-- 高频骑行路线 -->
          <div class="route-ranking-container" style="margin-top: 20px;">
            <div class="route-ranking-header">
              <div class="route-ranking-title">
                <h3>高频骑行路线 TOP 7</h3>
                <p>本月骑行次数排行 · 含路线类型与平均用时</p>
              </div>
              <div class="route-update-tag">
                 <span><img src="/src/assets/icon/mileage.png" alt="" class="card-icon"></span>
                <span>实时更新</span>
              </div>
            </div>
            <div class="route-list">
              <div v-for="(route, index) in topRoutes" :key="index" class="route-item">
                <div class="route-info">
                  <span class="route-rank" :class="{ 'top-three': index < 3 }">{{ index + 1 }}</span>
                  <span class="route-name">{{ route.start }} → {{ route.end }}</span>
                  <span class="route-type" :class="route.typeClass">{{ route.type }}</span>
                </div>
                <div class="route-stats">
                  <span class="route-distance">📍 {{ route.distance }} km</span>
                  <span class="route-time">⏱ {{ route.time }} min</span>
                  <span class="route-count">{{ route.count.toLocaleString() }} 次</span>
                </div>
                <div class="route-progress-bar">
                  <div class="route-progress" :style="{ width: (route.count / 12847) * 100 + '%' }"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <!-- 积分排行 -->
         <!-- 暂时废弃 -->
        <!-- <div v-else-if="activeTab === 'ranking'">
          <div class="tab-placeholder">
            <h3>积分排行榜</h3>
            <p>这里将显示用户积分排行数据</p>
          </div>
        </div> -->
      </div>
    </div>
</div>
</template><style scoped>
/* 选项卡样式 */
.tabs-container {
  display: flex;
  gap: 10px;
  margin-top: 20px;
  padding-bottom: 15px;
  border-bottom: 1px solid #E0E0E0;
}

.tab-item {
  padding: 8px 16px;
  border-radius: 6px;
  font-size: 14px;
  font-weight: 500;
  color: #666666;
  cursor: pointer;
  transition: all 0.2s ease;
  background-color: #F5F5F5;
}

.tab-item:hover {
  color: #4CAF50;
  background-color: #E8F5E8;
}

.tab-item.active {
  color: #FFFFFF;
  background-color: #4CAF50;
}

/* 选项卡内容样式 */
.tab-content {
  margin-top: 20px;
}

.tab-placeholder {
  background-color: #FFFFFF;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
  padding: 40px;
  text-align: center;
  color: #999999;
}

.tab-placeholder h3 {
  font-size: 18px;
  font-weight: 600;
  color: #333333;
  margin-bottom: 10px;
}

.cards-container {
  display: flex;
  gap: 20px;
  margin-top: 20px;
  flex-wrap: wrap;
}

.card {
  flex: 1;
  min-width: 180px;
  background-color: #FFFFFF;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
  padding: 20px;
  display: flex;
  flex-direction: column;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 15px;
}

.card-icon {
  width: 24px;
  height: 24px;
  object-fit: contain;
}

.card-subtitle {
  font-size: 12px;
  font-weight: 500;
}

.card-content {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.card-number {
  font-size: 24px;
  font-weight: 600;
  color: #333333;
  margin-bottom: 5px;
}

.card-name {
  font-size: 14px;
  color: #999999;
  margin: 0;
}

/* 高频骑行路线样式 */
.route-ranking-container {
  margin-top: 20px;
  background-color: #FFFFFF;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
  padding: 20px;
}

.route-ranking-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 20px;
}

.route-ranking-title h3 {
  font-size: 16px;
  font-weight: 600;
  color: #333333;
  margin: 0 0 5px 0;
}

.route-ranking-title p {
  font-size: 12px;
  color: #999999;
  margin: 0;
}

.route-update-tag {
  display: flex;
  align-items: center;
  gap: 5px;
  padding: 4px 10px;
  background-color: #E8F5E8;
  color: #4CAF50;
  border-radius: 4px;
  font-size: 12px;
}


.route-list {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.route-item {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.route-info {
  display: flex;
  align-items: center;
  gap: 10px;
}

.route-rank {
  width: 20px;
  height: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  font-weight: 600;
  color: #999999;
  background-color: #F5F5F5;
  border-radius: 4px;
}

.route-rank.top-three {
  color: #FFFFFF;
  background-color: #4CAF50;
}

.route-name {
  font-size: 14px;
  font-weight: 500;
  color: #333333;
}

.route-type {
  font-size: 11px;
  padding: 2px 8px;
  border-radius: 4px;
  font-weight: 500;
}

.route-type.commute {
  color: #4CAF50;
  background-color: #E8F5E8;
}

.route-type.campus {
  color: #2196F3;
  background-color: #E3F2FD;
}

.route-type.leisure {
  color: #FF9800;
  background-color: #FFF3E0;
}

.route-type.shopping {
  color: #9C27B0;
  background-color: #F3E5F5;
}

.route-type.transport {
  color: #00BCD4;
  background-color: #E0F7FA;
}

.route-stats {
  display: flex;
  align-items: center;
  gap: 15px;
  margin-left: 30px;
}

.route-distance,
.route-time {
  font-size: 12px;
  color: #999999;
}

.route-count {
  font-size: 14px;
  font-weight: 600;
  color: #4CAF50;
  margin-left: auto;
}

.route-progress-bar {
  width: 100%;
  height: 6px;
  background-color: #F0F0F0;
  border-radius: 3px;
  overflow: hidden;
}

.route-progress {
  height: 100%;
  background-color: #4CAF50;
  border-radius: 3px;
  transition: width 0.3s ease;
}

/* 行为分析样式 */
.analysis-container {
  display: flex;
  gap: 20px;
  margin-top: 20px;
  flex-wrap: wrap;
}

.analysis-section {
  flex: 1;
  min-width: 400px;
  background-color: #FFFFFF;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
  padding: 20px;
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 20px;
  flex-wrap: wrap;
  gap: 10px;
}

.section-header h3 {
  font-size: 16px;
  font-weight: 600;
  color: #333333;
  margin: 0 0 5px 0;
}

.section-header p {
  font-size: 12px;
  color: #999999;
  margin: 0;
  flex: 1;
}

.region-selector {
  padding: 4px 10px;
  background-color: #F5F5F5;
  color: #666666;
  border-radius: 4px;
  font-size: 14px;
  font-weight: 500;
}

/* 区域骑行分布样式 */
.region-riding-list {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.region-riding-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 15px;
}

.region-info {
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 120px;
}

.region-rank {
  width: 20px;
  height: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  font-weight: 600;
  color: #999999;
  background-color: #F5F5F5;
  border-radius: 4px;
}

.region-name {
  font-size: 14px;
  font-weight: 500;
  color: #333333;
}

.region-stats {
  flex: 1;
  display: flex;
  align-items: center;
  gap: 15px;
}

.region-bar-container {
  flex: 1;
  height: 8px;
  background-color: #F0F0F0;
  border-radius: 4px;
  overflow: hidden;
}

.region-bar {
  height: 100%;
  background-color: #4CAF50;
  border-radius: 4px;
  transition: width 0.3s ease;
}

.region-count {
  font-size: 14px;
  font-weight: 500;
  color: #333333;
  min-width: 80px;
  text-align: right;
}

.region-growth {
  font-size: 14px;
  font-weight: 500;
  min-width: 60px;
  text-align: right;
}

/* 用户分层结构样式 */
.user-layer-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-bottom: 15px;
  width: 100%;
}

.user-layer-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 15px;
}

.user-layer-info {
  display: flex;
  align-items: center;
  gap: 10px;
  flex: 1;
}

.user-layer-icon {
  width: 32px;
  height: 32px;
  border-radius: 6px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.user-layer-img {
  width: 16px;
  height: 16px;
  object-fit: contain;
}

.user-layer-details {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.user-layer-type {
  font-size: 14px;
  font-weight: 500;
  color: #333333;
}

.user-layer-rides {
  font-size: 12px;
  color: #999999;
}

.user-layer-stats {
  display: flex;
  align-items: center;
  gap: 15px;
}

.user-layer-percentage {
  font-size: 16px;
  font-weight: 600;
  min-width: 50px;
  text-align: right;
}

.user-layer-count {
  font-size: 14px;
  color: #666666;
  min-width: 80px;
  text-align: right;
}

.total-active-users {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 15px;
  border-top: 1px solid #E0E0E0;
}

.total-active-users span:first-child {
  font-size: 14px;
  color: #666666;
}

.total-count {
  font-size: 18px;
  font-weight: 600;
  color: #4CAF50;
}










.chart-total {
  font-size: 14px;
  font-weight: 600;
  color: #4CAF50;
  background-color: #E8F5E8;
  padding: 4px 10px;
  border-radius: 4px;
}

.chart-content {
  height: 300px;
  position: relative;
}

/* 响应式设计 */
/* 骑行时长分布样式 */
.ride-duration-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-bottom: 20px;
}

.ride-duration-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 15px;
}

.ride-duration-info {
  min-width: 100px;
}

.ride-duration-range {
  font-size: 14px;
  color: #333333;
  font-weight: 500;
}

.ride-duration-stats {
  flex: 1;
  display: flex;
  align-items: center;
  gap: 15px;
}

.ride-duration-bar-container {
  flex: 1;
  height: 8px;
  background-color: #F0F0F0;
  border-radius: 4px;
  overflow: hidden;
}

.ride-duration-bar {
  height: 100%;
  border-radius: 4px;
  transition: width 0.3s ease;
}

.ride-duration-count {
  font-size: 14px;
  color: #666666;
  min-width: 100px;
  text-align: right;
}

.ride-duration-percentage {
  font-size: 14px;
  font-weight: 600;
  min-width: 50px;
  text-align: right;
}

.average-ride-duration {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px;
  background-color: #F8F9FA;
  border-radius: 8px;
  margin-top: 10px;
}

.average-info {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.average-info span:first-child {
  font-size: 14px;
  color: #666666;
}

.average-info span:last-child {
  font-size: 12px;
  color: #999999;
}

.average-value {
  display: flex;
  align-items: baseline;
  gap: 5px;
}

.average-duration {
  font-size: 24px;
  font-weight: 600;
  color: #4CAF50;
}

.average-unit {
  font-size: 14px;
  color: #666666;
}

@media (max-width: 768px) {
  .analysis-container {
    flex-direction: column;
  }
  
  .analysis-section {
    min-width: 100%;
  }
  
  .region-riding-item {
    flex-direction: column;
    align-items: flex-start;
    gap: 10px;
  }
  
  .region-stats {
    width: 100%;
  }
  
  .user-layer-item {
    flex-direction: column;
    align-items: flex-start;
    gap: 10px;
  }
  
  .user-layer-stats {
    width: 100%;
    justify-content: flex-end;
  }
  
  .ride-duration-item {
    flex-direction: column;
    align-items: flex-start;
    gap: 10px;
  }
  
  .ride-duration-stats {
    width: 100%;
  }
  
  .average-ride-duration {
    flex-direction: column;
    align-items: flex-start;
    gap: 10px;
  }
  
  .chart-content {
    height: 250px;
  }
}
</style>
