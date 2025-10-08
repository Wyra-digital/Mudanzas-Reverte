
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
        title: { es: "Mudanzas compartidas, guardamuebles en Cádiz y transporte de motos" },
        subtitle: {
          es: "Portes y mudanzas económicas entre Madrid y Chiclana (Cádiz). Ahorra con mudanzas colectivas/compartidas, guarda tus muebles con seguridad en Cádiz y envía tu moto a nivel nacional con tarifas ajustadas."
        },
        buttons: [
          { text: { es: "Pedir presupuesto" }, link: "/contacto#contact-form-1", style: "primary" },
          { text: { es: "Cómo funciona" }, link: "/sobre", style: "secondary" }
        ],
        image: { src: "https://ik.imagekit.io/unfiniti/mudanzas-reverte/WhatsApp%20Image%202025-09-12%20at%2010.42.19.jpeg?w-1024&h-1024", alt: { es: "Camión de mudanzas Cádiz Madrid" } }
      },
      style: {
        paddingTop: "large",
        paddingBottom: "large",
        textAlignment: "left",
        gridMaxWidth: "6xl",
        fullHeight: true,   // ← desactiva pantalla completa
        minHeight: 620       // ← altura mínima 
      },
      settings: {
        customId: "hero-6",
        customClass:
          "[&_p]:pl-4 sm:[&_p]:pl-6 lg:[&_p]:pl-8 xl:[&_p]:pl-12 " +
          "[&_h1]:pl-4 sm:[&_h1]:pl-6 lg:[&_h1]:pl-8 xl:[&_h1]:pl-12 " +
          "[&_div.flex]:pl-4 sm:[&_div.flex]:pl-6 lg:[&_div.flex]:pl-8 xl:[&_div.flex]:pl-12 " +
          "[&_img]:!rounded-none [&_.rounded]:!rounded-none [&_.rounded-md]:!rounded-none [&_.rounded-lg]:!rounded-none [&_.rounded-xl]:!rounded-none [&_.rounded-2xl]:!rounded-none [&_.overflow-hidden]:!overflow-visible"
      }
    },

    // FEATURES 33 
    {
      customComponent: "features33",
      id: "features-33-ventajas",
      type: "features",
      content: {
        eyebrow: { es: "¿Por qué Mudanzas Reverte?" },
        title: { es: "Ventajas claras para tu mudanza Madrid ↔ Cádiz" },
        subtitle: {
          es: "Ruta especializada, ahorro real y trato directo. Te lo ponemos fácil para moverlo todo con seguridad y fechas que se cumplen."
        },
        items: [
          {
            icon: "mdi:cash-check",
            title: { es: "Ahorro con viaje compartido" },
            description: { es: "Pagas solo por el espacio que usas. Optimizamos la carga para ajustar el precio sin comprometer la seguridad." },
            link: "/contacto#contact-form-1",
            linkText: { es: "Pedir presupuesto" }
          },
          {
            icon: "mdi:map-marker-path",
            title: { es: "Ruta Madrid ↔ Cádiz (incluye Chiclana)" },
            description: { es: "Nos centramos en una sola ruta para ser más eficientes: tiempos claros, menos imprevistos y mejor tarifa." },
            link: "/sobre",
            linkText: { es: "Cómo trabajamos" }
          },
          {
            icon: "mdi:shield-check",
            title: { es: "Cuidado y seguridad" },
            description: { es: "Protegemos tus enseres con materiales adecuados y manipulación profesional. Entrega cuando toca, sin sorpresas." },
            link: "/servicios",
            linkText: { es: "Ver servicios" }
          },
          {
            icon: "mdi:account-heart",
            title: { es: "Trato directo y honesto" },
            description: { es: "Presupuesto realista, comunicación clara y seguimiento. Si podemos ahorrar juntos, te lo decimos." },
            link: "/contacto#contact-form-1",
            linkText: { es: "Contactar" }
          }
        ]
      },
      style: {
        paddingTop: "large",
        paddingBottom: "large",
        horizontalAlignment: "center",
        textAlignment: "center",
        gridMaxWidth: "7xl",
        columns: 4
      },
      settings: {
        customId: "features-33-ventajas",
        customClass:
          "[&>div.absolute.inset-0]:!bg-[#EBEBEB] " +
          "[&_img]:!rounded-none [&_.rounded]:!rounded-none [&_.rounded-md]:!rounded-none [&_.rounded-lg]:!rounded-none [&_.rounded-xl]:!rounded-none [&_.rounded-2xl]:!rounded-none [&_.overflow-hidden]:!overflow-visible"
      }
    },

      // FEATURES 32 
      {
        customComponent: "features32",
        id: "portfolio",
        type: "portfolio",
        content: {
          eyebrow: { es: "Para cada caso" },
          title: { es: "Nuestros servicios principales" },
          subtitle: {
            es: "Especialistas en mudanzas compartidas económicas, guardamuebles en Chiclana (Cádiz) y transporte de motos en la misma ruta."
          },
          viewAllText: { es: "Ver más" },
          items: [
            {
              title: { es: "Mudanzas compartidas (colectivas)" },
              description: {
                es: "Portes compartidos en Madrid y rutas Madrid ↔ Chiclana (Cádiz). Ahorra con mudanzas nacionales compartidas: pagas solo por el espacio que usas."
              },
              tags: [{ es: "mudanzas compartidas" }, { es: "portes compartidos" }],
              link: "#mudanzas-compartidas",
              linkText: { es: "Ver detalles" },
              image: {
                src: "https://ik.imagekit.io/unfiniti/mudanzas-reverte/WhatsApp%20Image%202025-09-12%20at%2010.42.19.jpeg?w-1024&h-1024",
                alt: { es: "Mudanzas compartidas Madrid Cádiz" }
              }
            },
            {
              title: { es: "Guardamuebles en Cádiz" },
              description: {
                es: "Guardamuebles en Cádiz y Chiclana: espacios seguros para cortas y largas estancias. Consulta precios y tarifas según volumen y tiempo."
              },
              tags: [{ es: "guardamuebles Cádiz" }, { es: "Chiclana" }],
              link: "#guardamuebles",
              linkText: { es: "Tarifas guardamuebles" },
              image: {
                src: "https://ik.imagekit.io/unfiniti/mudanzas-reverte/Captura%20de%20pantalla%202025-10-08%20090101.png?w-1024&h-1024",
                alt: { es: "Guardamuebles en Chiclana" }
              }
            },
            {
              title: { es: "Transporte de motos nacional" },
              description: {
                es: "Agencia de transportes para motos. Envío de moto a precio ajustado, fletes y traslado seguro a nivel nacional."
              },
              tags: [{ es: "transporte de motos" }],
              link: "#transporte-motos",
              linkText: { es: "Precio aproximado" },
              image: {
                src: "https://ik.imagekit.io/unfiniti/mudanzas-reverte/scooter-estacionado-en-una-calle-urbana-transporte-sostenible-ecomovilidad.jpg?w-1024&h-1024",
                alt: { es: "Transporte de motos Madrid Cádiz" }
              }
            },
            {
              title: { es: "Portes baratos Madrid y Cádiz" },
              description: {
                es: "Portes y mudanzas económicas para particulares. Presupuestos rápidos, fechas flexibles y opciones low-cost."
              },
              tags: [{ es: "portes baratos" }],
              link: "/contacto#contact-form-1",
              linkText: { es: "Solicitar presupuesto" },
              image: {
                src: "https://ik.imagekit.io/unfiniti/mudanzas-reverte/hombre-anonimo-con-cajas-de-carton%20(1).jpg?w-1024&h-1024",
                alt: { es: "Portes baratos Madrid y Cádiz" }
              }
            }
          ]
        },
        style: {
          paddingTop: "large",
          paddingBottom: "large",
          horizontalAlignment: "center",
          textAlignment: "center",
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
      

    // GALLERY CUSTOM 1 
    {
      customComponent: "gallerycustom1",
      id: "gallery-1",
      type: "gallery",
      content: {
        eyebrow: { es: "Antes y después" },
        title: { es: "Trabajos recientes" },
        subtitle: {
          es: "Mudanzas compartidas, portes económicos y transporte de motos en la ruta Madrid ↔ Cádiz."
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
      style: {
        paddingTop: "large",
        paddingBottom: "large",
        horizontalAlignment: "center",
        textAlignment: "center",
        gridMaxWidth: "7xl",
        headerMaxWidth: "2xl"
      },
      settings: {
        customId: "gallery-1",
        customClass:
          
          "[&_h2]:text-3xl sm:[&_h2]:text-4xl lg:[&_h2]:text-5xl [&_h2]:font-bold [&_h2]:tracking-tight " +
          "[&_img]:!rounded-none"
      }
    },

    // CTA 4 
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
      style: { paddingTop: "large", paddingBottom: "large", minHeight: 400, backgroundColor: "#EBEBEB" },
      settings: {
        customId: "cta-4-gray",
        customClass:
          "[&_h1]:text-3xl sm:[&_h1]:text-4xl lg:[&_h1]:text-5xl [&_h1]:font-bold [&_h1]:tracking-tight"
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
