<template>
    <section :id="block.settings?.customId" :class="[
        'relative overflow-hidden flex items-center',
        block.settings?.customClass || '',
        getPaddingClasses(block.style?.paddingTop, block.style?.paddingBottom)
    ]" :style="{
        ...block.settings?.customStyle,
        minHeight: (block.style?.minHeight ? block.style.minHeight + 'px' : '640px')
    }">
        <!-- fondo  -->
        <div class="absolute inset-0 bg-primary" />

        <!-- contenido -->
        <div class="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8">
            <div class="mx-auto max-w-2xl text-center space-y-4">
                <h1 class="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
                    {{ getLocalized(block.content?.title) }}
                </h1>

                <p v-if="block.content?.subtitle" class="text-sm sm:text-base text-foreground/80">
                    {{ getLocalized(block.content.subtitle) }}
                </p>

                <!-- botones -->
                <div v-if="block.content?.buttons?.length" class="mt-4 flex flex-col sm:flex-row justify-center gap-3">
                    <template v-for="(button, i) in block.content.buttons" :key="i">
                        <Button as-child size="lg"
                            :class="i === 0
                                ? 'bg-black text-white hover:bg-black/90 h-9 px-4 text-sm font-medium rounded-none'
                                : 'border border-black text-black bg-transparent hover:bg-black/5 h-9 px-4 text-sm font-medium rounded-none'">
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
</script>
