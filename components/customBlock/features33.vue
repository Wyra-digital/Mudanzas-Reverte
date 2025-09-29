<template>
    <section :id="block.settings?.customId" :class="[
        'relative overflow-hidden',
        block.settings?.customClass || '',
        getPaddingClasses(block.style?.paddingTop, block.style?.paddingBottom)
    ]" :style="block.settings?.customStyle">
        <!-- fondo -->
        <div class="absolute inset-0 bg-background" />

        <!-- contenedor -->
        <div class="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8">
            <!-- encabezado -->
            <div :class="[
                'mx-auto space-y-2',
                headerMaxWidthClass,
                getAlignmentClasses(block.style?.horizontalAlignment, block.style?.textAlignment)
            ]">
                <!-- tagline -->
                <p v-if="block.content?.eyebrow" class="text-sm font-medium text-muted-foreground">
                    {{ getLocalizedContent(block.content.eyebrow) }}
                </p>

                <!-- titulo -->
                <h2 class="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-foreground">
                    {{ getLocalizedContent(block.content?.title) }}
                </h2>

                <!-- descripcion -->
                <p v-if="block.content?.subtitle" class="text-base sm:text-lg text-muted-foreground">
                    {{ getLocalizedContent(block.content.subtitle) }}
                </p>
            </div>

            <!-- grid tarjetas rectas -->
            <div :class="gridWrapperClass" class="mt-8">
                <div :class="gridColsClass" class="gap-6">
                    <article v-for="(card, idx) in block.content?.items || []" :key="idx"
                        class="rounded-none border border-border bg-card text-card-foreground p-6 shadow-sm">
                        <!-- icono -->
                        <div class="mb-4">
                            <Icon v-if="card.icon" :icon="card.icon" class="w-6 h-6" />
                        </div>

                        <!-- titulo tarjeta -->
                        <h3 class="text-xl font-semibold tracking-tight">
                            {{ getLocalizedContent(card.title) }}
                        </h3>

                        <!-- texto tarjeta -->
                        <p class="mt-2 text-sm text-muted-foreground">
                            {{ getLocalizedContent(card.description) }}
                        </p>

                        <!-- boton tipo enlace -->
                        <div class="mt-6">
                            <Button as-child variant="link" class="px-0 h-auto font-medium">
                                <NuxtLink :to="card.link || '#'">
                                    {{ getLocalizedContent(card.linkText) || defaultLinkText }}
                                    <Icon icon="mdi:chevron-right" class="w-4 h-4 inline-block align-middle ml-1" />
                                </NuxtLink>
                            </Button>
                        </div>
                    </article>
                </div>
            </div>
        </div>
    </section>
</template>

<script setup>
import { Button } from '~/components/ui/button'
import { Icon } from '@iconify/vue'
import { computed } from 'vue'

const props = defineProps({
    block: { type: Object, required: true },
    lang: { type: String, default: 'es' }
})

const defaultLinkText = 'Button'

const getLocalizedContent = (content) => {
    if (!content) return ''
    return content[props.lang] || content.es || content.en || ''
}

const getPaddingClasses = (paddingTop, paddingBottom) => {
    const classes = []
    if (paddingTop === 'small') classes.push('pt-8')
    else if (paddingTop === 'medium') classes.push('pt-12')
    else if (paddingTop === 'large') classes.push('pt-16')
    else if (paddingTop === 'none') classes.push('pt-0')

    if (paddingBottom === 'small') classes.push('pb-8')
    else if (paddingBottom === 'medium') classes.push('pb-12')
    else if (paddingBottom === 'large') classes.push('pb-16')
    else if (paddingBottom === 'none') classes.push('pb-0')

    return classes.join(' ')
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

const headerMaxWidthClass = computed(() => {
    const max = props.block?.style?.headerMaxWidth || '3xl'
    return `max-w-${max}`
})

const gridColsClass = computed(() => {
    const cols = Number(props.block?.style?.columns) || 4
    const safe = Math.min(Math.max(cols, 1), 4)
    const map = {
        1: 'grid grid-cols-1',
        2: 'grid grid-cols-1 sm:grid-cols-2',
        3: 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
        4: 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
    }
    return map[safe]
})

const gridWrapperClass = computed(() => {
    const max = props.block?.style?.gridMaxWidth || '7xl'
    return `mx-auto max-w-${max}`
})
</script>

<style scoped>
/* animaciones suaves */
.transition-all {
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}
</style>
