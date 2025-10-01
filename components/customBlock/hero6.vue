<template>
  <section
    :id="block.settings?.customId"
    :class="[
      'relative overflow-hidden isolate', // evita colapsos de margen
      '!pt-0 !pb-0 !mt-0',
      block.settings?.customClass || ''
    ]"
    :style="sectionStyle"
  >
    <!-- IMAGEN FULL-BLEED pegada arriba y derecha -->
    <div
      class="pointer-events-none absolute inset-y-0 right-0 left-0 lg:left-1/2"
      aria-hidden="true"
    >
      <img
        :src="imageSrc"
        :alt="t(block.content?.image?.alt) || 'Hero image'"
        class="w-full h-full object-cover object-center !rounded-none"
        loading="lazy"
      />
    </div>

    <!-- CONTENIDO: alineado al container, sin solaparse con la imagen -->
    <div class="relative container mx-auto px-4 sm:px-6 lg:px-8 h-full min-h-[inherit]">
      <div class="grid grid-cols-1 lg:grid-cols-12 h-full min-h-[inherit] items-stretch lg:gap-x-8">
        
        <!-- Columna texto (izquierda), centrado vertical -->
        <div class="lg:col-span-6 flex flex-col justify-center min-h-[inherit]">
          <div class="w-full py-8 sm:py-12 lg:py-16">
            <div :class="['space-y-5', textAlignClass, headerMaxWidthClass]">
              <p v-if="block.content?.eyebrow" class="text-sm font-medium text-muted-foreground">
                {{ t(block.content.eyebrow) }}
              </p>

              <h1 v-if="block.content?.title" class="text-4xl font-bold tracking-tight sm:text-5xl">
                {{ t(block.content.title) }}
              </h1>

              <p v-if="block.content?.subtitle" class="text-base text-muted-foreground max-w-prose">
                {{ t(block.content.subtitle) }}
              </p>

              <div class="flex flex-wrap gap-3">
                <template v-for="(btn, i) in buttons" :key="i">
                  <component
                    :is="isExternal(btn.link) ? 'a' : NuxtLink"
                    :href="isExternal(btn.link) ? btn.link : undefined"
                    :to="!isExternal(btn.link) ? (btn.link || '#') : undefined"
                    :target="isExternal(btn.link) ? '_blank' : undefined"
                    :rel="isExternal(btn.link) ? 'noopener noreferrer' : undefined"
                  >
                    <Button :variant="btn.style === 'secondary' ? 'secondary' : 'default'">
                      {{ t(btn.text) || defaultBtnText }}
                    </Button>
                  </component>
                </template>
              </div>
            </div>
          </div>
        </div>

        <!-- Columna “vacía” para reservar la mitad derecha en desktop -->
        <div class="hidden lg:block lg:col-span-6"></div>
      </div>
    </div>
  </section>
</template>



<script setup lang="ts">
import { computed } from 'vue'
import { NuxtLink } from '#components'
import { Button } from '~/components/ui/button'

type Localized = string | Record<string, string>
type ButtonItem = { text?: Localized; link?: string; style?: 'primary' | 'secondary' }
type BlockStyle = {
  paddingTop?: 'none' | 'small' | 'medium' | 'large'
  paddingBottom?: 'none' | 'small' | 'medium' | 'large'
  textAlignment?: 'left' | 'center' | 'right'
  gridMaxWidth?: '3xl' | '4xl' | '5xl' | '6xl' | '7xl'
  fullHeight?: boolean
  minHeight?: number
}
type Block = {
  content?: {
    eyebrow?: Localized
    title?: Localized
    subtitle?: Localized
    buttons?: ButtonItem[]
    image?: { src?: string; alt?: Localized }
  }
  style?: BlockStyle
  settings?: { customId?: string; customClass?: string; customStyle?: string | Record<string, any> }
}

const props = defineProps<{ block: Block; lang?: string }>()
const lang = computed(() => props.lang || 'es')
const defaultBtnText = 'Button'
const t = (v?: Localized): string => (typeof v === 'string' ? v : (v?.[lang.value] || v?.es || v?.en || ''))

const maxW = { '3xl': 'max-w-3xl', '4xl': 'max-w-4xl', '5xl': 'max-w-5xl', '6xl': 'max-w-6xl', '7xl': 'max-w-7xl' } as const

const textAlignClass = computed(() => {
  const tAlign = props.block?.style?.textAlignment || 'left'
  return tAlign === 'center' ? 'text-center' : tAlign === 'right' ? 'text-right' : 'text-left'
})
const headerMaxWidthClass = computed(() => `mx-auto ${maxW[props.block?.style?.gridMaxWidth || '6xl']}`)
const buttons = computed<ButtonItem[]>(() => props.block?.content?.buttons || [])
const imageSrc = computed(() => props.block?.content?.image?.src || 'https://picsum.photos/1600/900')
const isExternal = (url?: string) => !!url && /^(https?:)?\/\//i.test(url)

// Altura del hero (sin padding vertical del section)
const sectionMinHeight = computed(() => `${props.block?.style?.minHeight || 520}px`)
const sectionStyle = computed(() => {
  const base =
    typeof props.block?.settings?.customStyle === 'object'
      ? (props.block?.settings?.customStyle as Record<string, any>)
      : {}
  return props.block?.style?.fullHeight
    ? { ...base, height: 'calc(100svh - 64px)' } // ocupa viewport si quieres
    : { ...base, minHeight: sectionMinHeight.value }
})
</script>
