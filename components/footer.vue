<template>
  <footer class="w-full bg-background text-foreground">
    <!-- Banda superior: 4 items -->
    <div class="bg-muted/80 border-b border-border">
      <div class="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-10">
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <!-- Item -->
          <div class="flex items-start gap-4">
            <Icon icon="mdi:email-outline" class="w-8 h-8 shrink-0" />
            <div>
              <h3 class="text-xl font-semibold">Email</h3>
              <p class="mt-2 text-sm text-muted-foreground leading-relaxed">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in ero.
              </p>
            </div>
          </div>

          <div class="flex items-start gap-4">
            <Icon icon="mdi:chat-outline" class="w-8 h-8 shrink-0" />
            <div>
              <h3 class="text-xl font-semibold">Live chat</h3>
              <p class="mt-2 text-sm text-muted-foreground leading-relaxed">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in ero.
              </p>
            </div>
          </div>

          <div class="flex items-start gap-4">
            <Icon icon="mdi:phone-outline" class="w-8 h-8 shrink-0" />
            <div>
              <h3 class="text-xl font-semibold">Phone</h3>
              <p class="mt-2 text-sm text-muted-foreground leading-relaxed">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in ero.
              </p>
            </div>
          </div>

          <div class="flex items-start gap-4">
            <Icon icon="mdi:map-marker-outline" class="w-8 h-8 shrink-0" />
            <div>
              <h3 class="text-xl font-semibold">Office</h3>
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
        <!-- Izquierda: Logo + Newsletter -->
        <div class="lg:col-span-6">
          <h2 class="text-2xl font-semibold mb-6">Logo</h2>

          <p class="text-sm text-muted-foreground">
            Join our newsletter to stay up to date on features and releases.
          </p>

          <!-- Newsletter -->
          <form class="mt-4 flex w-full max-w-xl">
            <input
              type="email"
              placeholder="Enter your email"
              class="flex-1 h-10 px-3 text-sm border border-black rounded-none focus:outline-none"
            />
            <button
              type="submit"
              class="ml-2 h-10 px-4 text-sm font-medium bg-foreground text-background rounded-none"
            >
              Subscribe
            </button>
          </form>

          <p class="mt-3 max-w-xl text-[11px] text-muted-foreground leading-relaxed">
            By subscribing you agree to our <a href="#" class="underline">Privacy Policy</a> and provide consent to receive updates from our company.
          </p>
        </div>

        <!-- Derecha: 2 columnas de links + redes -->
        <div class="lg:col-span-6">
          <div class="grid grid-cols-2 md:grid-cols-3 gap-10">
            <!-- Columna 1 -->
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

            <!-- Columna 2 -->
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

            <!-- Redes sociales -->
            <div>
              <h4 class="text-sm font-semibold mb-4">Follow Us</h4>
              <ul class="space-y-3 text-sm">
                <li class="flex items-center gap-2">
                  <Icon icon="mdi:facebook" class="w-4 h-4" /> <a href="#" class="hover:underline">Facebook</a>
                </li>
                <li class="flex items-center gap-2">
                  <Icon icon="mdi:instagram" class="w-4 h-4" /> <a href="#" class="hover:underline">Instagram</a>
                </li>
                <li class="flex items-center gap-2">
                  <Icon icon="mdi:twitter" class="w-4 h-4" /> <a href="#" class="hover:underline">X</a>
                </li>
                <li class="flex items-center gap-2">
                  <Icon icon="mdi:linkedin" class="w-4 h-4" /> <a href="#" class="hover:underline">LinkedIn</a>
                </li>
                <li class="flex items-center gap-2">
                  <Icon icon="mdi:youtube" class="w-4 h-4" /> <a href="#" class="hover:underline">Youtube</a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <!-- Separador grueso (como en el mock) -->
      <hr class="mt-12 lg:mt-14 border-t border-black" />

      <!-- Barra inferior -->
      <div class="py-5 grid grid-cols-1 md:grid-cols-2 items-center">
        <p class="text-xs text-muted-foreground">
          © 2024 Relume. All rights reserved.
        </p>
        <div class="mt-4 md:mt-0 flex items-center justify-start md:justify-end gap-8">
          <a href="#" class="text-xs hover:underline">Privacy Policy</a>
          <a href="#" class="text-xs hover:underline">Terms of Service</a>
          <a href="#" class="text-xs hover:underline">Cookies Settings</a>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { Icon } from '@iconify/vue'
</script>
