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
      <div class="absolute inset-0 bg-background" />
  
      <div class="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8">
        <div
          :class="[
            'mx-auto space-y-2 text-center',
            headerMaxWidthClass
          ]"
        >
          <p
            v-if="block.content?.eyebrow"
            class="text-sm font-medium text-muted-foreground"
          >
            {{ getLocalizedContent(block.content.eyebrow) }}
          </p>
  
          <h2
            class="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-foreground"
          >
            {{ getLocalizedContent(block.content?.title) }}
          </h2>
  
          <p
            v-if="block.content?.subtitle"
            class="text-base sm:text-lg text-muted-foreground"
          >
            {{ getLocalizedContent(block.content.subtitle) }}
          </p>
        </div>
  
        <div :class="gridWrapperClass" class="mt-8">
          <!-- auto-rows-fr = todas las filas con la misma altura -->
          <div :class="gridColsClass" class="gap-12 items-stretch auto-rows-fr">
            <article
              v-for="(item, idx) in visibleItems"
              :key="idx"
              class="flex flex-col h-full rounded-none border border-black bg-white text-foreground"
            >
              <!-- imagen -->
              <div class="aspect-[4/3] w-full overflow-hidden">
                <img
                  class="w-full h-full object-cover"
                  :src="`https://picsum.photos/seed/${idx}/600/400`"
                  alt="project image"
                />
              </div>
  
              <!-- contenido -->
              <div class="p-6 border-t border-foreground/10 flex flex-col flex-1">
                <h3 class="text-lg sm:text-xl font-semibold tracking-tight">
                  {{ getLocalizedContent(item.title) }}
                </h3>
  
                <p
                  v-if="item.description"
                  class="mt-3 text-sm text-muted-foreground"
                >
                  {{ getLocalizedContent(item.description) }}
                </p>
  
                <!-- enlace abajo siempre -->
                <div class="mt-auto pt-8">
                  <NuxtLink
                    :to="item.link || '#'"
                    class="inline-flex items-center gap-1 text-primary hover:underline"
                  >
                    {{ getLocalizedContent(item.linkText) || defaultLinkText }}
                    <Icon name="mdi:chevron-right" class="w-4 h-4" />
                  </NuxtLink>
                </div>
              </div>
            </article>
          </div>
  
          <div v-if="showViewAll" class="mt-8 pt-8 flex justify-center">
            <Button
              variant="default"
              size="lg"
              class="h-10 px-5 text-sm font-medium rounded-none"
              @click="revealAll"
            >
              {{ getLocalizedContent(block.content?.viewAllText) || 'View all' }}
            </Button>
          </div>
        </div>
      </div>
    </section>
  </template>
  
  <script setup>
  import { Button } from '~/components/ui/button'
  import { computed, ref, watch } from 'vue'
  
  const props = defineProps({
    block: { type: Object, required: true },
    lang: { type: String, default: 'es' }
  })
  
  const defaultLinkText = 'View project'
  
  const items = computed(() => props.block?.content?.items || [])
  const initialCount = computed(() => Number(props.block?.style?.itemsPerPage) || 3)
  const visibleCount = ref(initialCount.value)
  
  watch([items, initialCount], () => {
    visibleCount.value = initialCount.value
  })
  
  const visibleItems = computed(() => items.value.slice(0, visibleCount.value))
  
  const showViewAll = computed(
    () =>
      items.value.length > visibleCount.value &&
      (props.block?.style?.enableViewAll ?? true)
  )
  
  const revealAll = () => {
    visibleCount.value = items.value.length
  }
  
  const getLocalizedContent = (content) => {
    if (!content) return ''
    return content[props.lang] || content.es || content.en || ''
  }
  
  const getPaddingClasses = (paddingTop, paddingBottom) => {
    const classes = []
    if (paddingTop === 'small') classes.push('pt-8')
    else if (paddingTop === 'medium') classes.push('pt-12')
    else if (paddingTop === 'large') classes.push('pt-16')
    else if (paddingTop === 'none') classes.push('pt-0')
  
    if (paddingBottom === 'small') classes.push('pb-8')
    else if (paddingBottom === 'medium') classes.push('pb-12')
    else if (paddingBottom === 'large') classes.push('pb-16')
    else if (paddingBottom === 'none') classes.push('pb-0')
  
    return classes.join(' ')
  }
  
  const headerMaxWidthClass = computed(() => {
    const max = props.block?.style?.headerMaxWidth || '3xl'
    return `max-w-${max}`
  })
  
  const gridWrapperClass = computed(() => {
    const max = props.block?.style?.gridMaxWidth || '7xl'
    return `mx-auto max-w-${max}`
  })
  
  const gridColsClass = computed(() => {
    const cols = Number(props.block?.style?.columns) || 3
    const safe = Math.min(Math.max(cols, 1), 4)
    const map = {
      1: 'grid grid-cols-1',
      2: 'grid grid-cols-1 sm:grid-cols-2',
      3: 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
      4: 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
    }
    return map[safe]
  })
  </script>
  
  <style scoped>
  .transition-all {
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  }
  </style>
  