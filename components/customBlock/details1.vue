<template>
  <section
    :id="block?.settings?.customId"
    :style="block?.settings?.customStyle"
    :class="[
      'w-full text-foreground',
      block?.settings?.customClass || '',
      { 'pt-0':  block?.style?.paddingTop === 'none',
        'pt-6':  block?.style?.paddingTop === 'small',
        'pt-12': block?.style?.paddingTop === 'medium',
        'pt-16': block?.style?.paddingTop === 'large' },
      { 'pb-0':  block?.style?.paddingBottom === 'none',
        'pb-6':  block?.style?.paddingBottom === 'small',
        'pb-12': block?.style?.paddingBottom === 'medium',
        'pb-16': block?.style?.paddingBottom === 'large' }
    ]"
  >
    <div class="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <!-- 2 columnas: izq título / dcha texto+lista -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-y-10 lg:gap-x-16 items-start">

        <!-- IZQUIERDA: título con ancho para 2 líneas -->
        <div class="lg:max-w-[48ch] xl:max-w-[56ch]">
          <h2 class="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight tracking-tight [text-wrap:balance]">
            {{ t(block?.content?.title) }}
          </h2>
        </div>


        <div class="min-w-0 lg:min-w-[50ch]">
          <!-- Párrafos -->
          <div class="space-y-5 text-[15px] leading-7 text-muted-foreground break-words">
            <p v-for="(p, i) in paragraphs" :key="i">{{ p }}</p>
          </div>

          <!-- Lista con líneas finas -->
          <ul class="mt-12 border-t border-border/60 divide-y divide-border/60">
            <li
              v-for="(item, idx) in (block?.content?.items || [])"
              :key="idx"
              class="flex items-center justify-between py-4"
            >
              <span class="font-semibold text-foreground">{{ t(item?.label) }}</span>
              <span class="text-sm text-muted-foreground">{{ t(item?.value) }}</span>
            </li>
          </ul>
        </div>

      </div>
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({ block: { type: Object, required: true } })

const t = (obj) => (obj?.es || obj?.en || obj || '')

const paragraphs = computed(() => {
  const raw = t(props.block?.content?.text) || t(props.block?.content?.description) || ''
  return raw.split('\n').map(s => s.trim()).filter(Boolean)
})
</script>
