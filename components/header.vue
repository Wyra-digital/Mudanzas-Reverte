<template>
  <header class="w-full bg-background">
    <div
      class="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 h-16 flex items-center"
    >
      <!-- logo -->
      <NuxtLink to="/" class="mr-6 text-2xl font-semibold tracking-tight">
        Logo
      </NuxtLink>

      <!-- acciones derecha -->
      <div class="ml-auto flex items-center gap-6">
        <!-- nav pegado a los botones -->
        <nav class="hidden md:flex items-center gap-6">
          <NuxtLink to="/" class="text-sm hover:underline underline-offset-2">
            Inicio
          </NuxtLink>
          <NuxtLink
            to="/servicios"
            class="text-sm hover:underline underline-offset-2"
          >
            Servicios
          </NuxtLink>
          <NuxtLink
            to="/sobre"
            class="text-sm hover:underline underline-offset-2"
          >
            Sobre
          </NuxtLink>
          <NuxtLink
            to="/contacto"
            class="text-sm hover:underline underline-offset-2"
          >
            Contacto
          </NuxtLink>
        </nav>

        <!-- botones -->
        <Button variant="outline" size="sm" class="rounded-none h-8 px-3 text-sm">
          Button
        </Button>
        <Button
          size="sm"
          class="rounded-none h-8 px-3 text-sm bg-foreground text-background hover:bg-foreground/90"
        >
          Button
        </Button>
      </div>
    </div>
  </header>
</template>

<script setup>
import { Button } from '~/components/ui/button'
</script>
