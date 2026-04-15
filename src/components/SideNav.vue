<script setup lang="ts">
import { useRoute } from 'vue-router';
// 获取当前路由路径
const route = useRoute();
// 定义侧边栏数据进行导航
const navLinks = [
  { name: '首页总览', icon: '/src/assets/icon/home.png', path: '/manager' },
  { name: '车辆分布', icon: '/src/assets/icon/vehicle.png', path: '/vehicle-distribution' },
//   { name: '里程统计', icon: '/src/assets/icon/mileage.png', path: '/mileage-statistics' },
  { name: '碳排放分析', icon: '/src/assets/icon/carbon.png', path: '/carbon-emission-analysis' },
  { name: '用户行为分析', icon: '/src/assets/icon/user.png', path: '/user-behavior-analysis' }
];
// 查看理由是否是当前页面
const isActiveLink = (linkPath: string) => {
  return route.path === linkPath;
};
</script>
<template>
    <div class="side-nav">
        <div class="logo">
            <img class="logo-icon" src="/src/assets/icon/green.png" alt="Logo" />
            <div class="title">
                <p>低碳出行</p>
                <span>保护环境</span>
            </div>
        </div>
        <div class="nav-item">
            <h2 class="nav-title">主要功能</h2>
            <ul class="nav-links">
                <li v-for="link in navLinks" :key="link.path">
                    <a :href="link.path" class="nav-link" :class="{ 'active': isActiveLink(link.path) }">
                        <img class="link-icon" :src="link.icon" :alt="link.name" />
                        <span>{{ link.name }}</span>
                        <span v-if="isActiveLink(link.path)" class="active-indicator"></span>
                    </a>
                </li>
            </ul>
        </div>
        <div class="data">
            <h2 class="nav-title">数据统计</h2>
            <!-- <div class="stat-item"> -->
                <!-- <div class="stat-label">今日骑行</div> -->
                <div class="nav-title" style="margin-left: 8px;">今日骑行 
                    <span class="nav-title" style="margin-left: 80px; font-weight: bold ; color: #4CAF50;">15,632</span> 
                </div>
                    <div class="progress">
                        <div class="progress-fill" style="width: 68%"></div>
                    </div>
                    <div class="nav-title" style="margin:14px 0 0 8px;">目标完成 68%</div>
        </div>
        <div class="admin-section">
            <img src="/src/assets/icon/manager.png" alt="" class="admin-icon" style="margin-top: 12px;">
            <div>
                <h2 class="nav-title" style="margin-bottom: 0;color: white;">管理员</h2>
                <span class="nav-title">实时更新中</span>
            </div>
            <span class="active-indicator"></span>
        </div>
    </div>
</template>
<style scoped>
.side-nav {
    width: 200px;
    height: 100%;
    background-color: #001529;
    padding: 20px;
    color: #FFFFFF;
    position: relative;
}

.logo {
    display: flex;
    align-items: center;
    margin-bottom: 30px;
}
/* 导航栏logo图标 */
.logo-icon {
    width: 40px;
    height: 40px;
    margin-right: 10px;
}
/* 导航栏链接图标以及其他布局的logo（后续需要提取到公共样式中） */
.link-icon {
    width: 18px;
    height: 18px;
    margin-right: 12px;
}

.title {
    flex: 1;
}

.title p {
    margin: 0;
    font-size: 16px;
    font-weight: bold;
    color: #4CAF50;
}

.title span {
    font-size: 12px;
    color: #999999;
}


/* 无序列表消除样式。后续需要提取到公共样式中。 */
.nav-links {
    list-style: none;
    padding: 0;
    margin: 0;
}

.nav-link {
    display: flex;
    align-items: center;
    padding: 12px 15px;
    color: #CCCCCC;
    text-decoration: none;
    border-radius: 8px;
    transition: all 0.3s ease;
    position: relative;
}

.nav-link:hover {
    background-color: rgba(76, 175, 80, 0.1);
    color: #4CAF50;
}

.nav-link.active {
    background-color: rgba(76, 175, 80, 0.15);
    color: #4CAF50;
}

/* 激活指示器 */
.active-indicator {
    position: absolute;
    right: 10px;
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background-color: #4CAF50;
}

/* 数据统计区域样式 */
.data {
    margin-top: 30px;
    padding-top: 20px;
}

.progress {
    width: 100%;
    height: 6px;
    background-color: rgba(255, 255, 255, 0.1);
    border-radius: 3px;
    overflow: hidden;
}

.progress-fill {
    height: 100%;
    background-color: #4CAF50;
    border-radius: 3px;
    transition: width 0.3s ease;
    margin-bottom: 12px;
}

/* 管理员区域 */
.admin-section {
    display: flex;
    align-items: center;
    padding: 15px;
    border-radius: 8px;
    position: absolute;
    bottom: 30px;
    left: 0px;
    right: 0px;
}

.admin-icon {
    width: 32px;
    height: 32px;
    margin-right: 12px;
}

</style>
