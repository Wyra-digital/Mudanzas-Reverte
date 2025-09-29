<!-- pages/sobre.vue -->
<template>
    <div>
      <div v-if="pending" class="flex items-center justify-center min-h-screen">
        <div class="text-center">
          <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-neutral-900 mx-auto mb-4" />
          <p class="text-neutral-600">Cargando...</p>
        </div>
      </div>
  
      <template v-for="block in pageData.blocks" v-else-if="pageData.blocks" :key="block.id">
        <component :is="getBlockComponent(block.customComponent)" :block="block" :lang="lang" />
      </template>
  
      <div v-else-if="error" class="flex items-center justify-center min-h-screen">
        <div class="text-center">
          <h2 class="text-2xl font-bold text-red-600 mb-2">Error al cargar el contenido</h2>
          <p class="text-neutral-600">{{ error.message }}</p>
        </div>
      </div>
    </div>
  </template>
  
  <script setup>
  const getBlockComponent = (customComponent) =>
    customComponent ? defineAsyncComponent(() => import(`~/components/customBlock/${customComponent}.vue`)) : null
  
  const lang = 'es'
  const { data: pageData, pending, error } = await useFetch('/api/content/wyra_digital/sobre.json')
  
  useSeoMeta({
    title: pageData.value?.seo?.title?.es || 'sobre | Mudanzas Reverte',
    ogTitle: pageData.value?.seo?.title?.es || 'sobre | Mudanzas Reverte',
    description: pageData.value?.seo?.description?.es || 'Mudanzas compartidas.',
    ogDescription: pageData.value?.seo?.description?.es || 'Guardamuebles en Cádiz.',
    ogImage: pageData.value?.seo?.ogImage || '/og-image.png',
    twitterCard: 'summary_large_image'
  })
  </script>
  