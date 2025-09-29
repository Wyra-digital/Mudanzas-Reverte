<template>  
  <div>
    <Header />

    <main class="overflow-x-hidden">
      <slot />
    </main>

    <Footer />
  </div>
</template>

<script setup>
// Layout simplificado para David SZ
// El header y footer se manejan directamente en sus componentes
</script>

<style scoped>
</style>