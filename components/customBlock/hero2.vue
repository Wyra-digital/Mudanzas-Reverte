<!-- ~/components/blocks/hero2.vue -->
<template>
    <section :id="block.settings?.customId" :class="[
        'container grid items-center grid-cols-1 gap-10 px-4 py-20 mx-auto md:grid-cols-2',
        block.settings?.customClass || '',
        getPaddingClasses(block.style?.paddingTop, block.style?.paddingBottom)
    ]" :style="block.settings?.customStyle">
        <!-- columna texto -->
        <div>
            <p v-if="block.content?.eyebrow" class="mb-2 text-xs font-semibold uppercase">
                {{ getLocalizedContent(block.content.eyebrow) }}
            </p>

            <h2 class="mb-4 text-3xl font-bold">
                {{ getLocalizedContent(block.content?.title) }}
            </h2>

            <p v-if="block.content?.subtitle" class="mb-6 text-muted-foreground">
                {{ getLocalizedContent(block.content.subtitle) }}
            </p>

            <!-- botones -->
            <div v-if="block.content?.buttons && block.content.buttons.length" class="flex gap-4">
                <template v-for="(button, i) in block.content.buttons" :key="i">
                    <Button as-child :variant="i === 0 ? 'default' : 'outline'" size="lg"
                        class="px-4 py-2 text-sm font-medium rounded-none">
                        <NuxtLink :to="button.link || '#'">
                            {{ getLocalizedContent(button.text) }}
                            <Icon v-if="i !== 0" icon="mdi:chevron-right"
                                class="w-4 h-4 ml-1 inline-block align-middle" />
                        </NuxtLink>
                    </Button>
                </template>
            </div>
        </div>

        <!-- columna imagen -->
        <div>
            <img v-if="block.content?.image?.src" :src="block.content.image.src"
                :alt="block.content.image.alt || 'section image'"
                class="object-cover w-full max-h-[400px] rounded-md" />
            <div v-else class="w-full h-64 bg-muted flex items-center justify-center rounded-md">
                <Icon icon="mdi:image-outline" class="w-12 h-12 opacity-60" />
            </div>
        </div>
    </section>
</template>

<script setup>
import { Button } from '~/components/ui/button'
import { Icon } from '@iconify/vue'

const props = defineProps({
    block: { type: Object, required: true },
    lang: { type: String, default: 'es' }
})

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
</script>

<style scoped>
.transition-all {
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}
</style>
