<!-- faqs1.vue (centrado por JSON, sin separadores ni CTA final) -->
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
      <!-- header -->
      <div
        :class="[
          'mx-auto space-y-2',
          headerMaxWidthClass,
          getAlignmentClasses(block.style?.horizontalAlignment, block.style?.textAlignment)
        ]"
      >
        <p v-if="block.content?.eyebrow" class="text-sm font-medium text-muted-foreground">
          {{ t(block.content.eyebrow) }}
        </p>
        <h2 class="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-foreground">
          {{ t(block.content?.title) }}
        </h2>
        <p v-if="block.content?.subtitle" class="text-base sm:text-lg text-muted-foreground">
          {{ t(block.content.subtitle) }}
        </p>
      </div>

      <!-- accordion (sin separadores) -->
      <div :class="[wrapperClass, textOnlyClass]" class="mt-6">
        <Accordion type="single" collapsible class="w-full">
          <AccordionItem
            v-for="(faq, i) in (block.content?.items || [])"
            :key="i"
            :value="`item-${i}`"
            class="border-0"
          >
            <AccordionTrigger :class="['py-4 text-base font-semibold', textOnlyClass]">
              {{ t(faq.question) }}
            </AccordionTrigger>
            <AccordionContent :class="['pb-5 text-sm text-muted-foreground', textOnlyClass]">
              {{ t(faq.answer) }}
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue'
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from '~/components/ui/accordion'

const props = defineProps({
  block: { type: Object, required: true },
  lang: { type: String, default: 'es' }
})

const t = (obj) => (obj ? (obj[props.lang] || obj.es || obj.en || '') : '')

const getPaddingClasses = (pt, pb) => {
  const c = []
  if (pt === 'small') c.push('pt-8')
  else if (pt === 'medium') c.push('pt-12')
  else if (pt === 'large') c.push('pt-16')
  else if (pt === 'xlarge') c.push('pt-32')
  else if (pt === 'none') c.push('pt-0')

  if (pb === 'small') c.push('pb-8')
  else if (pb === 'medium') c.push('pb-12')
  else if (pb === 'large') c.push('pb-16')
  else if (pb === 'xlarge') c.push('pb-32')
  else if (pb === 'none') c.push('pb-0')
  return c.join(' ')
}

const getAlignmentClasses = (horizontalAlignment, textAlignment) => {
  const classes = []
  if (horizontalAlignment === 'center') classes.push('text-center mx-auto')
  else if (horizontalAlignment === 'right') classes.push('text-right ml-auto')

  if (textAlignment === 'center') classes.push('text-center')
  else if (textAlignment === 'right') classes.push('text-right')
  else classes.push('text-left')

  return classes.join(' ')
}

const headerMaxWidthClass = computed(() => `max-w-${(props.block?.style?.headerMaxWidth || '2xl')}`)
const wrapperClass = computed(() => `mx-auto max-w-${(props.block?.style?.gridMaxWidth || '2xl')}`)


const textOnlyClass = computed(() => {
  const a = props.block?.style?.textAlignment || 'left'
  return a === 'center' ? 'text-center' : a === 'right' ? 'text-right' : 'text-left'
})
</script>
