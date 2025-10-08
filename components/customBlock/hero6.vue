<template>
  <section
    :id="block.settings?.customId"
    :class="['relative isolate overflow-hidden', 'm-0 p-0', block.settings?.customClass || '']"
    :style="sectionStyle"
  >
    <div class="grid grid-cols-1 lg:grid-cols-2 min-h-[inherit] h-full">
      
      <!-- IZQUIERDA: TEXTO -->
      <div class="min-h-[inherit]">
        <div class="container mx-auto px-4 sm:px-6 lg:px-8 h-full">
          <div class="relative h-full">
            <!-- top-[38%] lo coloca un poco por encima del centro -->
            <div
              class="max-w-3xl lg:pr-12 xl:pr-16 py-12 sm:py-16 lg:py-0 
                     lg:absolute lg:top-[38%] lg:left-0 lg:right-0 
                     lg:ml-24 xl:ml-32"
            >
              <p v-if="block.content?.eyebrow" class="text-sm font-medium text-muted-foreground">
                {{ t(block.content.eyebrow) }}
              </p>

              <h1 v-if="block.content?.title" class="text-4xl font-bold tracking-tight sm:text-5xl">
                {{ t(block.content.title) }}
              </h1>

              <p v-if="block.content?.subtitle" class="text-base text-muted-foreground max-w-prose mt-4">
                {{ t(block.content.subtitle) }}
              </p>

              <div class="flex flex-wrap gap-3 mt-6">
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
      </div>

      <!-- DERECHA: IMAGEN -->
      <div class="min-h-[inherit]">
        <div class="relative w-full h-64 sm:h-80 lg:h-full overflow-hidden">
          <img
            :src="imageSrc"
            :alt="t(block.content?.image?.alt) || 'Hero image'"
            class="absolute inset-0 w-full h-full object-cover object-center !rounded-none"
            loading="lazy"
          />
        </div>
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
const t = (v?: Localized): string =>
  typeof v === 'string' ? v : (v?.[lang.value] || v?.es || v?.en || '')

const maxW = { '3xl':'max-w-3xl','4xl':'max-w-4xl','5xl':'max-w-5xl','6xl':'max-w-6xl','7xl':'max-w-7xl' } as const

const textAlignClass = computed(() => {
  const tAlign = props.block?.style?.textAlignment || 'left'
  return tAlign === 'center' ? 'text-center' : tAlign === 'right' ? 'text-right' : 'text-left'
})
const headerMaxWidthClass = computed(() => `mx-auto ${maxW[props.block?.style?.gridMaxWidth || '6xl']}`)
const buttons = computed<ButtonItem[]>(() => props.block?.content?.buttons || [])
const imageSrc = computed(() => props.block?.content?.image?.src || 'https://picsum.photos/1600/900')
const isExternal = (url?: string) => !!url && /^(https?:)?\/\//i.test(url)

const sectionMinHeight = computed(() => `${props.block?.style?.minHeight || 520}px`)
const sectionStyle = computed(() => {
  const base = typeof props.block?.settings?.customStyle === 'object'
    ? (props.block?.settings?.customStyle as Record<string, any>) : {}
  return props.block?.style?.fullHeight
    ? { ...base, height: 'calc(100svh - 64px)' }
    : { ...base, minHeight: sectionMinHeight.value }
})
</script>

<style scoped>
/* Ajusta aquí el padding real del container en desktop:
   si usas lg:px-8 => 2rem; lg:px-10 => 2.5rem; lg:px-12 => 3rem */
:root { --container-pr: 2rem; }

/* En escritorio, empujamos la imagen hasta el borde del viewport */
@media (min-width: 1024px) {
  .image-bleed-wrapper { 
    /* Lleva el borde derecho de la imagen al borde de la pantalla */
    margin-right: calc(50% - 50vw + var(--container-pr));
  }
}
</style>
