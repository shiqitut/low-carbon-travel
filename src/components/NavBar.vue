<template>
  <nav class="navbar">
    <div class="navbar-container">
      <!-- 品牌标识 -->
      <div class="navbar-brand">
        <div class="brand-logo">
          <div class="logo-icon"></div>
          <span class="brand-name">低碳出行</span>
        </div>
        <span class="user-type">用户端</span>
      </div>
      
      <!-- 导航菜单 -->
      <div class="navbar-menu">
        <a href="/home" class="menu-item" :class="{ active: isActive('/home') }">我的主页</a>
        <a href="/rides" class="menu-item" :class="{ active: isActive('/rides') }">骑行记录</a>
      </div>
      
      <!-- 用户操作区域 -->
      <div class="navbar-user">
        <div class="user-points">
          <span class="points-icon">🎮</span>
          <span class="points-value">19,680</span>
          <span class="points-label">积分</span>
        </div>
        <div class="user-info">
          <div class="user-avatar">
            <div class="avatar-placeholder">
              <span>{{ userName.charAt(0) }}</span>
            </div>
          </div>
          <span class="user-name">{{ userName }}</span>
        </div>
        <!-- <a href="#" class="admin-link">管理台</a> -->
      </div>
    </div>
  </nav>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'

// 获取当前路由信息
const route = useRoute()

// 用户信息
const userName = ref('')
const userAvatar = ref('')

// 从 localStorage 读取当前登录用户信息
const loadCurrentUser = () => {
  const currentUser = localStorage.getItem('currentUser')
  if (currentUser) {
    const user = JSON.parse(currentUser)
    userName.value = user.username
  }
}

// 组件挂载时加载用户信息
onMounted(() => {
  loadCurrentUser()
})

// 检查当前路由是否为指定路径
const isActive = (path: string) => {
  return route.path === path
}
</script>

<style scoped>
.navbar {
  background-color: #FFFFFF;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  position: sticky;
  top: 0;
  z-index: 100;
}

.navbar-container {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 20px;
  height: 60px;
  max-width: 1200px;
  margin: 0 auto;
}

/* 品牌标识 */
.navbar-brand {
  display: flex;
  align-items: center;
  gap: 15px;
}

.brand-logo {
  display: flex;
  align-items: center;
  gap: 10px;
}

.logo-icon {
  width: 32px;
  height: 32px;
  background-color: #4CAF50;
  border-radius: 6px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-weight: bold;
  font-size: 18px;
}

.brand-name {
  font-size: 18px;
  font-weight: 600;
  color: #333333;
}

.user-type {
  font-size: 14px;
  color: #999999;
  padding: 2px 8px;
  border-radius: 4px;
  background-color: #F5F5F5;
}

/* 导航菜单 */
.navbar-menu {
  display: flex;
  gap: 30px;
}

.menu-item {
  font-size: 14px;
  color: #666666;
  text-decoration: none;
  padding: 8px 0;
  position: relative;
  transition: color 0.3s ease;
}

.menu-item:hover {
  color: #4CAF50;
}

.menu-item.active {
  color: #4CAF50;
  font-weight: 500;
}

.menu-item.active::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 2px;
  background-color: #4CAF50;
  border-radius: 1px;
}

/* 用户操作区域 */
.navbar-user {
  display: flex;
  align-items: center;
  gap: 20px;
}

.user-points {
  display: flex;
  align-items: center;
  gap: 5px;
  font-size: 14px;
  color: #666666;
  padding: 6px 12px;
  background-color: #F8F9FA;
  border-radius: 16px;
}

.points-icon {
  font-size: 16px;
}

.points-value {
  font-weight: 600;
  color: #FF9800;
}

.user-info {
  display: flex;
  align-items: center;
  gap: 10px;
}

.user-avatar {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  overflow: hidden;
  background-color: #E8F5E8;
  display: flex;
  align-items: center;
  justify-content: center;
}

.user-avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.avatar-placeholder {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #4CAF50;
  font-weight: 600;
  font-size: 14px;
}

.user-name {
  font-size: 14px;
  color: #333333;
  font-weight: 500;
}

.admin-link {
  font-size: 14px;
  color: #666666;
  text-decoration: none;
  padding: 6px 12px;
  border-radius: 4px;
  transition: all 0.3s ease;
}

.admin-link:hover {
  background-color: #F5F5F5;
  color: #4CAF50;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .navbar-container {
    padding: 0 15px;
  }
  
  .navbar-menu {
    gap: 20px;
  }
  
  .navbar-user {
    gap: 15px;
  }
  
  .user-points {
    padding: 4px 8px;
    font-size: 12px;
  }
  
  .brand-name {
    font-size: 16px;
  }
  
  .user-type {
    font-size: 12px;
  }
}

@media (max-width: 480px) {
  .navbar-menu {
    display: none;
  }
  
  .user-points {
    display: none;
  }
  
  .admin-link {
    display: none;
  }
}
</style>