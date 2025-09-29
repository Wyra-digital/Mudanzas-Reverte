<template>
    <div>
      <div v-if="pending" class="flex items-center justify-center min-h-screen">
        <div class="text-center">
          <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-neutral-900 mx-auto mb-4"/>
          <p class="text-neutral-600">Cargando...</p>
        </div>
      </div>
  
      <template v-else-if="page?.blocks">
        <template v-for="block in page.blocks" :key="block.id">
          <component
            :is="getBlockComponent(block.customComponent)"
            :block="block"
            :lang="lang"
          />
        </template>
      </template>
  
      <div v-else class="flex items-center justify-center min-h-screen">
        <div class="text-center">
          <h2 class="text-2xl font-bold text-red-600 mb-2">Error al cargar el contenido</h2>
          <p class="text-neutral-600">{{ error?.message || 'No se recibieron datos' }}</p>
        </div>
      </div>
    </div>
  </template>
  
  <script setup>
  const getBlockComponent = (customComponent) => {
    if (customComponent) {
      return defineAsyncComponent(() =>
        import(`~/components/customBlock/${customComponent}.vue`)
      )
    }
  }
  
  const lang = 'es'
  
  // apuntamos a la nueva ruta del API
  const { data: pageData, pending, error } = await useFetch('/api/content/wyra_digital/servicio.json')
  
  const page = computed(() => pageData.value ?? null)
  
  useSeoMeta({
    title: page?.value?.seo?.title?.es || 'Wyra Digital - Servicios',
    ogTitle: page?.value?.seo?.title?.es || 'Wyra Digital - Servicios',
    description: page?.value?.seo?.description?.es || 'Servicios digitales.',
    ogDescription: page?.value?.seo?.description?.es || 'Servicios digitales.',
    ogImage: page?.value?.seo?.ogImage || '/og-image.png',
    twitterCard: 'summary_large_image',
    ogType: 'website',
    ogUrl: 'https://wyradigital.com/servicios',
    canonical: 'https://wyradigital.com/servicios',
    robots: 'index, follow',
    author: 'Wyra Digital',
    keywords: 'servicios, diseño web, desarrollo web, wyra digital'
  })
  </script>
  