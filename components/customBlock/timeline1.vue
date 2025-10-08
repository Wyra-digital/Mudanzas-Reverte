<template>
  <section
    :id="block.settings?.customId"
    :class="['relative overflow-hidden', block.settings?.customClass || '', paddingClasses]"
    :style="block.settings?.customStyle"
  >
    <div class="absolute inset-0 bg-background" />

    <div class="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8">
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-4 items-start">
        <!-- Columna izquierda: heading -->
        <div>
          <div :class="['space-y-4', headerMaxWidthClass, textAlignClass, 'max-w-xl']">
            <p v-if="block.content?.eyebrow" class="text-sm font-medium text-muted-foreground">
              {{ t(block.content.eyebrow) }}
            </p>
            <h2 v-if="block.content?.title" class="text-3xl sm:text-4xl font-bold tracking-tight">
              {{ t(block.content.title) }}
            </h2>
            <p v-if="block.content?.subtitle" class="text-base text-muted-foreground">
              {{ t(block.content.subtitle) }}
            </p>

            <div v-if="buttons.length" class="flex flex-wrap gap-3 pt-2">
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

        <!-- Columna derecha: timeline -->
        <div>
          <ol class="relative">
            <!-- Línea vertical solo en desktop -->
            <span
              class="pointer-events-none absolute left-8 top-0 bottom-0 hidden sm:block w-px bg-border"
              aria-hidden="true"
            ></span>

            <!-- Items -->
            <li v-for="(item, idx) in items" :key="idx" class="relative py-5 sm:py-6">
              <!-- Contenedor responsive -->
              <div class="flex items-start gap-4 sm:block sm:pl-20">
                <!-- Icono / círculo -->
                <div
                  class="flex-shrink-0 h-16 w-16 rounded-full bg-card border border-border overflow-hidden
                         flex items-center justify-center
                         sm:absolute sm:left-0 sm:top-0"
                >
                  <img
                    v-if="item.logo?.src"
                    :src="item.logo.src"
                    :alt="t(item.logo.alt)"
                    class="object-contain"
                    style="width:40px;height:40px"
                    loading="lazy"
                  />
                  <Icon
                    v-else-if="item.icon"
                    :name="item.icon"
                    size="48"
                    class="text-primary"
                    aria-hidden="true"
                  />
                  <span v-else class="h-3 w-3 rounded-full bg-foreground" aria-hidden="true"></span>
                </div>

                <!-- Texto -->
                <div class="sm:ml-24"> <!-- 👈 mayor separación en PC -->
                  <h3 class="text-base font-semibold">{{ t(item.title) }}</h3>
                  <p
                    v-if="item.description"
                    class="mt-1 text-sm text-muted-foreground leading-relaxed"
                  >
                    {{ t(item.description) }}
                  </p>
                </div>
              </div>
            </li>
          </ol>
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

type TimelineItem = {
  title?: Localized
  description?: Localized
  icon?: string
  logo?: { src?: string; alt?: Localized }
}

type BlockStyle = {
  paddingTop?: 'none' | 'small' | 'medium' | 'large'
  paddingBottom?: 'none' | 'small' | 'medium' | 'large'
  textAlignment?: 'left' | 'center' | 'right'
  gridMaxWidth?: '3xl' | '4xl' | '5xl' | '6xl' | '7xl'
}

type Block = {
  content?: {
    eyebrow?: Localized
    title?: Localized
    subtitle?: Localized
    buttons?: ButtonItem[]
    items?: TimelineItem[]
  }
  style?: BlockStyle
  settings?: { customId?: string; customClass?: string; customStyle?: string }
}

const props = defineProps<{ block: Block; lang?: string }>()
const lang = computed(() => props.lang || 'es')
const defaultBtnText = 'Button'

const t = (v?: Localized): string =>
  typeof v === 'string' ? v : v?.[lang.value] || v?.es || v?.en || ''

const padTop = { none: 'pt-0', small: 'pt-8', medium: 'pt-12', large: 'pt-16' } as const
const padBottom = { none: 'pb-0', small: 'pb-8', medium: 'pb-12', large: 'pb-16' } as const
const maxW = {
  '3xl': 'max-w-3xl',
  '4xl': 'max-w-4xl',
  '5xl': 'max-w-5xl',
  '6xl': 'max-w-6xl',
  '7xl': 'max-w-7xl',
} as const

const paddingClasses = computed(
  () =>
    `${padTop[props.block?.style?.paddingTop || 'large']} ${
      padBottom[props.block?.style?.paddingBottom || 'large']
    }`,
)
const textAlignClass = computed(() => {
  const tAlign = props.block?.style?.textAlignment || 'left'
  return tAlign === 'center' ? 'text-center' : tAlign === 'right' ? 'text-right' : 'text-left'
})
const headerMaxWidthClass = computed(
  () => `mx-auto ${maxW[props.block?.style?.gridMaxWidth || '6xl']}`,
)

const buttons = computed<ButtonItem[]>(() => props.block?.content?.buttons || [])
const items = computed<TimelineItem[]>(() => props.block?.content?.items || [])

const isExternal = (url?: string) => !!url && /^(https?:)?\/\//i.test(url)
</script>
