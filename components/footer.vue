<template>
  <footer class="w-full bg-background text-foreground">
    <!-- Banda superior: 3 items -->
    <div class="bg-muted/80 border-b border-border">
      <div class="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-10">
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          <!-- EMAIL -->
          <div class="flex items-start gap-6">
            <Icon name="mdi:email-outline" class="w-14 h-14 !text-[2.75rem] shrink-0 text-primary" />
            <div>
              <h3 class="text-xl font-semibold">Email</h3>
              <p class="mt-2 text-sm text-muted-foreground leading-relaxed">
                Escríbenos a <a href="mailto:info@mudanzasreverte.es" class="underline">info@mudanzasreverte.es</a> para solicitar presupuestos o resolver cualquier duda. Te responderemos lo antes posible.
              </p>
            </div>
          </div>

          <!-- WHATSAPP -->
          <div class="flex items-start gap-6">
            <Icon name="mdi:chat-outline" class="w-14 h-14 !text-[2.75rem] shrink-0 text-primary" />
            <div>
              <h3 class="text-xl font-semibold">WhatsApp</h3>
              <p class="mt-2 text-sm text-muted-foreground leading-relaxed">
                Contacta por WhatsApp al <a href="https://wa.me/34611234567" target="_blank" class="underline">+34 611 234 567</a>.  
                Te atendemos directamente para facilitarte un presupuesto rápido y sin compromiso.
              </p>
            </div>
          </div>

          <!-- TELÉFONO -->
          <div class="flex items-start gap-6">
            <Icon name="mdi:phone-outline" class="w-14 h-14 !text-[2.75rem] shrink-0 text-primary" />
            <div>
              <h3 class="text-xl font-semibold">Teléfono</h3>
              <p class="mt-2 text-sm text-muted-foreground leading-relaxed">
                Llámanos al <a href="tel:+34956789321" class="underline">+34 956 789 321</a> para hablar directamente con nuestro equipo.  
                Estamos disponibles de lunes a viernes de 9:00 a 19:00 h.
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
        <!-- Izquierda -->
        <div class="lg:col-span-8">
          <h2 class="text-2xl font-semibold">Mudanzas Reverte</h2>
          <p class="mt-3 text-sm text-muted-foreground max-w-xl leading-relaxed">
            En <strong>Mudanzas Reverte</strong> nos dedicamos a hacer que tu mudanza sea sencilla, rápida y sin complicaciones.  
            Somos especialistas en mudanzas compartidas entre <strong>Cádiz y Madrid</strong>, ofreciendo precios justos, trato cercano y soluciones a medida.  
            También contamos con servicio de guardamuebles y transporte de motos en la misma ruta.
          </p>
        </div>

        <!-- Derecha -->
        <div class="lg:col-span-4">
          <div class="grid grid-cols-2 gap-10">
            <div>
              <h4 class="text-sm font-semibold mb-4">Enlaces</h4>
              <ul class="space-y-3 text-sm">
                <li><a href="/" class="hover:underline">Empresa</a></li>
                <li><a href="/servicios" class="hover:underline">Servicios</a></li>
                <li><a href="/contacto" class="hover:underline">Contacto</a></li>
                <li><a href="/sobre-nosotros" class="hover:underline">Sobre nosotros</a></li>
              </ul>
            </div>

            <div>
              <h4 class="text-sm font-semibold mb-4">Legal</h4>
              <ul class="space-y-3 text-sm">
                <li><a href="/aviso-legal" class="hover:underline">Aviso legal</a></li>
                <li><a href="/politica-de-privacidad" class="hover:underline">Política de privacidad</a></li>
                <li><a href="/politica-de-cookies" class="hover:underline">Política de cookies</a></li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <!-- Separador -->
      <hr class="mt-12 lg:mt-14 border-t border-black" />

      <!-- Barra inferior -->
      <div class="py-5 grid grid-cols-1 md:grid-cols-2 items-center">
        <p class="text-xs text-muted-foreground">
          © {{ currentYear }} Mudanzas Reverte. Todos los derechos reservados.
        </p>
        <div class="mt-4 md:mt-0 flex items-center justify-start md:justify-end">
          <a
            href="https://unfiniti.com"
            target="_blank"
            class="inline-flex items-center gap-2 bg-black text-white text-xs px-4 py-2 rounded-full"
          >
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
