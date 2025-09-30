<template>
  <section
    :id="block.settings?.customId"
    :class="[
      'relative',
      block.settings?.customClass || '',
      paddingClasses,
      '!pt-0 !pb-0 h-[calc(100svh-64px)]',
      'mb-[-57px]'
    ]"
    :style="block.settings?.customStyle"
  >
    <!-- 👇 grid con menos separación entre texto e imagen -->
    <div class="grid grid-cols-1 lg:grid-cols-12 h-full gap-y-0 gap-x-4 sm:gap-x-6 lg:gap-x-8">
      <!-- Columna texto -->
      <div class="lg:col-span-6 flex items-center">
        <!-- padding para desplazar el texto un poco -->
        <div class="w-full">
          <div class="container mx-auto px-4 sm:px-6 lg:px-8">
            <div :class="['space-y-5', textAlignClass, headerMaxWidthClass, leftPaddingClasses]">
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
      </div>

      <!-- Columna imagen -->
      <div class="lg:col-span-6 h-full">
        <div class="relative w-full h-full overflow-hidden">
          <img
            :src="imageSrc"
            :alt="t(block.content?.image?.alt) || 'Hero image'"
            class="absolute inset-0 h-full w-full object-cover object-center"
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
  /** nuevo: padding común controlado por json (alias soportado) */
  paddingLeft?: 'none' | 'small' | 'medium' | 'large'
  paddingleft?: 'none' | 'small' | 'medium' | 'large'
  /** overrides opcionales por elemento */
  eyebrowClass?: string
  titleClass?: string
  subtitleClass?: string
  buttonsClass?: string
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
  settings?: { customId?: string; customClass?: string; customStyle?: string }
}

const props = defineProps<{ block: Block; lang?: string }>()
const lang = computed(() => props.lang || 'es')
const defaultBtnText = 'Button'
const t = (v?: Localized): string => (typeof v === 'string' ? v : (v?.[lang.value] || v?.es || v?.en || ''))

const padTop = { none: 'pt-0', small: 'pt-8', medium: 'pt-12', large: 'pt-16' } as const
const padBottom = { none: 'pb-0', small: 'pb-8', medium: 'pb-12', large: 'pb-16' } as const
const maxW = { '3xl': 'max-w-3xl', '4xl': 'max-w-4xl', '5xl': 'max-w-5xl', '6xl': 'max-w-6xl', '7xl': 'max-w-7xl' } as const

const paddingClasses = computed(() => `${padTop[props.block?.style?.paddingTop || 'large']} ${padBottom[props.block?.style?.paddingBottom || 'large']}`)
const textAlignClass = computed(() => {
  const tAlign = props.block?.style?.textAlignment || 'left'
  return tAlign === 'center' ? 'text-center' : tAlign === 'right' ? 'text-right' : 'text-left'
})
const headerMaxWidthClass = computed(() => `mx-auto ${maxW[props.block?.style?.gridMaxWidth || '6xl']}`)

const buttons = computed<ButtonItem[]>(() => props.block?.content?.buttons || [])
const imageSrc = computed(() => props.block?.content?.image?.src || 'https://picsum.photos/800/600')
const isExternal = (url?: string) => !!url && /^(https?:)?\/\//i.test(url)


const padLeft = {
  none: '',
  small: 'pl-4 sm:pl-6',
  medium: 'pl-6 sm:pl-8',
  large: 'pl-4 sm:pl-6 lg:pl-8 xl:pl-12'
} as const
const leftPaddingClasses = computed(() => {
  const key = (props.block?.style?.paddingLeft || props.block?.style?.paddingleft || 'none') as keyof typeof padLeft
  return padLeft[key]
})
</script>
