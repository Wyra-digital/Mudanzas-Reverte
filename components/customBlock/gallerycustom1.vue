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
    <!-- fondo -->
    <div class="absolute inset-0 bg-background" />

    <!-- contenedor -->
    <div class="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8">
      <!-- encabezado -->
      <div :class="['mx-auto space-y-2 text-center', headerMaxWidthClass]">
        <!-- tagline -->
        <p v-if="block.content?.eyebrow" class="text-sm font-medium text-muted-foreground">
          {{ t(block.content.eyebrow) }}
        </p>

        <!-- título -->
        <h2 class="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
          {{ t(block.content?.title) || 'Image Gallery' }}
        </h2>

        <!-- subtítulo -->
        <p v-if="block.content?.subtitle" class="text-base sm:text-lg text-muted-foreground">
          {{ t(block.content.subtitle) }}
        </p>
      </div>

      <!-- FILA SUPERIOR: grande izq + 4 pequeñas dcha -->
      <div :class="gridWrapperClass" class="mt-8">
        <div class="grid grid-cols-1 sm:grid-cols-4 gap-4">
          <!-- Grande izquierda -->
          <div class="sm:col-span-2">
            <div class="aspect-square w-full overflow-hidden border border-border bg-muted">
              <img :src="tiles[0].src" :alt="tiles[0].alt" class="w-full h-full object-cover !rounded-none select-none" />
            </div>
          </div>

          <!-- 4 pequeñas derecha (2x2) -->
          <div class="sm:col-span-2 grid grid-cols-2 gap-4">
            <div
              v-for="(img, i) in tiles.slice(1, 5)"
              :key="'top-right-' + i"
              class="aspect-square w-full overflow-hidden border border-border bg-muted"
            >
              <img :src="img.src" :alt="img.alt" class="w-full h-full object-cover !rounded-none select-none" />
            </div>
          </div>
        </div>

        <!-- FILA INFERIOR: 4 pequeñas izq + grande dcha -->
        <div class="mt-4 grid grid-cols-1 sm:grid-cols-4 gap-4">
          <!-- 4 pequeñas izquierda (2x2) -->
          <div class="sm:col-span-2 grid grid-cols-2 gap-4">
            <div
              v-for="(img, i) in tiles.slice(5, 9)"
              :key="'bottom-left-' + i"
              class="aspect-square w-full overflow-hidden border border-border bg-muted"
            >
              <img :src="img.src" :alt="img.alt" class="w-full h-full object-cover !rounded-none select-none" />
            </div>
          </div>

          <!-- Grande derecha -->
          <div class="sm:col-span-2">
            <div class="aspect-square w-full overflow-hidden border border-border bg-muted">
              <img :src="tiles[9].src" :alt="tiles[9].alt" class="w-full h-full object-cover !rounded-none select-none" />
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  block: { type: Object, required: true },
  lang: { type: String, default: 'es' }
})

const t = (v) => (v ? (v[props.lang] || v.es || v.en || '') : '')

/* Normaliza/inyecta 10 imágenes */
const normalized = computed(() => {
  const input = props.block?.content?.images || []
  const toObj = (it, i) => (typeof it === 'string' ? { src: it, alt: `gallery image ${i + 1}` } : it)
  const norm = input.map(toObj)
  const total = 10
  const fallback = Array.from({ length: Math.max(0, total - norm.length) }, (_, i) => ({
    src: `https://picsum.photos/seed/gallery-${i + 1}/900/900`,
    alt: `gallery placeholder ${i + 1}`
  }))
  return [...norm, ...fallback].slice(0, total)
})

/* Orden exacto: [Grande, 4 pequeñas, 4 pequeñas, Grande] */
const tiles = computed(() => normalized.value)

/* helpers de espaciado/anchos coherentes con tus bloques */
const getPaddingClasses = (pt, pb) => {
  const c = []
  if (pt === 'small') c.push('pt-8')
  else if (pt === 'medium') c.push('pt-12')
  else if (pt === 'large') c.push('pt-16')
  else if (pt === 'xlarge') c.push('pt-24')
  else if (pt === 'none') c.push('pt-0')
  else c.push('pt-12')

  if (pb === 'small') c.push('pb-8')
  else if (pb === 'medium') c.push('pb-12')
  else if (pb === 'large') c.push('pb-16')
  else if (pb === 'xlarge') c.push('pb-24')
  else if (pb === 'none') c.push('pb-0')
  else c.push('pb-12')

  return c.join(' ')
}

const headerMaxWidthClass = computed(() => {
  const max = props.block?.style?.headerMaxWidth || 'sm'
  const map = { xs: 'max-w-xs', sm: 'max-w-sm', md: 'max-w-md', lg: 'max-w-lg', xl: 'max-w-xl', '2xl': 'max-w-2xl', '3xl': 'max-w-3xl' }
  return map[max] || 'max-w-sm'
})

const gridWrapperClass = computed(() => {
  const max = props.block?.style?.gridMaxWidth || '7xl'
  return `mx-auto max-w-${max}`
})
</script>
