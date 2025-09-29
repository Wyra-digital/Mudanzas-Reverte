<template>
    <section :id="block.settings?.customId" :class="[
        'relative',
        block.settings?.customClass || '',
        getPaddingClasses(block.style?.paddingTop, block.style?.paddingBottom)
    ]" :style="block.settings?.customStyle">
        <div class="container mx-auto px-4 sm:px-6 lg:px-8">
            <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
                <!-- columna izquierda -->
                <div class="flex flex-col justify-start">
                    <h2 class="text-2xl sm:text-3xl font-bold text-foreground">
                        {{ getLocalized(block.content?.title) }}
                    </h2>
                    <p v-if="block.content?.subtitle" class="mt-4 text-muted-foreground text-base">
                        {{ getLocalized(block.content.subtitle) }}
                    </p>
                    <div class="mt-6">
                        <Button variant="outline" size="lg" class="rounded-none">
                            {{ getLocalized(block.content?.button?.text) }}
                        </Button>
                    </div>
                </div>

                <!-- columna derecha (acordeon) -->
                <div>
                    <div class="border-t border-border">
                        <Accordion type="single" collapsible class="w-full divide-y divide-border">
                            <AccordionItem v-for="(item, i) in (block.content?.items || [])" :key="i"
                                :value="`item-${i}`" class="[&_[data-state=open]_.chev]:rotate-180">
                                <AccordionTrigger class="py-4 text-left">
                                    <div class="w-full flex items-center justify-between gap-6">
                                        <span class="text-[15px] font-semibold text-foreground">
                                            {{ getLocalized(item.question) }}
                                        </span>
                                        <Icon icon="mdi:chevron-down"
                                            class="chev w-4 h-4 shrink-0 transition-transform" />
                                    </div>
                                </AccordionTrigger>
                                <AccordionContent class="pb-6">
                                    <p class="text-sm text-muted-foreground leading-relaxed">
                                        {{ getLocalized(item.answer) }}
                                    </p>
                                </AccordionContent>
                            </AccordionItem>
                        </Accordion>
                    </div>
                </div>
            </div>
        </div>
    </section>
</template>

<script setup>
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from '~/components/ui/accordion'
import { Button } from '~/components/ui/button'
import { Icon } from '@iconify/vue'

const props = defineProps({
    block: { type: Object, required: true },
    lang: { type: String, default: 'es' }
})

const getLocalized = (o) => (o ? (o[props.lang] || o.es || o.en || '') : '')

const getPaddingClasses = (pt, pb) => {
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
</script>
