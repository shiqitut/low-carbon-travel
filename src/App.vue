<script setup lang="ts">
// App.vue 现在使用 router-view 来渲染路由组件
</script>

<template>
  <router-view v-slot="{ Component }">
    <transition name="slide" mode="in-out">
      <component :is="Component" />
    </transition>
  </router-view>
</template>
<!-- <style>
.slide-enter-active, .slide-leave-active {
  transition: transform 0.5s cubic-bezier(0.25, 0.8, 0.25, 1);
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
}

.slide-enter-from {
  transform: translateX(-100%);
}

.slide-enter-to {
  transform: translateX(0);
}

.slide-leave-from {
  transform: translateX(0);
}

.slide-leave-to {
  transform: translateX(100%);
}
</style> -->