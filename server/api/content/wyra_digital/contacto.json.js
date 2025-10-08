// server/api/content/wyra_digital/contacto.json.js
export default defineEventHandler(() => ({
  seo: {
    title: "Contacto | Mudanzas Reverte — Cádiz ↔ Madrid (incluye Chiclana)",
    description:
      "Pide presupuesto para tu mudanza entre Cádiz y Madrid. Viajes compartidos para ahorrar, guardamuebles en Cádiz y transporte de motos. Te respondemos en menos de 24h.",
    ogTitle: "Contacto | Mudanzas Reverte",
    ogDescription:
      "Cuéntanos qué mueves y cuándo. Ruta Cádiz ↔ Madrid, precios honestos y fechas que se cumplen.",
    ogImage: "https://picsum.photos/1200/630",
    twitterCard: "summary_large_image",
    canonical: "https://example.com/contacto"
  },

  blocks: [
    // HERO 6
    {
      customComponent: "hero6",
      id: "hero-6",
      type: "hero",
      content: {
        eyebrow: { es: "Hablemos" },
        title: { es: "Tu mudanza Cádiz ↔ Madrid, sin rodeos" },
        subtitle: {
          es: "Dinos qué necesitas mover y cuándo. En Mudanzas Reverte te damos un precio realista para la ruta Cádiz–Madrid (incluye Chiclana) y te proponemos fecha. Si podemos compartir viaje, ahorras."
        },
        buttons: [
          { text: { es: "Pedir presupuesto" }, link: "#contact-form-1", style: "primary" },
          { text: { es: "Volver al inicio" }, link: "/", style: "secondary" }
        ],
        image: { src: "https://ik.imagekit.io/unfiniti/mudanzas-reverte/una-mujer-joven-y-hermosa-hace-sus-notas-y-planes-en-su-nuevo-apartamento-plano-mujer-joven-empacando-una-caja-de-carton-concepto-de-casa-movil.jpg?w-1024&h-1024", alt: { es: "Camión de mudanzas Cádiz Madrid" } }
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
    // CONTACT 1
    {
      customComponent: "contact1",
      id: "contact-form-1",
      type: "form",
      content: {
        eyebrow: { es: "Presupuesto rápido" },
        title: { es: "Cuéntanos lo básico" },
        subtitle: {
          es: "En el menor tiempo posible te responderemos con precio y fecha orientativa."
        },

        // labels y placeholders
        labels: {
          name: { es: "Nombre y apellidos" },
          email: { es: "Correo electrónico" },
          message: { es: "Detalles de la mudanza" },
          terms: { es: "Acepto la" },
          termsLink: { es: "Política de Privacidad" }
        },
        placeholders: {
          name: { es: "Tu nombre completo" },
          email: { es: "tu@email.com" },
          message: {
            es: "Origen y destino (Cádiz/Madrid), volumen aproximado (cajas, muebles, moto…), fecha estimada y si quieres viaje compartido."
          }
        },

        // textos de acción/estado
        submitText: { es: "Enviar solicitud" },
        submittingText: { es: "Enviando..." },
        successText: { es: "¡Gracias! Te contactamos en menos de 24h." }
      },
      style: {
        paddingTop: "xlarge",
        paddingBottom: "xlarge",
        horizontalAlignment: "center",
        textAlignment: "center",
        headerMaxWidth: "md",
        gridMaxWidth: "6xl"
      },
      settings: {
        customId: "contact-form-1",
        customClass: "[&_img]:!rounded-none"
      }
    }
  ]
}))
