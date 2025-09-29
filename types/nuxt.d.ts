declare module 'nuxt/schema' {
  interface NuxtConfig {
    image?: {
      imagekit?: {
        baseURL?: string
      }
      format?: string[]
      quality?: number
      presets?: Record<string, {
        modifiers?: Record<string, string | number | number[]>
      }>
    }
  }
}

export {} 