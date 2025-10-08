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
        image: { src: "https://ik.imagekit.io/unfiniti/mudanzas-reverte/IMG-20221129-WA0016%201.jpeg?w-1024&h-1024", alt: { es: "Camión de mudanzas Cádiz Madrid" } }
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

     // HEROCustom
     {
      customComponent: "herocustom",
      id: "herocustom-gray",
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
        customId: "herocustom-gray",
        customClass:
          "[&_p]:pl-4 sm:[&_p]:pl-6 lg:[&_p]:pl-8 xl:[&_p]:pl-12 " +
          "[&_h1]:pl-4 sm:[&_h1]:pl-6 lg:[&_h1]:pl-8 xl:[&_h1]:pl-12 " +
          "[&_div.flex]:pl-4 sm:[&_div.flex]:pl-6 lg:[&_div.flex]:pl-8 xl:[&_div.flex]:pl-12 " +
          "[&_img]:!rounded-none [&_.rounded]:!rounded-none [&_.rounded-md]:!rounded-none [&_.rounded-lg]:!rounded-none [&_.rounded-xl]:!rounded-none [&_.rounded-2xl]:!rounded-none [&_.overflow-hidden]:!overflow-visible"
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

  // FEATURES 32 (actualizado)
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
