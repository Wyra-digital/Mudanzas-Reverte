<!-- faqs1.vue -->
<template>
    <section :id="block.settings?.customId" :class="['relative overflow-hidden', block.settings?.customClass || '', getPaddingClasses(block.style?.paddingTop, block.style?.paddingBottom)]" :style="block.settings?.customStyle">
      <div class="absolute inset-0 bg-background" />
  
      <div class="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8">
        <!-- header -->
        <div :class="['mx-auto space-y-2', headerMaxWidthClass, getAlignmentClasses(block.style?.horizontalAlignment, block.style?.textAlignment)]">
          <p v-if="block.content?.eyebrow" class="text-sm font-medium text-muted-foreground">{{ t(block.content.eyebrow) }}</p>
          <h2 class="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-foreground">{{ t(block.content?.title) }}</h2>
          <p v-if="block.content?.subtitle" class="text-base sm:text-lg text-muted-foreground">{{ t(block.content.subtitle) }}</p>
        </div>
  
        <!-- divider -->
        <div class="mt-8 border-t border-border" />
  
        <!-- accordion -->
        <div :class="wrapperClass" class="mt-4">
          <Accordion type="single" collapsible class="w-full divide-y divide-border">
            <AccordionItem v-for="(faq, i) in (block.content?.items || [])" :key="i" :value="`item-${i}`">
              <AccordionTrigger class="py-5 text-left text-base font-semibold">{{ t(faq.question) }}</AccordionTrigger>
              <AccordionContent class="pb-6 text-sm text-muted-foreground">{{ t(faq.answer) }}</AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
  
        <!-- CTA final -->
        <div class="mt-14 pt-8 text-center max-w-2xl mx-auto">
          <h3 class="text-2xl font-bold tracking-tight">{{ t(block.content?.bottomTitle) }}</h3>
          <p v-if="block.content?.bottomSubtitle" class="mt-2 text-sm text-muted-foreground">{{ t(block.content.bottomSubtitle) }}</p>
          <div class="mt-6">
            <Button as-child size="lg" class="h-9 px-4 text-sm font-medium rounded-none">
              <NuxtLink :to="contactHref">{{ t(block.content?.bottomButtonText) || 'Contact' }}</NuxtLink>
            </Button>
          </div>
        </div>
      </div>
    </section>
  </template>
  
  <script setup>
  import { Button } from '~/components/ui/button'
  import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from '~/components/ui/accordion'
  
  const props = defineProps({
    block: { type: Object, required: true },
    lang: { type: String, default: 'es' },
    // por si tu ruta es distinta, puedes sobreescribirla desde el uso del componente
    contactPath: { type: String, default: '/contacto' }
  })
  
  const contactHref = props.contactPath
  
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
  </script>
  