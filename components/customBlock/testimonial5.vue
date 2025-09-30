<template>
  <section
    :id="block.settings?.customId"
    :class="[
      'relative overflow-hidden',
      block.settings?.customClass || '',
      paddingClasses
    ]"
    :style="block.settings?.customStyle"
  >
    <!-- fondo -->
    <div class="absolute inset-0 bg-background" />

    <!-- contenedor -->
    <div class="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8">
      <!-- encabezado -->
      <div class="mx-auto max-w-2xl text-center space-y-2">
        <!-- tagline -->
        <p v-if="block.content?.eyebrow" class="text-sm font-medium text-muted-foreground">
          {{ t(block.content.eyebrow) }}
        </p>
        <!-- título con mismo tamaño que el resto -->
        <h2 class="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
          {{ t(block.content?.title) || 'Customer testimonials' }}
        </h2>
        <p v-if="block.content?.subtitle" class="text-base sm:text-lg text-muted-foreground">
          {{ t(block.content.subtitle) }}
        </p>
      </div>

      <!-- grid -->
      <div class="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
        <article
          v-for="(item, i) in items"
          :key="i"
          :class="[
            // h-full + flex para igualar altura y anclar el bloque de persona abajo
            'h-full border border-border bg-card text-card-foreground p-6 rounded-none flex flex-col',
            staggerClass(i)
          ]"
        >
          <!-- rating -->
          <div class="flex items-center gap-1 text-foreground">
            <Icon
              v-for="n in 5"
              :key="n"
              :name="n <= (item.rating || 5) ? 'mdi:star' : 'mdi:star-outline'"
              class="w-5 h-5"
            />
          </div>

          <!-- quote (flex-1 para ocupar el alto disponible y empujar el footer) -->
          <p class="mt-4 text-sm leading-relaxed flex-1">
            “{{ t(item.quote) || 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique. Duis cursus, mi quis viverra ornare.' }}”
          </p>

          <!-- persona (footer fijo abajo) -->
          <div class="mt-6 flex items-center gap-4">
            <div class="w-10 h-10 rounded-full bg-muted border border-border flex items-center justify-center shrink-0">
              <Icon name="mdi:account" class="w-5 h-5 text-muted-foreground" />
            </div>
            <div class="leading-tight">
              <div class="text-sm font-semibold">
                {{ t(item.name) || 'Name Surname' }}
              </div>
              <div class="text-xs text-muted-foreground">
                {{ t(item.role) || 'Position, Company name' }}
              </div>
            </div>
          </div>
        </article>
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

const t = (obj) => (obj ? (obj[props.lang] || obj.es || obj.en || '') : '')

const items = computed(() => {
  const list = props.block?.content?.items || []
  if (list.length) return list
  return Array.from({ length: 6 }, () => ({
    rating: 5,
    quote: { es: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique. Duis cursus, mi quis viverra ornare.' },
    name: { es: 'Name Surname' },
    role: { es: 'Position, Company name' }
  }))
})

const paddingClasses = computed(() => {
  const pt = props.block?.style?.paddingTop
  const pb = props.block?.style?.paddingBottom
  const map = { none: 'pt-0', small: 'pt-8', medium: 'pt-12', large: 'pt-16', xlarge: 'pt-24' }
  const mapB = { none: 'pb-0', small: 'pb-8', medium: 'pb-12', large: 'pb-16', xlarge: 'pb-24' }
  return `${map[pt] || 'pt-16'} ${mapB[pb] || 'pb-16'}`
})

/* stagger alterno para mantener el efecto “descuadre” */
const staggerClass = (i) => {
  const cls = [
    'md:translate-y-0',
    'md:translate-y-6',
    'md:translate-y-0',
    'md:-translate-y-6',
    'md:translate-y-0',
    'md:-translate-y-6'
  ]
  return cls[i % cls.length]
}
</script>
