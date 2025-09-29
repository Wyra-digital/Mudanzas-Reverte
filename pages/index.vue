<template>
    <div>
      <!-- Loading state -->
      <div v-if="pending" class="flex items-center justify-center min-h-screen">
        <div class="text-center">
          <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-neutral-900 mx-auto mb-4"/>
          <p class="text-neutral-600">Cargando...</p>
        </div>
      </div>
  
      <!-- Renderizar bloques -->
      <template v-for="block in pageData.blocks" v-else-if="pageData.blocks" :key="block.id">
        <component 
          :is="getBlockComponent(block.customComponent)"
          :block="block"
          :lang="lang"
        />
      </template>
  
      <!-- Error state -->
      <div v-else-if="error" class="flex items-center justify-center min-h-screen">
        <div class="text-center">
          <h2 class="text-2xl font-bold text-red-600 mb-2">Error al cargar el contenido</h2>
          <p class="text-neutral-600">{{ error.message }}</p>
        </div>
      </div>
    </div>
  </template>
  
  <script setup>
  // Función para obtener el componente del bloque
  const getBlockComponent = (customComponent) => {
    if (customComponent ) {
      return defineAsyncComponent(() => 
        import(`~/components/customBlock/${customComponent}.vue`)
      )
    }
  }
  
  // Configurar idioma
  const lang = 'es'
  
  // Cargar datos de la página
  const { data: pageData, pending, error } = await useFetch('/api/content/wyra_digital/index.json')
  
  // Configurar SEO directamente con useSeoMeta
  useSeoMeta({
    title: pageData.value?.seo?.title?.es || 'Mudanzas Reverte - Especialistas en mudanzas | Mudanzas Guardamuebles y Transporte de Motos',
    ogTitle: pageData.value?.seo?.title?.es || 'Mudanzas Reverte - Especialistas en mudanzas | Mudanzas Guardamuebles y Transporte de Motos',
    description: pageData.value?.seo?.description?.es || 'Especialistas en mudanzas especializada en mudanzas o fletes de cadiz madrid',
    ogDescription: pageData.value?.seo?.description?.es || 'Especialistas en mudanzas especializada en mudanzas o fletes de cadiz madrid',
    ogImage: pageData.value?.seo?.ogImage || '/og-image.png',
    twitterCard: 'summary_large_image',
    twitterTitle: pageData.value?.seo?.title?.es || 'Mudanzas Reverte - Especialistas en mudanzas | Mudanzas Guardamuebles y Transporte de Motos ',
    twitterDescription: pageData.value?.seo?.description?.es || 'Especialistas en mudanzas especializada en mudanzas o fletes de cadiz madrid',
    twitterImage: pageData.value?.seo?.ogImage || '/og-image.png',
    ogType: 'website',
    ogUrl: 'https://wyradigital.com',
    canonical: 'https://wyradigital.com',
    robots: 'index, follow',
    author: 'Wyra Digital',
    keywords: 'agencia web, diseño web, desarrollo web, e-commerce, SEO, UX/UI, creación web, wyra digital, sitios web, tiendas online'
  })
  
  // Schema.org JSON-LD
  useHead({
    script: [
      {
        type: 'application/ld+json',
        innerHTML: JSON.stringify({
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'Organization',
              name: 'Wyra Digital',
              alternateName: 'Wyra Digital',
              description: 'Agencia de creación web especializada en diseño moderno, desarrollo a medida y estrategias digitales',
              url: 'https://wyradigital.com',
              email: 'hola@wyradigital.com',
              logo: {
                '@type': 'ImageObject',
                url: 'https://wyradigital.com/logo.png',
                width: 200,
                height: 40
              },
              contactPoint: {
                '@type': 'ContactPoint',
                email: 'hola@wyradigital.com',
                contactType: 'customer service',
                availableLanguage: ['Spanish', 'English']
              },
              address: {
                '@type': 'PostalAddress',
                addressCountry: 'ES'
              },
              serviceType: ['Diseño Web', 'Desarrollo Web', 'E-commerce', 'SEO', 'UX/UI'],
              knowsAbout: ['Diseño Web', 'Desarrollo Web', 'E-commerce', 'SEO', 'UX/UI', 'Tecnologías Web', 'Estrategias Digitales'],
              sameAs: [
                'https://instagram.com/wyradigital',
                'https://linkedin.com/company/wyradigital'
              ],
              image: pageData.value?.seo?.ogImage || '/og-image.png'
            },
            {
              '@type': 'WebSite',
              name: 'Wyra Digital',
              url: 'https://wyradigital.com',
              potentialAction: {
                '@type': 'SearchAction',
                target: {
                  '@type': 'EntryPoint',
                  urlTemplate: 'https://wyradigital.com/blog?search={search_term_string}'
                },
                'query-input': 'required name=search_term_string'
              }
            }
          ]
        })
      }
    ]
  })
  </script>