<template>
  <div>
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </div>
</template>

<script setup>
// Configuración global del título para que aparezca limpio sin sufijos
useHead({
  titleTemplate: '%s',
  title: 'La Zamorana - Marisquería en Gijón'
})
</script>
