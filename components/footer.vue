<template>
  <footer class="w-full bg-background text-foreground">
    <!-- Banda superior: 3 items -->
    <div class="bg-muted/80 border-b border-border">
      <div class="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-10">
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          <div class="flex items-start gap-4">
            <Icon name="mdi:email-outline" class="w-8 h-8 shrink-0 text-primary" />
            <div>
              <h3 class="text-xl font-semibold">Email</h3>
              <p class="mt-2 text-sm text-muted-foreground leading-relaxed">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in ero.
              </p>
            </div>
          </div>

          <div class="flex items-start gap-4">
            <Icon name="mdi:chat-outline" class="w-8 h-8 shrink-0 text-primary" />
            <div>
              <h3 class="text-xl font-semibold">Live chat</h3>
              <p class="mt-2 text-sm text-muted-foreground leading-relaxed">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in ero.
              </p>
            </div>
          </div>

          <div class="flex items-start gap-4">
            <Icon name="mdi:phone-outline" class="w-8 h-8 shrink-0 text-primary" />
            <div>
              <h3 class="text-xl font-semibold">Phone</h3>
              <p class="mt-2 text-sm text-muted-foreground leading-relaxed">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in ero.
              </p>
            </div>
          </div>
        </div>
      </div>
      <div class="border-t border-border" />
    </div>

    <!-- Sección principal -->
    <div class="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-10 lg:py-12">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
        <!-- Izquierda: Nombre empresa -->
        <div class="lg:col-span-8">
          <h2 class="text-2xl font-semibold">Mudanzas Reverte</h2>
          <p class="mt-3 text-sm text-muted-foreground max-w-xl leading-relaxed">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Pellentesque 
            habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. 
            Sed tempus, urna et pharetra pharetra, justo elit aliquet nulla, vitae 
            pulvinar est libero sit amet erat. Suspendisse potenti.
          </p>
        </div>

        <!-- Derecha: 2 columnas de links -->
        <div class="lg:col-span-4">
          <div class="grid grid-cols-2 gap-10">
            <div>
              <h4 class="text-sm font-semibold mb-4">Column One</h4>
              <ul class="space-y-3 text-sm">
                <li><a href="#" class="hover:underline">Link One</a></li>
                <li><a href="#" class="hover:underline">Link Two</a></li>
                <li><a href="#" class="hover:underline">Link Three</a></li>
                <li><a href="#" class="hover:underline">Link Four</a></li>
                <li><a href="#" class="hover:underline">Link Five</a></li>
              </ul>
            </div>

            <div>
              <h4 class="text-sm font-semibold mb-4">Column Two</h4>
              <ul class="space-y-3 text-sm">
                <li><a href="#" class="hover:underline">Link Six</a></li>
                <li><a href="#" class="hover:underline">Link Seven</a></li>
                <li><a href="#" class="hover:underline">Link Eight</a></li>
                <li><a href="#" class="hover:underline">Link Nine</a></li>
                <li><a href="#" class="hover:underline">Link Ten</a></li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <!-- Separador grueso -->
      <hr class="mt-12 lg:mt-14 border-t border-black" />

      <!-- Barra inferior -->
      <div class="py-5 grid grid-cols-1 md:grid-cols-2 items-center">
        <p class="text-xs text-muted-foreground">
          © {{ currentYear }} Mudanzas Reverte. All rights reserved.
        </p>
        <div class="mt-4 md:mt-0 flex items-center justify-start md:justify-end">
          <a href="#" class="inline-flex items-center gap-2 bg-black text-white text-xs px-4 py-2 rounded-full">
            <span class="inline-block w-4 h-4 rounded-full bg-white"></span>
            Powered by Unfinti
          </a>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup>

const currentYear = new Date().getFullYear()
</script>
