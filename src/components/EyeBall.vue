<template>
  <div class="eye" :style="eyeStyle">
    <div class="pupil" :style="pupilStyle" />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(defineProps<{
  size: number
  pupilSize: number
  maxDistance: number
  eyeColor: string
  pupilColor: string
  isBlinking?: boolean
  forceLookX?: number
  forceLookY?: number
}>(), {
  isBlinking: false,
  forceLookX: undefined,
  forceLookY: undefined,
})

const eyeStyle = computed(() => ({
  width: props.size + 'px',
  height: props.size + 'px',
  backgroundColor: props.eyeColor,
  borderRadius: '50%',
  position: 'relative' as const,
  overflow: 'hidden' as const,
  transform: props.isBlinking ? 'scaleY(0.1)' : 'scaleY(1)',
  transition: 'transform 0.1s ease-out',
}))

const pupilStyle = computed(() => ({
  width: props.pupilSize + 'px',
  height: props.pupilSize + 'px',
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
.eye {}
.pupil {}
</style>