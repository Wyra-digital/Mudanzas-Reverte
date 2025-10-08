<template>
  <header class="w-full bg-background">
    <div
      class="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 h-[72px] flex items-center justify-between"
    >
      <!-- LOGO alineado con el inicio del H1 del Hero 6 -->
      <NuxtLink
        to="/"
        class="text-2xl font-semibold tracking-tight shrink-0 pl-4 sm:pl-6 lg:pl-8 xl:pl-12"
      >
        Mudanzas Reverte
      </NuxtLink>

      <!-- MENÚ ESCRITORIO -->
      <div class="hidden md:flex items-center gap-4">
        <nav class="flex items-center gap-6">
          <NuxtLink to="/" class="text-sm hover:underline underline-offset-2">
            Inicio
          </NuxtLink>
          <NuxtLink to="/servicios" class="text-sm hover:underline underline-offset-2">
            Servicios
          </NuxtLink>
          <NuxtLink to="/sobre" class="text-sm hover:underline underline-offset-2">
            Sobre nosotros
          </NuxtLink>
        </nav>

        <!-- Botón de contacto pegado a los enlaces -->
        <Button
          size="sm"
          class="rounded-none h-9 px-4 text-sm bg-primary text-white hover:bg-primary/90 ml-2"
          as="a"
          href="/contacto"
        >
          Contacto
        </Button>
      </div>

      <!-- MENÚ MÓVIL -->
      <div class="md:hidden">
        <button
          @click="open = true"
          class="flex items-center justify-center w-9 h-9 rounded-md border border-border hover:bg-muted"
        >
          <Icon name="mdi:menu" class="w-6 h-6 text-foreground" />
        </button>
      </div>
    </div>

    <!-- SHEET MÓVIL -->
    <transition name="fade">
      <div
        v-if="open"
        class="fixed inset-0 bg-black/40 backdrop-blur-sm z-50"
        @click.self="open = false"
      >
        <aside
          class="absolute right-0 top-0 h-full w-64 bg-background shadow-xl p-6 flex flex-col gap-4"
        >
          <button
            @click="open = false"
            class="absolute top-4 right-4 text-muted-foreground hover:text-foreground"
          >
            <Icon name="mdi:close" class="w-6 h-6" />
          </button>

          <NuxtLink to="/" class="mt-8 text-sm hover:underline underline-offset-2" @click="open = false">
            Inicio
          </NuxtLink>
          <NuxtLink to="/servicios" class="text-sm hover:underline underline-offset-2" @click="open = false">
            Servicios
          </NuxtLink>
          <NuxtLink to="/sobre" class="text-sm hover:underline underline-offset-2" @click="open = false">
            Sobre nosotros
          </NuxtLink>

          <div class="pt-4 mt-auto">
            <Button
              size="sm"
              class="rounded-none w-full h-9 text-sm bg-primary text-white hover:bg-primary/90"
              as="a"
              href="/contacto"
              @click="open = false"
            >
              Contacto
            </Button>
          </div>
        </aside>
      </div>
    </transition>
  </header>
</template>

<script setup>
import { ref } from 'vue'
import { NuxtLink } from '#components'
import { Icon } from '#components'
import { Button } from '~/components/ui/button'

const open = ref(false)
</script>

<style scoped>
.fade-enter-active, .fade-leave-active { transition: opacity 0.25s ease; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
</style>
