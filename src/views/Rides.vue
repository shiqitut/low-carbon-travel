<template>
  <div class="rides-container">
    <!-- 顶部导航栏 -->
    <NavBar />
    
    <!-- 主内容区域 -->
    <div class="main-content">
      <div class="content-header" style="margin-top: 20px;">
        <!-- <h1>骑行记录</h1> -->
        <!-- <p>查看您的历史骑行记录</p> -->
      </div>
      
      <div class="rides-content">
        <!-- 骑行记录列表 -->
         <!-- <h1></h1> -->
        <div class="rides-list">
          <div v-if="rides.length === 0" class="empty-state">
            <p>暂无骑行记录</p>
            <button class="primary-button" @click="goHome">去骑行</button>
          </div>
          <div v-else class="rides-table">
            <div class="table-header">
              <div class="table-column">起点</div>
              <div class="table-column">终点</div>
              <div class="table-column">骑行时间</div>
              <div class="table-column">车辆类型</div>
              <div class="table-column">状态</div>
            </div>
            <div v-for="ride in paginatedRides" :key="ride.id" class="table-row">
              <div class="table-column">{{ ride.startPoint }}</div>
              <div class="table-column">{{ ride.endPoint }}</div>
              <div class="table-column">{{ formatDate(ride.rideTime) }}</div>
              <div class="table-column">{{ getVehicleTypeText(ride.vehicleType) }}</div>
              <div class="table-column">
                <span :class="getRideStatus(ride.rideTime).class">{{ getRideStatus(ride.rideTime).status }}</span>
              </div>
            </div>
          </div>
        </div>
        
        <!-- 分页控件 -->
        <div v-if="total > pageSize" class="pagination-container">
          <div class="pagination-info">
            <span>共 {{ total }} 条记录</span>
          </div>
          <div class="pagination-controls">
            <button 
              class="pagination-btn" 
              :disabled="currentPage === 1" 
              @click="currentPage > 1 && handlePageChange(currentPage - 1)"
            >
              上一页
            </button>
            <span class="pagination-page">
              {{ currentPage }} / {{ Math.ceil(total / pageSize) }}
            </span>
            <button 
              class="pagination-btn" 
              :disabled="currentPage === Math.ceil(total / pageSize)" 
              @click="currentPage < Math.ceil(total / pageSize) && handlePageChange(currentPage + 1)"
            >
              下一页
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'
import { useRouter } from 'vue-router'
import NavBar from '../components/NavBar.vue'

const router = useRouter()

// 骑行记录数据
const rides = ref<any[]>([])
const currentUser = ref<any>(null)

// 分页相关数据
const currentPage = ref(1)
const pageSize = ref(12)
const total = ref(0)

// 加载当前登录用户信息
const loadCurrentUser = () => {
  const userStr = localStorage.getItem('currentUser')
  if (userStr) {
    currentUser.value = JSON.parse(userStr)
  }
}

// 加载骑行记录
const loadRides = () => {
  const savedRides = localStorage.getItem('rides')
  if (savedRides) {
    let allRides = JSON.parse(savedRides)
    
    // 过滤出当前用户的骑行记录
    if (currentUser.value) {
      allRides = allRides.filter((ride: any) => ride.userId === currentUser.value.id)
    }
    
    // 按时间排序（降序）
    allRides.sort((a: any, b: any) => {
      return new Date(b.rideTime).getTime() - new Date(a.rideTime).getTime()
    })
    
    rides.value = allRides
    total.value = allRides.length
  }
}

// 计算当前页显示的骑行记录
const paginatedRides = computed(() => {
  const startIndex = (currentPage.value - 1) * pageSize.value
  const endIndex = startIndex + pageSize.value
  return rides.value.slice(startIndex, endIndex)
})

// 格式化日期
const formatDate = (dateString: string) => {
  const date = new Date(dateString)
  return date.toLocaleString()
}

// 获取车辆类型文本
const getVehicleTypeText = (type: string) => {
  const typeMap: Record<string, string> = {
    bike: '共享单车',
    electric: '共享电车',
    electricBike: '电动助力车'
  }
  return typeMap[type] || type
}

// 计算骑行状态
const getRideStatus = (rideTime: string) => {
  const rideDate = new Date(rideTime)
  const now = new Date()
  const timeDiff = rideDate.getTime() - now.getTime()
  
  // 预约中：当前时间的1小时后
  if (timeDiff > 60 * 60 * 1000) {
    return { status: '预约中', class: 'status-badge pending' }
  }
  // 进行中：当前时间到10分钟前
  else if (timeDiff > -10 * 60 * 1000) {
    return { status: '进行中', class: 'status-badge active' }
  }
  // 已完成：10分钟前及更早
  else {
    return { status: '已完成', class: 'status-badge completed' }
  }
}

// 分页变更处理
const handlePageChange = (page: number) => {
  currentPage.value = page
}

// 跳转到首页
const goHome = () => {
  router.push('/home')
}

// 组件挂载时加载数据
onMounted(() => {
  loadCurrentUser()
  loadRides()
})
</script>

<style scoped>
.rides-container {
  min-height: 100vh;
  background-color: #F0F7F3;
}



.content-header h1 {
  font-size: 24px;
  font-weight: 600;
  color: #333333;
  margin-bottom: 8px;
}

.content-header p {
  font-size: 14px;
  color: #666666;
}

.rides-content {
  background-color: #FFFFFF;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
  padding: 20px;
}

.empty-state {
  text-align: center;
  padding: 60px 20px;
  color: #999999;
}

.empty-state p {
  margin-bottom: 20px;
  font-size: 16px;
}

.rides-table {
  width: 100%;
  border-collapse: collapse;
}

.table-header {
  display: flex;
  background-color: #F8F9FA;
  padding: 12px 16px;
  border-radius: 6px 6px 0 0;
  font-weight: 600;
  color: #333333;
}

.table-row {
  display: flex;
  padding: 12px 16px;
  border-bottom: 1px solid #E8E8E8;
  transition: background-color 0.3s ease;
}

.table-row:hover {
  background-color: #F8F9FA;
}

.table-column {
  flex: 1;
  font-size: 14px;
  color: #333333;
}

.status-badge {
  display: inline-block;
  padding: 4px 8px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 500;
}

.status-badge.completed {
  background-color: #E8F5E8;
  color: #4CAF50;
}

.status-badge.active {
  background-color: #FFF3E0;
  color: #FF9800;
}

.status-badge.pending {
  background-color: #E3F2FD;
  color: #2196F3;
}

.primary-button {
  padding: 8px 16px;
  background-color: #4CAF50;
  color: #FFFFFF;
  border: none;
  border-radius: 4px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
}

.primary-button:hover {
  background-color: #45a049;
  transform: translateY(-2px);
  box-shadow: 0 4px 8px rgba(76, 175, 80, 0.2);
}

/* 分页控件样式 */
.pagination-container {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 20px;
  padding-top: 20px;
  border-top: 1px solid #E8E8E8;
}

.pagination-info {
  font-size: 14px;
  color: #666666;
}

.pagination-controls {
  display: flex;
  align-items: center;
  gap: 10px;
}

.pagination-btn {
  padding: 6px 12px;
  border: 1px solid #E8E8E8;
  background-color: #FFFFFF;
  color: #333333;
  border-radius: 4px;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.pagination-btn:hover:not(:disabled) {
  background-color: #F8F9FA;
  border-color: #4CAF50;
  color: #4CAF50;
}

.pagination-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.pagination-page {
  font-size: 14px;
  color: #333333;
  min-width: 80px;
  text-align: center;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .rides-container {
    flex-direction: column;
  }
  
  .table-header,
  .table-row {
    flex-direction: column;
    align-items: flex-start;
    gap: 8px;
  }
  
  .table-column {
    width: 100%;
  }
}
</style>