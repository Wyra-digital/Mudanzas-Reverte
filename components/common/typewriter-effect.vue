<template>
  <div
    :class="cn(
      'font-bold text-center',
      className
    )"
  >
    <span v-html="displayText"></span>
    <span
      :class="cn(
        'inline-block rounded-sm w-[3px] bg-foreground',
        cursorClassName
      )"
      :style="{ 
        opacity: cursorOpacity,
        height: '1em'
      }"
    ></span>
  </div>
</template>

<script setup>
import { ref, onMounted, computed, watch } from 'vue'
import { cn } from '~/lib/utils'

// Props
const props = defineProps({
  words: {
    type: Array,
    required: true,
    default: () => []
  },
  className: {
    type: String,
    default: ''
  },
  cursorClassName: {
    type: String,
    default: ''
  }
})

// Reactive refs
const displayText = ref('')
const cursorOpacity = ref(0)
const isAnimating = ref(false)

// Computed - Crear el texto completo con espacios
const fullText = computed(() => {
  return props.words.map(word => word.text).join(' ')
})

// Animation function
const startAnimation = () => {
  if (isAnimating.value) return
  
  isAnimating.value = true
  displayText.value = ''
  
  const text = fullText.value
  let currentIndex = 0
  
  const typeNextChar = () => {
    if (currentIndex < text.length) {
      displayText.value = text.substring(0, currentIndex + 1)
      currentIndex++
      setTimeout(typeNextChar, 100)
    } else {
      isAnimating.value = false
    }
  }
  
  setTimeout(typeNextChar, 500)
}

// Watch for changes in words and restart animation
watch(() => props.words, () => {
  if (!isAnimating.value) {
    startAnimation()
  }
}, { immediate: true })

// Cursor animation
onMounted(() => {
  const animateCursor = () => {
    cursorOpacity.value = cursorOpacity.value === 0 ? 1 : 0
  }
  
  setInterval(animateCursor, 800)
})
</script>

<style scoped>
/* Smooth transitions */
span {
  transition: opacity 0.3s ease-in-out;
}
</style>
