<script setup lang="ts">
import SideNav from '../components/SideNav.vue'
const mileageData=[
    {value: '123456',num: '123456',name: '总里程数'},
]
</script>
<template>
  <div class="container">
    <SideNav/>
    <div class="main-content">
      <!-- 头部信息渲染 -->
      <div class="header">
        <div class="header-left">
          <h2 class="nav-title" style="color: black; font-size: 20px; margin-bottom: 10px;">里程统计分析</h2>
          <div style="display: flex; gap: 20px;">
            <span style="font-size: 14px; color: #4CAF50; font-weight: 500;">骑行里程</span>
            <span style="font-size: 14px; color: #999999;">· 路线分析</span>
            <span style="font-size: 14px; color: #999999;">· 减碳效益</span>
          </div>
        </div>
        <div class="header-right">
          <button style="padding: 8px 16px; background-color: #4CAF50; color: white; border: none; border-radius: 4px; font-size: 14px; cursor: pointer; display: flex; align-items: center; gap: 5px;">
            <span>近6个月数据</span>
          </button>
        </div>
      </div>
    <!-- 卡片数据渲染 -->
      <div class="cards-container">
        <div v-for="(item, index) in mileageData" :key="index" class="card">
          <div class="card-header">
            <!-- <img :src="item.icon" alt="" class="card-icon"> -->
            <span class="card-value">{{ item.value }}</span>
          </div>
          <div class="card-content">
            <h3 class="card-number">{{ item.num }}</h3>
            <p class="card-name">{{ item.name }}</p>
          </div>
        </div>
      </div>
    </div>
</div>
</template>
<style scoped>
</style>