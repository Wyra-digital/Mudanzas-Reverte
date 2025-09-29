<template>
  <section 
    :id="block.settings?.customId" 
    :class="[
      'relative overflow-hidden',
      block.settings?.customClass || '',
      getPaddingClasses(block.style?.paddingTop, block.style?.paddingBottom)
    ]"
    :style="block.settings?.customStyle"
  >
    <!-- Background -->
    <div class="absolute inset-0 bg-muted"/>
    
    <!-- Content Container -->
    <div class="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-center min-h-screen">
        
        <!-- Main Content Container -->
        <div 
          :class="[
            'mx-auto text-center space-y-12',
            getAlignmentClasses(block.style?.horizontalAlignment, block.style?.textAlignment)
          ]"
        >
          <!-- Title with Typewriter Effect -->
          <div class="space-y-6">
            <TypewriterEffect
              :words="getTitleWords()"
              class="text-4xl sm:text-5xl lg:text-6xl xl:text-[10rem] font-bold leading-tight tracking-tight"
            />
            
            <!-- Subtitle -->
            <p 
              class="text-lg sm:text-xl lg:text-2xl text-muted-foreground leading-relaxed mx-auto font-normal"
              :style="{ color: block.style?.foreground?.color || '#000000' }"
            >
              {{ getLocalizedContent(block.content?.subtitle) }}
            </p>
          </div>

          <!-- Buttons -->
          <div v-if="block.content?.buttons && block.content.buttons.length > 0" class="flex flex-col sm:flex-row gap-4 justify-center">
            <template v-for="(button, index) in block.content.buttons" :key="index">
              <Button
                :as-child="true"
                :variant="button.style === 'primary' ? 'default' : 'outline'"
                :size="'lg'"
                class="h-12 px-8 text-base font-medium"
              >
                <NuxtLink :to="button.link">
                  <Icon 
                    v-if="button.icon" 
                    :name="button.icon" 
                    class="w-5 h-5 mr-2"
                  />
                  {{ getLocalizedContent(button.text) }}
                </NuxtLink>
              </Button>
            </template>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import TypewriterEffect from '~/components/common/typewriter-effect.vue'
import { Button } from '~/components/ui/button'

// Props
const props = defineProps({
  block: {
    type: Object,
    required: true
  },
  lang: {
    type: String,
    default: 'es'
  }
})

// Función para obtener contenido localizado
const getLocalizedContent = (content) => {
  if (!content) return ''
  return content[props.lang] || content.es || content.en || ''
}

// Función para obtener clases de padding
const getPaddingClasses = (paddingTop, paddingBottom) => {
  const classes = []
  
  if (paddingTop === 'small') classes.push('pt-8')
  else if (paddingTop === 'medium') classes.push('pt-16')
  else if (paddingTop === 'large') classes.push('pt-24')
  else if (paddingTop === 'none') classes.push('pt-0')
  
  if (paddingBottom === 'small') classes.push('pb-8')
  else if (paddingBottom === 'medium') classes.push('pb-16')
  else if (paddingBottom === 'large') classes.push('pb-24')
  else if (paddingBottom === 'none') classes.push('pb-0')
  
  return classes.join(' ')
}

// Función para obtener clases de alineación
const getAlignmentClasses = (horizontalAlignment, textAlignment) => {
  const classes = []
  
  if (horizontalAlignment === 'center') classes.push('text-center mx-auto')
  else if (horizontalAlignment === 'right') classes.push('text-right ml-auto')
  
  if (textAlignment === 'center') classes.push('text-center')
  else if (textAlignment === 'right') classes.push('text-right')
  else classes.push('text-left')
  
  return classes.join(' ')
}

// Función para obtener las palabras del título
const getTitleWords = () => {
  const title = getLocalizedContent(props.block.content?.title)
  if (!title) return []
  const words = title.split(' ').map(word => ({ text: word, className: 'text-foreground' }))
  return words
}
</script>

<style scoped>
/* Animaciones suaves */
.transition-all {
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

/* Responsive adjustments */
@media (max-width: 1024px) {
  .min-h-screen {
    min-height: 80vh;
  }
}

@media (max-width: 768px) {
  .min-h-screen {
    min-height: 70vh;
  }
}
</style>