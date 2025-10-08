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
    <!-- fondo (⚠️ pointer-events-none para no bloquear clics) -->
    <div class="absolute inset-0 bg-background pointer-events-none" />

    <!-- 🧪 TEST CLICK fuera de la galería -->
    <div
      @click="console.log('✅ TEST CLICK detectado en la sección del hero')"
      class="bg-blue-100 p-4 text-center font-semibold text-blue-800 rounded mb-6 cursor-pointer"
    >
      TEST CLICK (haz clic aquí — debería mostrar un log)
    </div>

    <!-- contenedor -->
    <div class="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8">
      <!-- encabezado -->
      <div :class="['mx-auto space-y-2 text-center', headerMaxWidthClass]">
        <p v-if="block.content?.eyebrow" class="text-sm font-medium text-muted-foreground">
          {{ t(block.content.eyebrow) }}
        </p>

        <h2 class="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
          {{ t(block.content?.title) || 'Image Gallery' }}
        </h2>

        <p v-if="block.content?.subtitle" class="text-base sm:text-lg text-muted-foreground">
          {{ t(block.content.subtitle) }}
        </p>
      </div>

      <!-- GALERÍA -->
      <div :class="gridWrapperClass" class="mt-8">
        <!-- Fila superior -->
        <div class="grid grid-cols-1 sm:grid-cols-4 gap-4">
          <!-- Grande izquierda -->
          <div class="sm:col-span-2">
            <div
              class="aspect-square w-full overflow-hidden border border-border bg-muted cursor-pointer"
              @click="openLightbox(tiles[0].src, tiles[0].alt)"
            >
              <img
                :src="tiles[0].src"
                :alt="tiles[0].alt"
                class="w-full h-full object-cover !rounded-none select-none"
              />
            </div>
          </div>

          <!-- 4 pequeñas derecha -->
          <div class="sm:col-span-2 grid grid-cols-2 gap-4">
            <div
              v-for="(img, i) in tiles.slice(1, 5)"
              :key="'top-right-' + i"
              class="aspect-square w-full overflow-hidden border border-border bg-muted cursor-pointer"
              @click="openLightbox(img.src, img.alt)"
            >
              <img
                :src="img.src"
                :alt="img.alt"
                class="w-full h-full object-cover !rounded-none select-none"
              />
            </div>
          </div>
        </div>

        <!-- Fila inferior -->
        <div class="mt-4 grid grid-cols-1 sm:grid-cols-4 gap-4">
          <!-- 4 pequeñas izquierda -->
          <div class="sm:col-span-2 grid grid-cols-2 gap-4">
            <div
              v-for="(img, i) in tiles.slice(5, 9)"
              :key="'bottom-left-' + i"
              class="aspect-square w-full overflow-hidden border border-border bg-muted cursor-pointer"
              @click="openLightbox(img.src, img.alt)"
            >
              <img
                :src="img.src"
                :alt="img.alt"
                class="w-full h-full object-cover !rounded-none select-none"
              />
            </div>
          </div>

          <!-- Grande derecha -->
          <div class="sm:col-span-2">
            <div
              class="aspect-square w-full overflow-hidden border border-border bg-muted cursor-pointer"
              @click="openLightbox(tiles[9].src, tiles[9].alt)"
            >
              <img
                :src="tiles[9].src"
                :alt="tiles[9].alt"
                class="w-full h-full object-cover !rounded-none select-none"
              />
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 🟣 LIGHTBOX MODAL -->
    <transition name="fade">
      <div
        v-if="lightboxOpen"
        class="fixed inset-0 z-[9999] flex items-center justify-center bg-black/80 backdrop-blur-sm"
        @click.self="closeLightbox"
      >
        <button
          class="absolute top-6 right-6 text-white text-3xl leading-none hover:opacity-80"
          @click="closeLightbox"
        >
          ×
        </button>

        <img
          :src="lightboxImage.src"
          :alt="lightboxImage.alt"
          class="max-w-[90vw] max-h-[90vh] rounded-lg shadow-lg object-contain"
        />
      </div>
    </transition>
  </section>
</template>

<script setup>
import { computed, ref } from 'vue'

const props = defineProps({
  block: { type: Object, required: true },
  lang: { type: String, default: 'es' }
})

const t = (v) => (v ? (v[props.lang] || v.es || v.en || '') : '')

/* Normaliza/inyecta 10 imágenes */
const normalized = computed(() => {
  const input = props.block?.content?.images || []
  const toObj = (it, i) =>
    typeof it === 'string' ? { src: it, alt: `gallery image ${i + 1}` } : it
  const norm = input.map(toObj)
  const total = 10
  const fallback = Array.from(
    { length: Math.max(0, total - norm.length) },
    (_, i) => ({
      src: `https://picsum.photos/seed/gallery-${i + 1}/900/900`,
      alt: `gallery placeholder ${i + 1}`
    })
  )
  return [...norm, ...fallback].slice(0, total)
})

const tiles = computed(() => normalized.value)

/* helpers de espaciado */
const getPaddingClasses = (pt, pb) => {
  const c = []
  const map = { small: 8, medium: 12, large: 16, xlarge: 24, none: 0 }
  c.push(`pt-${map[pt] || 12}`)
  c.push(`pb-${map[pb] || 12}`)
  return c.join(' ')
}

const headerMaxWidthClass = computed(() => {
  const max = props.block?.style?.headerMaxWidth || 'sm'
  const map = {
    xs: 'max-w-xs',
    sm: 'max-w-sm',
    md: 'max-w-md',
    lg: 'max-w-lg',
    xl: 'max-w-xl',
    '2xl': 'max-w-2xl',
    '3xl': 'max-w-3xl'
  }
  return map[max] || 'max-w-sm'
})

const gridWrapperClass = computed(() => {
  const max = props.block?.style?.gridMaxWidth || '7xl'
  return `mx-auto max-w-${max}`
})

/* LIGHTBOX logic */
const lightboxOpen = ref(false)
const lightboxImage = ref({ src: '', alt: '' })

const openLightbox = (src, alt) => {
  console.log('🟣 Intentando abrir Lightbox:', src, alt)
  lightboxImage.value = { src, alt }
  lightboxOpen.value = true
}

const closeLightbox = () => {
  console.log('🔵 Lightbox cerrado')
  lightboxOpen.value = false
}
</script>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.25s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
