<template>
    <section
      :id="block.settings?.customId"
      :class="[
        'relative',
        block.settings?.customClass || '',
        getPaddingClasses(block.style?.paddingTop, block.style?.paddingBottom)
      ]"
      :style="block.settings?.customStyle"
    >
      <div class="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div class="max-w-3xl">
          <p v-if="block.content?.eyebrow" class="text-sm text-muted-foreground mb-2">
            {{ getLocalized(block.content.eyebrow) }}
          </p>
  
          <h2 class="text-4xl sm:text-5xl font-bold tracking-tight text-foreground">
            {{ getLocalized(block.content?.title) }}
          </h2>
  
          <p v-if="block.content?.subtitle"
             class="mt-4 text-base sm:text-lg text-muted-foreground leading-relaxed">
            {{ getLocalized(block.content.subtitle) }}
          </p>
  
          <div v-if="block.content?.buttons?.length"
               class="mt-6 flex flex-col sm:flex-row gap-3">
            <template v-for="(button, i) in block.content.buttons" :key="i">
              <Button
                as-child
                :variant="button.style === 'secondary' ? 'outline' : 'default'"
                size="lg"
                class="rounded-none h-10 px-5 text-sm font-medium"
              >
                <NuxtLink :to="button.link || '#'">
                  {{ getLocalized(button.text) }}
                </NuxtLink>
              </Button>
            </template>
          </div>
        </div>
      </div>
    </section>
  </template>
  
  <script setup>
  import { Button } from '~/components/ui/button'
  
  const props = defineProps({
    block: { type: Object, required: true },
    lang: { type: String, default: 'es' }
  })
  
  const getLocalized = (obj) => (obj ? (obj[props.lang] || obj.es || obj.en || '') : '')
  
  const getPaddingClasses = (pt, pb) => {
    const cls = []
    if (pt === 'small') cls.push('pt-8')
    else if (pt === 'medium') cls.push('pt-12')
    else if (pt === 'large') cls.push('pt-16')
    else if (pt === 'none') cls.push('pt-0')
  
    if (pb === 'small') cls.push('pb-8')
    else if (pb === 'medium') cls.push('pb-12')
    else if (pb === 'large') cls.push('pb-16')
    else if (pb === 'none') cls.push('pb-0')
    return cls.join(' ')
  }
  </script>
  