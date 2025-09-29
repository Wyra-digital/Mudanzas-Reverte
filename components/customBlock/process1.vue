<template>
    <section
      :id="block.settings?.customId"
      :class="[
        'w-full',
        block.settings?.customClass || '',
        getPadding(block.style?.paddingTop, block.style?.paddingBottom)
      ]"
      :style="block.settings?.customStyle"
    >
      <div class="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 class="text-3xl sm:text-4xl lg:text-5xl font-semibold text-center mb-8">
          {{ getTxt(block.content?.title) || '( Work process )' }}
        </h2>
  
        <div class="relative overflow-hidden" ref="circleRow">
          <ul class="flex flex-nowrap items-center justify-center gap-0">
            <li
              v-for="(step, i) in (block.content?.items || [])"
              :key="i"
              class="relative flex-none"
              :class="[ i !== 0 ? 'lg:-ml-16 xl:-ml-20' : '' ]"
            >
              <div
                class="lg:size-72 xl:size-80 aspect-square rounded-full border border-border bg-background
                       flex flex-col items-center justify-center text-center lg:px-10 xl:px-12"
              >
                <p class="text-lg font-semibold underline decoration-1 underline-offset-2">
                  {{ getTxt(step.title) }}
                </p>
                <p class="text-base mt-1 text-muted-foreground">
                  {{ getTxt(step.price) }}
                </p>
                <p class="text-sm leading-6 mt-3 text-muted-foreground">
                  {{ getTxt(step.description) }}
                </p>
              </div>
  
              <span
                v-if="i < (block.content?.items?.length || 0) - 1"
                class="connector-dot absolute -right-1 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-muted-foreground/40"
              />
            </li>
          </ul>
        </div>
  
        <div class="mt-6 flex justify-center">
          <Button
            as-child
            size="sm"
            class="rounded-none h-9 px-4 text-sm bg-primary text-foreground hover:opacity-90"
          >
            <NuxtLink :to="block.content?.cta?.href || '#'">
              {{ getTxt(block.content?.cta?.label) || 'Book a call' }}
            </NuxtLink>
          </Button>
        </div>
      </div>
    </section>
  </template>
  
  <script setup>
  import { Button } from '~/components/ui/button'
  import { ref, onMounted, onBeforeUnmount, nextTick } from 'vue'
  
  const props = defineProps({
    block: { type: Object, required: true },
    lang: { type: String, default: 'es' }
  })
  
  const circleRow = ref(null)
  let gs, ctx
  
  const getTxt = (o) => (o ? (o[props.lang] || o.es || o.en || '') : '')
  
  const getPadding = (pt, pb) => {
    const c = []
    if (pt === 'small') c.push('pt-8')
    else if (pt === 'medium') c.push('pt-12')
    else if (pt === 'large') c.push('pt-16')
    else if (pt === 'none') c.push('pt-0')
    if (pb === 'small') c.push('pb-8')
    else if (pb === 'medium') c.push('pb-12')
    else if (pb === 'large') c.push('pb-16')
    else if (pb === 'none') c.push('pb-0')
    return c.join(' ')
  }
  
  onMounted(async () => {
    if (typeof window === 'undefined') return
    await nextTick()
  
    const mod = await import('gsap')
    gs = mod.gsap || mod.default
  
    ctx = gs.context(() => {
      const dots = circleRow.value?.querySelectorAll('.connector-dot') || []
      if (!dots.length) return
  
      gs.fromTo(
        dots,
        { scale: 0.85, opacity: 0.45, transformOrigin: 'center center' },
        {
          scale: 1.25,
          opacity: 1,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
          duration: 1.1,
          stagger: { each: 0.18, from: 'start' }
        }
      )
  
      dots.forEach((dot, i) => {
        gs.to(dot, {
          y: i % 2 === 0 ? -6 : 6,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
          duration: 1.4,
          delay: i * 0.06
        })
      })
    }, circleRow.value)
  })
  
  onBeforeUnmount(() => {
    if (ctx) ctx.revert()
  })
  </script>
  