<template>
    <div>
      <div v-if="pending" class="flex items-center justify-center min-h-screen">
        <div class="text-center">
          <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-neutral-900 mx-auto mb-4"/>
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
  const getBlockComponent = (customComponent) => {
    if (customComponent) {
      return defineAsyncComponent(() => import(`~/components/customBlock/${customComponent}.vue`))
    }
  }
  
  const lang = 'es'
  const { data: pageData, pending, error } = await useFetch('/api/content/wyra_digital/contacto.json')
  
  useSeoMeta({
    title: pageData.value?.seo?.title?.es || 'Casos de exito | Wyra Digital',
    ogTitle: pageData.value?.seo?.title?.es || 'Casos de exito | Wyra Digital',
    description: pageData.value?.seo?.description?.es || 'Casos de exito y proyectos destacados.',
    ogDescription: pageData.value?.seo?.description?.es || 'Casos de exito y proyectos destacados.',
    ogImage: pageData.value?.seo?.ogImage || '/og-image.png',
    twitterCard: 'summary_large_image'
  })
  </script>
  