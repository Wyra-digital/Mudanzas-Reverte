// server/api/content/wyra_digital/sobre.json.js
export default defineEventHandler(() => ({
  seo: {
    title: "Sobre Mudanzas Reverte | Cádiz ↔ Madrid (incluye Chiclana)",
    description:
      "Conoce Mudanzas Reverte: especialistas en la ruta Cádiz ↔ Madrid. Portes compartidos para ahorrar, guardamuebles en Cádiz y trato cercano.",
    ogTitle: "Sobre Mudanzas Reverte | Especialistas en Cádiz ↔ Madrid",
    ogDescription:
      "Historia, valores y forma de trabajar de Mudanzas Reverte. Rutas Cádiz–Madrid, viajes compartidos y servicio con precio honesto.",
    ogImage: "https://picsum.photos/1200/630",
    twitterCard: "summary_large_image",
    canonical: "https://example.com/sobre"
  },

  blocks: [
    // HERO 6 
    {
      customComponent: "hero6",
      id: "hero-6",
      type: "hero",
      content: {
        eyebrow: { es: "Mudanzas Reverte" },
        title: { es: "De Cádiz a Madrid. De Madrid a Cádiz. Y punto." },
        subtitle: {
          es: "Nos centramos en una sola ruta para hacerlo mejor y más barato: Cádiz ↔ Madrid (incluye Chiclana). Somos de cumplir, de proteger tus cosas y de hablar claro."
        },
        buttons: [
          { text: { es: "Pedir presupuesto" }, link: "/contacto#contact-form-1", style: "primary" },
          { text: { es: "Ver servicios" }, link: "/servicios", style: "secondary" }
        ],
        image: { src: "https://picsum.photos/800/600", alt: { es: "Camión de mudanzas Cádiz Madrid" } }
      },
      style: {
        paddingTop: "large",
        paddingBottom: "large",
        textAlignment: "left",
        gridMaxWidth: "6xl",
        fullHeight: false,   // ← desactiva pantalla completa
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

    // HEROCUSTOM 
    {
      customComponent: "herocustom",
      id: "herocustom-gray",
      type: "hero",
      content: {
        eyebrow: { es: "Quiénes somos" },
        title: { es: "Somos de palabra, de horarios y de cuidar lo tuyo" },
        subtitle: {
          es: "En Mudanzas Reverte llevamos años moviendo hogares y negocios entre Cádiz y Madrid. Trabajamos con viajes compartidos para que pagues lo justo. Si algo no encaja, te lo decimos sin rodeos."
        },
        buttons: [
          { text: { es: "Conócenos" }, link: "#equipo", style: "primary" },
          { text: { es: "Contacto" }, link: "/contacto#contact-form-1", style: "secondary" }
        ],
        image: { src: "https://picsum.photos/800/600", alt: { es: "Ruta Cádiz Madrid" } }
      },
      style: { paddingTop: "large", paddingBottom: "large", textAlignment: "left", gridMaxWidth: "6xl" ,  backgroundColor: "#EBEBEB"  },
      settings: {
        customId: "herocustom-gray",
        customClass:
          "[&>div.absolute.inset-0]:!bg-[#EBEBEB] " +  
          "[&_p]:pl-4 sm:[&_p]:pl-6 lg:[&_p]:pl-8 xl:[&_p]:pl-12 " +
          "[&_h1]:pl-4 sm:[&_h1]:pl-6 lg:[&_h1]:pl-8 xl:[&_h1]:pl-12 " +
          "[&_div.flex]:pl-4 sm:[&_div.flex]:pl-6 lg:[&_div.flex]:pl-8 xl:[&_div.flex]:pl-12 " +
         
          "[&_img]:!rounded-none [&_.rounded]:!rounded-none [&_.rounded-md]:!rounded-none [&_.rounded-lg]:!rounded-none [&_.rounded-xl]:!rounded-none [&_.rounded-2xl]:!rounded-none [&_.overflow-hidden]:!overflow-visible " +
          
          "[&_a]:rounded-none [&_button]:rounded-none [&_a]:h-9 [&_a]:px-4"
      }
    },

    // TESTIMONIALS 
    {
      customComponent: "testimonial5",
      id: "testimonials-1",
      type: "testimonials",
      content: {
        eyebrow: { es: "Opiniones reales" },
        title: { es: "Lo que dicen de Mudanzas Reverte" },
        subtitle: { es: "Opiniones reales de clientes que han hecho la ruta Cádiz ↔ Madrid con nosotros." },
        items: [
          {
            rating: 5,
            quote: { es: "Compartí viaje y me ahorré un buen pico. Puntuales y cuidadosos. Repetiría sin dudar." },
            name: { es: "Alejandro G." },
            role: { es: "Mudanza Cádiz → Madrid" }
          },
          {
            rating: 5,
            quote: { es: "Guardaron mis muebles en Cádiz un mes y llegaron perfectos a Madrid. Comunicación de 10." },
            name: { es: "Laura M." },
            role: { es: "Guardamuebles + entrega" }
          },
          {
            rating: 5,
            quote: { es: "Moví una moto y varias cajas. Precio cerrado y sujeción impecable. Muy profesionales." },
            name: { es: "Iván R." },
            role: { es: "Transporte de moto" }
          },
          {
            rating: 5,
            quote: { es: "Soy estudiante y ajustaron fechas a examen. Gente cercana y precio honesto." },
            name: { es: "María M." },
            role: { es: "Mudanza Madrid ↔ Cádiz" }
          },
          {
            rating: 5,
            quote: { es: "Sin sorpresas: lo que prometen, lo cumplen. Cuidaron muebles delicados como si fueran suyos." },
            name: { es: "Rafa C." },
            role: { es: "Mudanza Cádiz → Madrid" }
          },
          {
            rating: 5,
            quote: { es: "Viaje compartido, entrega a tiempo y gran coordinación. Muy recomendables." },
            name: { es: "Paula D." },
            role: { es: "Portes compartidos" }
          }
        ]
      },
      style: { paddingTop: "large", paddingBottom: "large" },
      settings: {
        customId: "testimonials-1",
        customClass:
          
          "[&_h2]:text-3xl sm:[&_h2]:text-4xl lg:[&_h2]:text-5xl [&_h2]:font-bold [&_h2]:tracking-tight"
      }
    },

    // FEATURES 32 
    {
      customComponent: "features32",
      id: "features-32",
      type: "portfolio",
      content: {
        eyebrow: { es: "Nuestro equipo" },
        title: { es: "Personas primero, cosas bien hechas" },
        subtitle: { es: "Un equipo pequeño, serio y cercano. Protegemos, cargamos y entregamos como nos gustaría que lo hicieran con nosotros." },
        viewAllText: { es: "Ver todo" },
        items: [
          {
            title: { es: "Ruta única: Cádiz ↔ Madrid" },
            description: { es: "Hacemos una ruta y la hacemos muy bien. Sin desvíos ni promesas imposibles." },
            tags: [{ es: "especialistas" }, { es: "eficiencia" }],
            link: "#",
            linkText: { es: "Saber más" }
          },
          {
            title: { es: "Viajes compartidos" },
            description: { es: "Abaratamos costes agrupando cargas compatibles. Tú pagas lo justo; tus cosas, bien protegidas." },
            tags: [{ es: "ahorro" }, { es: "compartido" }],
            link: "#",
            linkText: { es: "Cómo funciona" }
          },
          {
            title: { es: "Guardamuebles en Cádiz" },
            description: { es: "Espacios limpios y vigilados por semanas o meses. Perfecto si tu entrega no coincide con tu salida." },
            tags: [{ es: "flexibilidad" }],
            link: "/servicios",
            linkText: { es: "Tarifas" }
          },
          {
            title: { es: "Transporte de motos" },
            description: { es: "Sujeción correcta, mantas y anclajes. Te damos precio aproximado y fechas realistas." },
            tags: [{ es: "seguridad" }],
            link: "/servicios",
            linkText: { es: "Precio" }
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
      settings: { customId: "features-32", customClass: "[&_img]:!rounded-none" }
    },

    // CTA 4 
    {
      customComponent: "cta4",
      id: "cta-4-gray",
      type: "cta",
      content: {
        title: { es: "¿Hablamos de tu mudanza?" },
        subtitle: { es: "Cuéntanos qué mueves y cuándo. Si es Cádiz ↔ Madrid, en Mudanzas Reverte te daremos un precio honesto y una fecha que se cumple." },
        buttons: [
          { text: { es: "Pedir presupuesto" }, link: "/contacto#contact-form-1" },
          { text: { es: "Llamar ahora" }, link: "tel:+34123456789" }
        ]
      },
      style: { paddingTop: "large", paddingBottom: "large", minHeight: 400, backgroundColor: "#EBEBEB" },
      settings: {
        customId: "cta-4-gray",
        customClass:
          // Título del CTA con misma jerarquía visual:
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
        subtitle: { es: "Lo más preguntado sobre nuestra forma de trabajar en la ruta Cádiz ↔ Madrid." },
        items: [
          {
            question: { es: "¿Solo operáis Cádiz ↔ Madrid?" },
            answer: { es: "Sí. Incluye Chiclana. Esa especialización nos permite ajustar precios y cumplir con los tiempos." }
          },
          {
            question: { es: "¿Qué es exactamente un viaje compartido?" },
            answer: { es: "Agrupamos varios clientes con la misma ruta para repartir gastos. Tú pagas solo por el espacio que usas. Sale mejor de precio y es igual de seguro." }
          },
          {
            question: { es: "¿Ofrecéis guardamuebles?" },
            answer: { es: "Sí, en Cádiz. Tarifas por volumen y tiempo. Ideal si tu entrega en destino se retrasa o necesitas un puente." }
          },
          {
            question: { es: "¿Hacéis transporte de motos?" },
            answer: { es: "Sí, dentro de la ruta Cádiz ↔ Madrid. Usamos anclajes y protecciones adecuadas, y te damos un precio aproximado antes de cerrar." }
          }
        ],
        bottomTitle: { es: "¿Listo para moverlo con Reverte?" },
        bottomSubtitle: { es: "Te respondemos en menos de 24 horas con precio y fecha orientativa." },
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
