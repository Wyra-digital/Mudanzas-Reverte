// server/api/content/wyra_digital/index.json.js
export default defineEventHandler(() => ({
  seo: {
    title: "Mudanzas Cádiz ↔ Madrid (Chiclana) | Portes compartidos, Guardamuebles y Transporte de Motos",
    description:
      "Mudanzas compartidas entre Cádiz y Madrid (también Chiclana). Portes económicos, guardamuebles en Cádiz y transporte de motos. Pide presupuesto y ahorra compartiendo espacio.",
    ogTitle:
      "Mudanzas Cádiz ↔ Madrid | Portes compartidos, Guardamuebles Cádiz, Transporte de Motos",
    ogDescription:
      "Especialistas en la ruta Madrid–Cádiz y Cádiz–Madrid. Portes compartidos, guardamuebles en Cádiz y envío de motos con precio ajustado.",
    ogImage: "https://picsum.photos/1200/630",
    twitterCard: "summary_large_image",
    canonical: "https://example.com/"
  },

  blocks: [
    // HERO 6
    {
      customComponent: "hero6",
      id: "hero-6",
      type: "hero",
      content: {
        eyebrow: { es: "Cádiz ↔ Madrid (incluye Chiclana)" },
        title: {
          es: "Mudanzas compartidas para pagar menos"
        },
        subtitle: {
          es: "Hacemos lo que mejor se nos da: mudanzas entre Madrid y Cádiz, sin vueltas. Viajes compartidos, precio honesto y trato de tú a tú. Guardamuebles en Cádiz y transporte de motos en la misma ruta."
        },
        buttons: [
          { text: { es: "Pedir presupuesto" }, link: "/contacto#contact-form-1", style: "primary" },
          { text: { es: "Ver servicios" }, link: "/servicios", style: "secondary" }
        ],
        image: { src: "https://picsum.photos/800/600", alt: { es: "Camión de mudanzas Cádiz Madrid" } }
      },
      style: { paddingTop: "large", paddingBottom: "large", textAlignment: "left", gridMaxWidth: "6xl" },
      settings: {
        customId: "hero-6",
        customClass:
          "[&_img]:!rounded-none [&_.rounded]:!rounded-none [&_.rounded-md]:!rounded-none [&_.rounded-lg]:!rounded-none [&_.rounded-xl]:!rounded-none [&_.rounded-2xl]:!rounded-none [&_.overflow-hidden]:!overflow-visible"
      }
    },

    // FEATURES 33 (fondo #EBEBEB)
    {
      customComponent: "features33",
      id: "features-33",
      type: "features",
      content: {
        eyebrow: { es: "Servicios en la ruta Cádiz ↔ Madrid" },
        title: { es: "Ahorra con portes compartidos y soluciones a medida" },
        subtitle: {
          es: "Sin rodeos: trabajamos la ruta Cádiz–Madrid y Madrid–Cádiz (incluye Chiclana). Si necesitas algo fuera, te lo decimos claro."
        },
        items: [
          {
            icon: "mdi:account-group",
            title: { es: "Mudanzas compartidas (colectivas)" },
            description: { es: "Compartimos el viaje con otros propietarios que van en tu misma ruta. Paga solo por el espacio que usas." },
            link: "/servicios",
            linkText: { es: "Cómo funciona" }
          },
          {
            icon: "mdi:warehouse",
            title: { es: "Guardamuebles en Cádiz" },
            description: { es: "Tu mercancía segura el tiempo que necesites. Tarifas claras y flexibles según volumen y estancia." },
            link: "/servicios",
            linkText: { es: "Ver tarifas" }
          },
          {
            icon: "mdi:motorbike",
            title: { es: "Transporte de motos" },
            description: { es: "Envío de motos en la ruta Cádiz ↔ Madrid. Precio aproximado sin letra pequeña y sujeción como toca." },
            link: "/servicios",
            linkText: { es: "Pedir precio" }
          },
          {
            icon: "mdi:cash-multiple",
            title: { es: "Portes económicos" },
            description: { es: "Portes baratos en Madrid y Cádiz ajustando fechas y compartiendo carga. Ideal para mudanzas pequeñas y estudiantes." },
            link: "/contacto#contact-form-1",
            linkText: { es: "Presupuesto rápido" }
          }
        ]
      },
      style: { paddingTop: "large", paddingBottom: "large", horizontalAlignment: "left", textAlignment: "left", gridMaxWidth: "7xl", columns: 4 },
      settings: {
        customId: "features-33",
        customClass:
          "[&>div.absolute.inset-0]:!bg-[#EBEBEB] " +
          "[&_img]:!rounded-none [&_.rounded]:!rounded-none [&_.rounded-md]:!rounded-none [&_.rounded-lg]:!rounded-none [&_.rounded-xl]:!rounded-none [&_.rounded-2xl]:!rounded-none [&_.overflow-hidden]:!overflow-visible"
      }
    },

    // TIMELINE 1 (iconos)
    {
      customComponent: "timeline1",
      id: "timeline-1",
      type: "timeline",
      content: {
        eyebrow: { es: "Así trabajamos" },
        title: { es: "De A a B, sin historias" },
        subtitle: { es: "Te damos precio, protegemos tus cosas y las movemos entre Cádiz y Madrid con fechas pactadas. Si podemos ahorrar juntos, mejor." },
        buttons: [{ text: { es: "Pedir presupuesto" }, link: "/contacto#contact-form-1", style: "primary" }],
        items: [
          { icon: "mdi:clipboard-text", title: { es: "1 · Presupuesto sin lío" }, description: { es: "Cuéntanos origen, destino y volumen. Te damos precio real para la ruta Cádiz ↔ Madrid (incluye Chiclana)." } },
          { icon: "mdi:archive-outline", title: { es: "2 · Embalaje opcional" }, description: { es: "¿Lo empaquetas tú o lo hacemos nosotros? Materiales de protección y montaje básico si lo necesitas." } },
          { icon: "mdi:truck-delivery", title: { es: "3 · Viaje compartido" }, description: { es: "Agrupamos cargas para bajar el coste. Misma ruta, más ahorro. Avisamos con hora aprox. de recogida/entrega." } },
          { icon: "mdi:check-circle", title: { es: "4 · Entrega cuando toca" }, description: { es: "Descarga, colocación básica y revisión final. Sin sorpresas." } }
        ]
      },
      style: { paddingTop: "large", paddingBottom: "large", textAlignment: "left", gridMaxWidth: "6xl" },
      settings: {
        customId: "timeline-1",
        customClass:
          "[&_img]:!rounded-none [&_.rounded]:!rounded-none [&_.rounded-md]:!rounded-none [&_.rounded-lg]:!rounded-none [&_.rounded-xl]:!rounded-none [&_.rounded-2xl]:!rounded-none [&_.overflow-hidden]:!overflow-visible"
      }
    },

    // FEATURES 32 (fondo #EBEBEB + 4 columnas)
    {
      customComponent: "features32",
      id: "portfolio",
      type: "portfolio",
      content: {
        eyebrow: { es: "Para cada caso" },
        title: { es: "Mudanzas pequeñas, estudiantes y muebles sueltos" },
        subtitle: { es: "Si es Cádiz ↔ Madrid, lo movemos. Desde un dormitorio a un piso completo. Y si llevas moto, también." },
        viewAllText: { es: "Ver más" },
        items: [
          {
            title: { es: "Mudanza compartida Cádiz ↔ Madrid" },
            description: { es: "Lo más económico cuando no tienes prisa: compartes viaje y pagas lo justo." },
            tags: [{ es: "mudanzas compartidas" }, { es: "portes compartidos Madrid" }],
            link: "/servicios",
            linkText: { es: "Detalles" }
          },
          {
            title: { es: "Mudanza para estudiantes" },
            description: { es: "Fechas flexibles, precio honesto y ayuda en destino. Perfecto para ida y vuelta de curso." },
            tags: [{ es: "portes baratos Madrid" }],
            link: "/servicios",
            linkText: { es: "Detalles" }
          },
          {
            title: { es: "Guardamuebles en Cádiz" },
            description: { es: "Deja tus cosas a buen recaudo el tiempo que necesites. Presupuesto por volumen y estancia." },
            tags: [{ es: "guardamuebles Cádiz" }],
            link: "/servicios",
            linkText: { es: "Tarifas" }
          },
          {
            title: { es: "Transporte de motos" },
            description: { es: "Traslado de motos en la ruta Cádiz–Madrid. Precio aproximado sin letra pequeña." },
            tags: [{ es: "transporte motos" }],
            link: "/servicios",
            linkText: { es: "Precio" }
          }
        ]
      },
      style: {
        paddingTop: "large",
        paddingBottom: "large",
        horizontalAlignment: "left",
        textAlignment: "left",
        gridMaxWidth: "7xl",
        columns: 4,
        itemsPerPage: 4,
        enableViewAll: true
      },
      settings: {
        customId: "features-32",
        customClass:
          "[&>div.absolute.inset-0]:!bg-[#EBEBEB] " +
          "[&_img]:!rounded-none [&_.rounded]:!rounded-none [&_.rounded-md]:!rounded-none [&_.rounded-lg]:!rounded-none [&_.rounded-xl]:!rounded-none [&_.rounded-2xl]:!rounded-none [&_.overflow-hidden]:!overflow-visible"
      }
    },

    // HEROCUSTOM
    {
      customComponent: "herocustom",
      id: "herocustom",
      type: "hero",
      content: {
        eyebrow: { es: "Tu bolsillo lo nota" },
        title: { es: "Compartimos viaje, compartimos gastos" },
        subtitle: {
          es: "La idea es simple: si otro propietario va en tu misma ruta, viajáis juntos. Menos coste, mismo cuidado. Así salen los números."
        },
        buttons: [
          { text: { es: "Calcular precio" }, link: "/contacto#contact-form-1", style: "primary" },
          { text: { es: "Más sobre nosotros" }, link: "/sobre", style: "secondary" }
        ],
        image: { src: "https://picsum.photos/800/600", alt: { es: "Portes compartidos Madrid Cádiz" } }
      },
      style: { paddingTop: "large", paddingBottom: "large", textAlignment: "left", gridMaxWidth: "6xl" },
      settings: {
        customId: "herocustom",
        customClass:
          "[&_img]:!rounded-none [&_.rounded]:!rounded-none [&_.rounded-md]:!rounded-none [&_.rounded-lg]:!rounded-none [&_.rounded-xl]:!rounded-none [&_.rounded-2xl]:!rounded-none [&_.overflow-hidden]:!overflow-visible"
      }
    },

    // CTA 4 (fondo #EBEBEB)
    {
      customComponent: "cta4",
      id: "cta-4",
      type: "cta",
      content: {
        title: { es: "¿Hacemos números?" },
        subtitle: {
          es: "Dinos qué mueves y cuándo. Te pasamos presupuesto real para Cádiz ↔ Madrid, sin compromisos y sin humo."
        },
        buttons: [
          { text: { es: "Solicitar presupuesto" }, link: "/contacto#contact-form-1" },
          { text: { es: "Llamar ahora" }, link: "tel:+34123456789" }
        ]
      },
      style: { paddingTop: "large", paddingBottom: "large", minHeight: 640 },
      settings: {
        customId: "cta-4",
        customClass:
          "[&>div.absolute.inset-0]:!bg-[#EBEBEB] " +
          "[&_img]:!rounded-none [&_.rounded]:!rounded-none [&_.rounded-md]:!rounded-none [&_.rounded-lg]:!rounded-none [&_.rounded-xl]:!rounded-none [&_.rounded-2xl]:!rounded-none [&_.overflow-hidden]:!overflow-visible"
      }
    },

    // FAQS 1
    {
      customComponent: "faqs1",
      id: "faqs-1",
      type: "faqs",
      content: {
        title: { es: "Dudas rápidas" },
        subtitle: { es: "Si es Cádiz ↔ Madrid, lo resolvemos." },
        items: [
          {
            question: { es: "¿Hacéis rutas fuera de Cádiz ↔ Madrid?" },
            answer: { es: "No. Estamos centrados en Cádiz–Madrid (incluye Chiclana). Así optimizamos tiempos y precios. Si no es tu ruta, te lo decimos claro." }
          },
          {
            question: { es: "¿Cómo funciona una mudanza compartida?" },
            answer: { es: "Agrupamos cargas de varios clientes en la misma ruta. Cada uno paga solo por el espacio que usa. Es la forma más económica de mover tus cosas." }
          },
          {
            question: { es: "Transporte de motos: precio aproximado" },
            answer: { es: "Depende del modelo, fechas y si compartes viaje. Te damos una cifra realista sin rodeos y con sujeción segura." }
          },
          {
            question: { es: "¿Tenéis guardamuebles?" },
            answer: { es: "Sí, en Cádiz. Espacio seguro por semanas o meses. Calculamos precio según volumen y tiempo de estancia." }
          }
        ],
        bottomTitle: { es: "¿Listo para moverlo?" },
        bottomSubtitle: { es: "Cuéntanos lo básico y te respondemos en menos de 24 horas." },
        bottomButtonText: { es: "Pedir presupuesto" }
      },
      style: { paddingTop: "large", paddingBottom: "large", horizontalAlignment: "center", textAlignment: "center", gridMaxWidth: "2xl", headerMaxWidth: "2xl" },
      settings: {
        customId: "faqs-1",
        customClass:
          "[&_img]:!rounded-none [&_.rounded]:!rounded-none [&_.rounded-md]:!rounded-none [&_.rounded-lg]:!rounded-none [&_.rounded-xl]:!rounded-none [&_.rounded-2xl]:!rounded-none [&_.overflow-hidden]:!overflow-visible"
      }
    }
  ]
}));
