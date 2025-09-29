// server/api/content/wyra_digital/servicios.json.js
export default defineEventHandler(() => ({
  seo: {
    title: "Servicios: Portes y mudanzas compartidas, Guardamuebles y Transporte de Motos",
    description:
      "Mudanzas compartidas económicas Madrid ↔ Chiclana (Cádiz), guardamuebles en Cádiz y transporte de motos a nivel nacional. Portes baratos en Madrid y Cádiz. Pide precio ahora.",
    ogTitle:
      "Portes y mudanzas compartidas | Guardamuebles Cádiz | Transporte de motos",
    ogDescription:
      "Ahorra con mudanzas colectivas/compartidas, guarda tus muebles en Cádiz y envía tu moto con agencia especializada. Presupuestos rápidos y tarifas ajustadas.",
    ogImage: "https://picsum.photos/1200/630",
    twitterCard: "summary_large_image",
    canonical: "https://example.com/servicios"
  },

  blocks: [
    // HERO 6
    {
      customComponent: "hero6",
      id: "hero-6",
      type: "hero",
      content: {
        eyebrow: { es: "Servicios de mudanza y transporte" },
        title: {
          es: "Mudanzas compartidas, guardamuebles en Cádiz y transporte de motos"
        },
        subtitle: {
          es: "Portes y mudanzas económicas entre Madrid y Chiclana (Cádiz). Ahorra con mudanzas colectivas/compartidas, guarda tus muebles con seguridad en Cádiz y envía tu moto a nivel nacional con tarifas ajustadas."
        },
        buttons: [
          { text: { es: "Pedir presupuesto" }, link: "/contacto#contact-form-1", style: "primary" },
          { text: { es: "Cómo funciona" }, link: "/sobre", style: "secondary" }
        ],
        image: { src: "https://picsum.photos/800/600", alt: { es: "Servicios de mudanza y transporte en Madrid y Cádiz" } }
      },
      style: { paddingTop: "large", paddingBottom: "large", textAlignment: "left", gridMaxWidth: "6xl" },
      settings: { customId: "hero-6", customClass: "[&_img]:!rounded-none" }
    },

    // FEATURES 33 - gris (servicios principales)
    {
      customComponent: "features33",
      id: "features-33-gray",
      type: "features",
      content: {
        eyebrow: { es: "Portes y mudanzas económicas" },
        title: { es: "Nuestros servicios principales" },
        subtitle: {
          es: "Especialistas en mudanzas compartidas económicas y mudanzas colectivas, guardamuebles en Cádiz con tarifas claras y transporte de motos a nivel nacional."
        },
        items: [
          {
            icon: "mdi:account-group",
            title: { es: "Mudanzas compartidas (colectivas)" },
            description: {
              es: "Portes compartidos en Madrid y rutas Madrid ↔ Chiclana (Cádiz). Ahorra con mudanzas nacionales compartidas: pagas solo por el espacio que usas."
            },
            link: "#mudanzas-compartidas",
            linkText: { es: "Ver detalles" }
          },
          {
            icon: "mdi:warehouse",
            title: { es: "Guardamuebles en Cádiz" },
            description: {
              es: "Guardamuebles en Cádiz y Chiclana: espacios seguros para cortas y largas estancias. Consulta precios y tarifas según volumen y tiempo."
            },
            link: "#guardamuebles",
            linkText: { es: "Tarifas guardamuebles" }
          },
          {
            icon: "mdi:motorbike",
            title: { es: "Transporte de motos nacional" },
            description: {
              es: "Agencia de transportes para motos. Envío de moto a precio ajustado, fletes en moto y traslado seguro a nivel nacional."
            },
            link: "#transporte-motos",
            linkText: { es: "Precio aproximado" }
          },
          {
            icon: "mdi:cash-multiple",
            title: { es: "Portes baratos Madrid y Cádiz" },
            description: {
              es: "Portes y mudanzas económicas para particulares y estudiantes. Presupuestos rápidos, fechas flexibles y opciones low-cost."
            },
            link: "/contacto#contact-form-1",
            linkText: { es: "Solicitar presupuesto" }
          }
        ]
      },
      style: { paddingTop: "large", paddingBottom: "large", gridMaxWidth: "7xl", columns: 4 },
      settings: {
        customId: "features-33-gray",
        customClass: "[&>div.absolute.inset-0]:!bg-[#EBEBEB] [&_img]:!rounded-none"
      }
    },

    // FEATURES 33 - normal (beneficios + keywords long-tail)
    {
      customComponent: "features33",
      id: "features-33",
      type: "features",
      content: {
        eyebrow: { es: "Ventajas de elegirnos" },
        title: { es: "Ahorro real y servicio profesional" },
        subtitle: {
          es: "Combinamos fletes compartidos con planificación eficiente para ofrecer portes baratos en Madrid y Cádiz sin renunciar a la calidad."
        },
        items: [
          {
            icon: "mdi:scale-balance",
            title: { es: "Precios ajustados y transparentes" },
            description: {
              es: "Presupuestos de mudanzas claros. Opciones de portes económicos Cádiz y Madrid capital, con mudanzas pequeñas nacionales."
            },
            link: "/contacto#contact-form-1",
            linkText: { es: "Pedir precio" }
          },
          {
            icon: "mdi:map-marker-path",
            title: { es: "Rutas Madrid ↔ Chiclana (Cádiz)" },
            description: {
              es: "Portes Madrid–Chiclana y Chiclana–Madrid. Ideal para mudanzas colectivas y mudanzas compartidas económicas."
            },
            link: "/sobre",
            linkText: { es: "Ver rutas" }
          },
          {
            icon: "mdi:archive-outline",
            title: { es: "Embalaje y protección" },
            description: {
              es: "Servicio de embalaje para mudanzas disponible: cajas, mantas y protección para muebles. Opcional en tu presupuesto."
            },
            link: "/servicios",
            linkText: { es: "Cómo embalamos" }
          },
          {
            icon: "mdi:account-search",
            title: { es: "Cerca de ti" },
            description: {
              es: "Si buscas compañías de mudanzas cerca de mí en Madrid o Cádiz, somos tu opción: portes y mudanzas nacionales económicas."
            },
            link: "/contacto#contact-form-1",
            linkText: { es: "Hablar ahora" }
          }
        ]
      },
      style: { paddingTop: "large", paddingBottom: "large", gridMaxWidth: "7xl", columns: 4 },
      settings: { customId: "features-33", customClass: "[&_img]:!rounded-none" }
    },

    // GALLERY CUSTOM 1 (ejemplos/trabajos)
    {
      customComponent: "gallerycustom1",
      id: "gallery-1",
      type: "gallery",
      content: {
        title: { es: "Trabajos recientes" },
        subtitle: {
          es: "Mudanzas compartidas, traslados de estudiantes, portes económicos y transporte de motos entre Madrid y Cádiz."
        },
        images: [
          { src: "https://picsum.photos/900/900?random=11", alt: { es: "Mudanza compartida Madrid" } },
          { src: "https://picsum.photos/400/400?random=12", alt: { es: "Portes baratos Madrid particulares" } },
          { src: "https://picsum.photos/400/400?random=13", alt: { es: "Guardamuebles Cádiz" } },
          { src: "https://picsum.photos/400/400?random=14", alt: { es: "Mudanzas colectivas Cádiz" } },
          { src: "https://picsum.photos/400/400?random=15", alt: { es: "Transporte de motos nacional" } },
          { src: "https://picsum.photos/400/400?random=16", alt: { es: "Fletes y mudanzas económicas" } },
          { src: "https://picsum.photos/400/400?random=17", alt: { es: "Mudanzas pequeñas nacionales" } },
          { src: "https://picsum.photos/400/400?random=18", alt: { es: "Portes Cádiz" } },
          { src: "https://picsum.photos/400/400?random=19", alt: { es: "Mudanzas Madrid–Chiclana" } },
          { src: "https://picsum.photos/900/900?random=20", alt: { es: "Portes compartidos Madrid" } }
        ]
      },
      style: { paddingTop: "large", paddingBottom: "large", gridMaxWidth: "7xl", headerMaxWidth: "2xl" },
      settings: { customId: "gallery-1", customClass: "[&_img]:!rounded-none" }
    },

    // CTA 4 - gris
    {
      customComponent: "cta4",
      id: "cta-4-gray",
      type: "cta",
      content: {
        title: { es: "¿Quieres ahorrar con mudanzas compartidas?" },
        subtitle: {
          es: "Cuéntanos tu ruta y volumen. Te damos un precio aproximado para portes compartidos en Madrid, mudanzas colectivas y transporte de motos. Guardamuebles en Cádiz disponible."
        },
        buttons: [
          { text: { es: "Solicitar presupuesto" }, link: "/contacto#contact-form-1" },
          { text: { es: "Llamar ahora" }, link: "tel:+34123456789" }
        ]
      },
      style: { paddingTop: "large", paddingBottom: "large", minHeight: 640 },
      settings: {
        customId: "cta-4-gray",
        customClass: "[&>div.absolute.inset-0]:!bg-[#EBEBEB] [&_img]:!rounded-none"
      }
    },

    // FAQS 1
    {
      customComponent: "faqs1",
      id: "faqs-1",
      type: "faqs",
      content: {
        title: { es: "Preguntas frecuentes" },
        subtitle: { es: "Respuestas rápidas sobre precios, rutas y servicios." },
        items: [
          {
            question: { es: "¿Qué es una mudanza compartida o colectiva?" },
            answer: {
              es: "Agrupamos varios clientes en un mismo trayecto para repartir costes. Es la forma más económica de hacer mudanzas nacionales compartidas (Madrid–Cádiz)."
            }
          },
          {
            question: { es: "¿Hacéis portes compartidos Madrid ↔ Chiclana (Cádiz)?" },
            answer: { es: "Sí. Tenemos rutas regulares Madrid–Chiclana y retorno. Pregunta por fechas disponibles para aprovechar portes económicos." }
          },
          {
            question: { es: "Transporte de motos: precio aproximado" },
            answer: {
              es: "El precio depende de la ruta, fechas y tipo de moto. Como agencia de transportes para motos, te daremos un presupuesto ajustado y opciones de flete."
            }
          },
          {
            question: { es: "Guardamuebles Cádiz: ¿precios y tarifas?" },
            answer: {
              es: "Ofrecemos guardamuebles en Cádiz con tarifas por volumen y tiempo de estancia. Solicita presupuesto para recibir precios detallados."
            }
          },
          {
            question: { es: "¿Hacéis portes y mudanzas baratas en Madrid para particulares?" },
            answer: {
              es: "Sí. Portes baratos Madrid para particulares y estudiantes, con opciones low-cost y mudanzas pequeñas nacionales."
            }
          }
        ],
        bottomTitle: { es: "¿Listo para tu presupuesto?" },
        bottomSubtitle: { es: "Te respondemos en menos de 24 horas con varias opciones de precio." },
        bottomButtonText: { es: "Pedir presupuesto" }
      },
      style: {
        paddingTop: "large",
        paddingBottom: "large",
        horizontalAlignment: "center",
        textAlignment: "center",
        gridMaxWidth: "2xl",
        headerMaxWidth: "2xl"
      },
      settings: { customId: "faqs-1", customClass: "[&_img]:!rounded-none" }
    }
  ]
}));
