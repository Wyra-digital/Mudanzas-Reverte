// https://nuxt.com/docs/api/configuration/nuxt-config
import tailwindcss from '@tailwindcss/vite'
import { defineOrganization } from 'nuxt-schema-org/schema'

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: {
    enabled: false, // Deshabilitado en producción para reducir bundle
    timeline: {
      enabled: false
    }
  },

  // Optimización para SSR
  ssr: true,

  // Auto-importación de componentes optimizada
  components: {
    dirs: [
      '~/components',
      '~/components/customBlock'
    ],
    // Solo importar componentes que realmente se usan
    global: false
  },

  // Optimización de renderizado
  experimental: {
    payloadExtraction: false,
    renderJsonPayloads: true,
    // Optimizaciones adicionales para reducir bundle
    treeshakeClientOnly: true,
    componentIslands: false
  },

  modules: [
    '@nuxt/eslint',
    '@nuxt/fonts',
    '@nuxt/icon',
    '@nuxt/scripts',
    'shadcn-nuxt',
    '@pinia/nuxt',
    '@nuxtjs/i18n',
    '@nuxtjs/seo',
    'nuxt-vitalizer',
    'nuxt-swiper',
    '@nuxt/image',
    ['nuxt-gtag', {
      id: 'G-L1Y8SSBP6N',
      loadingStrategy: 'async',
      defer: true,
      // Configuración optimizada para reducir carga inicial
      initCommands: [
        ['consent', 'default', {
          ad_storage: 'denied',
          ad_user_data: 'denied',
          ad_personalization: 'denied',
          analytics_storage: 'denied',
          functionality_storage: 'denied',
          personalization_storage: 'denied',
          security_storage: 'denied',
          wait_for_update: 500,
        }],
        ['config', 'G-L1Y8SSBP6N', {
          send_page_view: false,
          anonymize_ip: true,
          allow_google_signals: false,
          allow_ad_personalization_signals: false,
          // Optimizaciones adicionales para reducir carga
          transport_type: 'beacon',
          use_amp_client_id: false,
          cookie_flags: 'SameSite=None;Secure'
        }]
      ],
      // Retrasar la carga de GTM para mejorar métricas
      initMode: 'manual'
    }]
  ],

  // CSS optimizado
  css: ['~/assets/css/tailwind.css', '~/assets/css/fonts.css', '~/assets/css/custom.css'],

  // Configuración de fuentes optimizada con preload
  fonts: {
    families: [
      {
        name: 'Inter',
        src: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;700&display=swap',
        weight: '400,700',
        style: 'normal',
        display: 'swap',
        preload: true,
        fallbacks: ['sans-serif']
      }
    ]
  },

  // Shadcn
  shadcn: {
    prefix: '',
    componentDir: './components/ui'
  },

  // Idiomas
  i18n: {
    locales: [
      { code: 'es', language: 'es-ES' },
    ],
    defaultLocale: 'es',
  },

  // Configuración de Nuxt Image optimizada para PageSpeed
  image: {
    quality: 35,
    presets: {
      default: {
        modifiers: {
          format: 'webp',
          quality: 35,
          fit: 'cover',
        }
      },
      hero: {
        modifiers: {
          format: 'webp',
          quality: 50,
          fit: 'cover',
        }
      },
      lcp: {
        modifiers: {
          format: 'webp',
          quality: 60,
          fit: 'cover',
        }
      }
    }
  },

  // Rendimiento optimizado
  vitalizer: {
    disableStylesheets: 'entry'
  },

  // Configuración optimizada de Nitro para Vercel con CDN
  nitro: {
    preset: process.env.NODE_ENV === 'production' && process.env.VERCEL ? 'vercel' : 'node-server',
    minify: true, // Habilitado para reducir el tamaño del bundle
    compressPublicAssets: true,
    timing: false,
    storage: {
      redis: {
        driver: 'memory'
      }
    },
    // Optimizaciones adicionales para reducir bundle
    experimental: {
      wasm: false,
      openAPI: false
    },
    routeRules: {
      '/': { prerender: true, headers: { 'cache-control': 'public, max-age=300, must-revalidate' } },
      '/fonts/**': { headers: { 'cache-control': 'public, max-age=31536000, immutable' } },
      '/_nuxt/**': { headers: { 'cache-control': 'public, max-age=31536000, immutable' } },
      '/images/**': { headers: { 'cache-control': 'public, max-age=2592000' } },
      // Optimizaciones para imágenes LCP
      '/images/lcp/**': { headers: { 'cache-control': 'public, max-age=31536000, immutable' } }
    }
  },

  // Configuración específica para Vercel
  runtimeConfig: {
    public: {
      baseURL: process.env.NODE_ENV === 'production' ? '' : ''
    }
  },

  // Vite optimizations para mejor rendimiento
  vite: {
    plugins: [
      tailwindcss(),
      // Analizador de bundles para identificar JavaScript no utilizado
      process.env.NODE_ENV === 'production' && (await import('rollup-plugin-visualizer')).visualizer({
        filename: './.nuxt/stats/bundle-visualizer.html',
        open: false, // No abrir automáticamente
        gzipSize: true,
        brotliSize: true,
        template: 'treemap'
      })
    ],
    build: {
      minify: 'esbuild',
      target: 'esnext',
      chunkSizeWarningLimit: 500,
      sourcemap: false,
          rollupOptions: {
      output: {
        manualChunks: {
          'vendor': ['vue', 'vue-router'],
          'ui': ['lucide-vue-next'],
          'firebase': ['firebase/app', 'firebase/firestore'],
          'swiper': ['swiper/vue', 'swiper/modules'],
          'lightbox': ['vue-easy-lightbox']
        }
      }
    }
    },
    optimizeDeps: {
      include: ['vue', 'vue-router', 'lucide-vue-next', 'firebase/app', 'firebase/firestore'],
      exclude: ['vue-easy-lightbox'] // Excluir para lazy loading
    },
    server: {
      headers: {
        'Cache-Control': 'public, max-age=31536000'
      }
    },
    // Optimizaciones adicionales
    define: {
      __VUE_OPTIONS_API__: false,
      __VUE_PROD_DEVTOOLS__: false
    }
  },

  // Optimizaciones de renderizado para CDN
  app: {
    head: {
      title: 'David SZ - Revolucionando Negocios con Tecnología y Estrategia',
      htmlAttrs: {
        lang: 'es'
      },
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'theme-color', content: '#1f2937' },
        { name: 'description', content: 'Emprendedor que revoluciona negocios con tecnología y estrategia. Transformación digital, crecimiento empresarial y estrategias disruptivas.' },
        // Optimizaciones para LCP
        { name: 'format-detection', content: 'telephone=no' },
        { name: 'mobile-web-app-capable', content: 'yes' },
        { name: 'apple-mobile-web-app-capable', content: 'yes' },
        // Optimizaciones adicionales para LCP
        { name: 'renderer', content: 'webkit' },
        { name: 'force-rendering', content: 'webkit' }
      ],
      link: [
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'dns-prefetch', href: 'https://fonts.googleapis.com' },

        // Preload del logo para mejorar el LCP
        { rel: 'preload', href: '/icon.webp', as: 'image', type: 'image/webp' },
        // Preconnect crítico para reducir latencia
        { rel: 'preconnect', href: 'https://www.googleapis.com' },
        // DNS prefetch para recursos externos
        { rel: 'dns-prefetch', href: 'https://www.googleapis.com' }
      ]
    }
  },

  // Schema.org JSON-LD
  schemaOrg: {
    identity: defineOrganization({
      '@type': ['Organization', 'Person'],
      name: 'David SZ',
      description: 'Emprendedor que revoluciona negocios con tecnología y estrategia',
      url: 'https://davidsz.co',
      logo: '/logo.png',
      image: '/og-image.png',
      email: 'hola@davidsz.co',
      jobTitle: 'Emprendedor Digital',
      knowsAbout: ['Emprendimiento', 'Tecnología', 'Estrategia Empresarial', 'Transformación Digital'],
      sameAs: [
        'https://instagram.com/davidsz',
        'https://linkedin.com/in/davidsz',
        'https://unfiniti.solutions',
        'https://2transfer.travel',
        'https://civexa.es'
      ]
    })
  }
})