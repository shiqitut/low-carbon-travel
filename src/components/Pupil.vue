<template>
  <div class="eye">
    <div class="pupil" :style="pupilStyle" />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(defineProps<{
  size: number
  maxDistance: number
  pupilColor: string
  forceLookX?: number
  forceLookY?: number
}>(), {
  forceLookX: undefined,
  forceLookY: undefined,
})

const pupilStyle = computed(() => ({
  width: props.size + 'px',
  height: props.size + 'px',
  backgroundColor: props.pupilColor,
  borderRadius: '50%',
  position: 'absolute' as const,
  left: '50%',
  top: '50%',
  transform: `translate(${props.forceLookX || 0}px, ${props.forceLookY || 0}px) translate(-50%, -50%)`,
  transition: 'transform 0.2s ease-out',
}))
</script>

<style scoped>
.eye { position: relative; width: 20px; height: 20px; }
.pupil {}
</style>