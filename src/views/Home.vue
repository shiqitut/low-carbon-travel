<template>
  <div class="rides-container">
    <!-- 导航栏组件 -->
    <NavBar />
    
    <!-- 主页内容 -->
    <div class="main-content" >
      <div class="hero-section" style="margin-top: 20px;">
        <h1>欢迎使用低碳出行平台</h1>
        <p>让我们一起为环保贡献力量，享受绿色出行的乐趣</p>
        <div class="hero-buttons">
          <button class="primary-button" @click="openRideModal">立即骑行</button>
          <button class="secondary-button">查看地图</button>
        </div>
      </div>
    </div>
    
    <!-- 立即骑行弹窗 -->
    <div v-if="showRideModal" class="modal-overlay">
      <div class="modal-content">
        <div class="modal-header">
          <h3>立即骑行</h3>
          <button class="close-btn" @click="showRideModal = false">&times;</button>
        </div>
        <div class="modal-body">
          <div class="form-group">
            <label for="start-point">起点</label>
            <input type="text" id="start-point" v-model="rideForm.startPoint" placeholder="请输入起点" />
          </div>
          <div class="form-group">
            <label for="end-point">终点</label>
            <input type="text" id="end-point" v-model="rideForm.endPoint" placeholder="请输入终点" />
          </div>
          <div class="form-group">
            <label for="ride-time">骑行时间</label>
            <input type="datetime-local" id="ride-time" v-model="rideForm.rideTime" />
          </div>
          <div class="form-group">
            <label for="vehicle-type">车辆类型</label>
            <select id="vehicle-type" v-model="rideForm.vehicleType">
              <option value="bike">共享单车</option>
              <option value="electric">共享电车</option>
              <option value="electricBike">电动助力车</option>
            </select>
          </div>
          <div class="form-group">
            <label class="checkbox-label">
              <input type="checkbox" v-model="rideForm.agreeTerms" />
              我已阅读并同意 <a href="#">用户协议</a> 和 <a href="#">隐私政策</a>
            </label>
          </div>
        </div>
        <div class="modal-footer">
          <button class="cancel-btn" @click="showRideModal = false">取消</button>
          <button class="confirm-btn" @click="submitRideForm" :disabled="!rideForm.agreeTerms">确认骑行</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import NavBar from '../components/NavBar.vue'

// 弹窗状态
const showRideModal = ref(false)

// 骑行表单数据
const rideForm = ref({
  startPoint: '',
  endPoint: '',
  rideTime: new Date().toISOString().slice(0, 16),
  vehicleType: 'bike',
  agreeTerms: false
})

// 打开弹窗时更新时间为实时时间
const openRideModal = () => {
  const now = new Date()
  const year = now.getFullYear()
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const day = String(now.getDate()).padStart(2, '0')
  const hours = String(now.getHours()).padStart(2, '0')
  const minutes = String(now.getMinutes()).padStart(2, '0')
  
  rideForm.value.rideTime = `${year}-${month}-${day}T${hours}:${minutes}`
  showRideModal.value = true
}

// 提交骑行表单
const submitRideForm = () => {
  // 验证表单
  if (!rideForm.value.startPoint || !rideForm.value.endPoint) {
    alert('请填写起点和终点')
    return
  }
  
  // 获取当前登录用户信息
  const currentUserStr = localStorage.getItem('currentUser')
  if (!currentUserStr) {
    alert('请先登录')
    return
  }
  
  const currentUser = JSON.parse(currentUserStr)
  
  // 构建骑行记录数据
  const rideData = {
    id: Date.now(),
    ...rideForm.value,
    userId: currentUser.id,
    status: '已完成',
    createdAt: new Date().toISOString()
  }
  
  // 保存到 localStorage
  const savedRides = localStorage.getItem('rides')
  const rides = savedRides ? JSON.parse(savedRides) : []
  rides.push(rideData)
  localStorage.setItem('rides', JSON.stringify(rides))
  
  // 模拟提交
  console.log('骑行表单提交:', rideData)
  alert('骑行申请已提交，祝您骑行愉快！')
  
  // 关闭弹窗并重置表单
  showRideModal.value = false
  rideForm.value = {
    startPoint: '',
    endPoint: '',
    rideTime: new Date().toISOString().slice(0, 16),
    vehicleType: 'bike',
    agreeTerms: false
  }
}
</script>

<style scoped>
.rides-container {
  min-height: 100vh;
  background: #F0F7F3;
}




.hero-section {
  text-align: center;
  padding: 80px 20px;
  background-color: #FFFFFF;
  border-radius: 12px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
}

.hero-section h1 {
  font-size: 32px;
  font-weight: 600;
  color: #333333;
  margin-bottom: 16px;
}

.hero-section p {
  font-size: 16px;
  color: #666666;
  margin-bottom: 32px;
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
}

.hero-buttons {
  display: flex;
  gap: 20px;
  justify-content: center;
  flex-wrap: wrap;
}

.primary-button {
  padding: 12px 24px;
  background-color: #4CAF50;
  color: #FFFFFF;
  border: none;
  border-radius: 6px;
  font-size: 16px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
}

.primary-button:hover {
  background-color: #45a049;
  transform: translateY(-2px);
  box-shadow: 0 4px 8px rgba(76, 175, 80, 0.2);
}

.secondary-button {
  padding: 12px 24px;
  background-color: #FFFFFF;
  color: #4CAF50;
  border: 1px solid #4CAF50;
  border-radius: 6px;
  font-size: 16px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
}

.secondary-button:hover {
  background-color: #E8F5E8;
  transform: translateY(-2px);
  box-shadow: 0 4px 8px rgba(76, 175, 80, 0.1);
}

/* 响应式设计 */
@media (max-width: 768px) {
  .home-content {
    padding: 20px 15px;
  }
  
  .hero-section {
    padding: 60px 15px;
  }
  
  .hero-section h1 {
    font-size: 24px;
  }
  
  .hero-section p {
    font-size: 14px;
  }
  
  .hero-buttons {
    flex-direction: column;
    align-items: center;
  }
  
  .primary-button,
  .secondary-button {
    width: 200px;
  }
  
  .modal-content {
    width: 90%;
    max-width: 400px;
  }
}

/* 弹窗样式 */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}

.modal-content {
  background-color: #FFFFFF;
  border-radius: 8px;
  padding: 20px;
  width: 90%;
  max-width: 500px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
  padding-bottom: 10px;
  border-bottom: 1px solid #E8E8E8;
}

.modal-header h3 {
  margin: 0;
  font-size: 18px;
  font-weight: 600;
  color: #333333;
}

.close-btn {
  background: none;
  border: none;
  font-size: 24px;
  cursor: pointer;
  color: #999999;
  padding: 0;
  width: 30px;
  height: 30px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 4px;
  transition: all 0.3s ease;
}

.close-btn:hover {
  background-color: #F5F5F5;
  color: #666666;
}

.modal-body {
  margin-bottom: 20px;
}

.form-group {
  margin-bottom: 16px;
}

.form-group label {
  display: block;
  margin-bottom: 8px;
  font-size: 14px;
  font-weight: 500;
  color: #333333;
}

.form-group input,
.form-group select {
  width: 100%;
  padding: 10px 12px;
  border: 1px solid #D4D4D8;
  border-radius: 6px;
  font-size: 14px;
  box-sizing: border-box;
  transition: border-color 0.3s ease;
}

.form-group input:focus,
.form-group select:focus {
  outline: none;
  border-color: #4CAF50;
  box-shadow: 0 0 0 2px rgba(76, 175, 80, 0.2);
}

.checkbox-label {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  font-size: 14px;
  color: #666666;
  cursor: pointer;
}

.checkbox-label input {
  width: 16px;
  height: 16px;
  margin-top: 2px;
  accent-color: #4CAF50;
}

.checkbox-label a {
  color: #4CAF50;
  text-decoration: none;
}

.checkbox-label a:hover {
  text-decoration: underline;
}

.modal-footer {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  padding-top: 15px;
  border-top: 1px solid #E8E8E8;
}

.cancel-btn {
  padding: 8px 16px;
  background-color: #FFFFFF;
  color: #666666;
  border: 1px solid #D4D4D8;
  border-radius: 4px;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.cancel-btn:hover {
  background-color: #F5F5F5;
  border-color: #BFBFBF;
}

.confirm-btn {
  padding: 8px 16px;
  background-color: #4CAF50;
  color: #FFFFFF;
  border: none;
  border-radius: 4px;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.confirm-btn:hover:not(:disabled) {
  background-color: #45a049;
}

.confirm-btn:disabled {
  background-color: #A5D6A7;
  cursor: not-allowed;
}
</style>