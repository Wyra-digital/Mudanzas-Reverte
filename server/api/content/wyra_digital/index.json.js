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
    title: { es: "Mudanzas compartidas para pagar menos" },
    subtitle: {
      es: "Hacemos lo que mejor se nos da: mudanzas entre Madrid y Cádiz, sin vueltas. Viajes compartidos, precio honesto y trato de tú a tú. Guardamuebles en Cádiz y transporte de motos en la misma ruta."
    },
    buttons: [
      { text: { es: "Pedir presupuesto" }, link: "/contacto#contact-form-1", style: "primary" },
      { text: { es: "Ver servicios" }, link: "/servicios", style: "secondary" }
    ],
    image: {
      src: "https://ik.imagekit.io/unfiniti/mudanzas-reverte/WhatsApp%20Image%202025-09-11%20at%2011.40.40.jpeg?w-1024&h-1024",
      alt: { es: "Camión de mudanzas Cádiz Madrid" }
    }
  },
  style: {
    paddingTop: "large",
    paddingBottom: "large",
    textAlignment: "left",
    gridMaxWidth: "6xl",
    fullHeight: true,
    minHeight: 620
  },
  settings: {
    customId: "hero-6",
    customClass:
      
      "[&_p]:!pl-0 [&_h1]:!pl-0 [&_div.flex]:!pl-0 " +
      // Mantenemos las reglas para redondeos y overflow
      "[&_img]:!rounded-none [&_.rounded]:!rounded-none [&_.rounded-md]:!rounded-none " +
      "[&_.rounded-lg]:!rounded-none [&_.rounded-xl]:!rounded-none [&_.rounded-2xl]:!rounded-none " +
      "[&_.overflow-hidden]:!overflow-visible"
  }
},



// FEATURES 33 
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
        icon: "mdi:clipboard-text",
        title: { es: "Pide tu Presupuesto para la Mudanza" },
        description: { es: "Pide tu presupuesto online sin compromiso." },
        link: "/contacto#contact-form-1",
        linkText: { es: "Solicitar presupuesto" }
      },
      {
        icon: "mdi:package-variant-closed",
        title: { es: "Déjanos ocuparnos de todo" },
        description: { es: "Embalaje, desmontaje, montaje y guardamuebles si lo necesitas." },
        link: "/servicios",
        linkText: { es: "Ver servicios" }
      },
      {
        icon: "mdi:home-heart",
        title: { es: "Disfruta de tu nuevo hogar" },
        description: { es: "Despreocúpate del traslado de tus enseres, nos encargamos del resto." },
        link: "/contacto#contact-form-1",
        linkText: { es: "Hablar con nosotros" }
      }
    ]
  },
  style: { 
    paddingTop: "large", 
    paddingBottom: "large", 
    horizontalAlignment: "center", 
    textAlignment: "center",       
    gridMaxWidth: "7xl", 
    columns: 3
  },
  settings: {
    customId: "features-33",
    customClass:
      "[&>div.absolute.inset-0]:!bg-[#EBEBEB] " +
      "[&_img]:!rounded-none [&_.rounded]:!rounded-none [&_.rounded-md]:!rounded-none [&_.rounded-lg]:!rounded-none [&_.rounded-xl]:!rounded-none [&_.rounded-2xl]:!rounded-none [&_.overflow-hidden]:!overflow-visible"
  }
},



   // TIMELINE 1 
{
  customComponent: "timeline1",
  id: "timeline-1",
  type: "timeline",
  content: {
    eyebrow: { es: "Mudanzas nacionales compartidas" },
    title: { es: "De Madrid a Cádiz (y viceversa), tu mudanza nacional sin complicaciones" },
    subtitle: {
      es: "Somos especialistas en mudanzas compartidas entre Madrid, Chiclana y toda la provincia de Cádiz. Un servicio económico, seguro y organizado paso a paso: desde el presupuesto claro hasta la entrega puntual de tus pertenencias."
    },
    buttons: [
      {
        text: { es: "Pedir presupuesto" },
        link: "/contacto#contact-form-1",
        style: "primary"
      }
    ],
    items: [
      {
        icon: "mdi:clipboard-text",
        title: { es: "Presupuesto claro y sin sorpresas" },
        description: {
          es: "Solicita tu presupuesto de mudanza en Madrid o Cádiz sin compromiso. Te damos un precio realista y ajustado a tu ruta, ideal para mudanzas económicas nacionales o de estudiantes."
        }
      },
      {
        icon: "mdi:archive-outline",
        title: { es: "Embalaje y preparación segura" },
        description: {
          es: "Si lo prefieres, nuestro servicio de embalaje incluye desmontaje, protección de muebles y guardamuebles en Cádiz. Todo pensado para que tu mudanza barata sea también segura."
        }
      },
      {
        icon: "mdi:truck-delivery",
        title: { es: "Viaje compartido, precio más bajo" },
        description: {
          es: "Aprovecha la ruta Madrid ↔ Cádiz con otros clientes y paga solo por el espacio que usas. Es la forma más económica de contratar empresas de mudanzas nacionales y ahorrar sin perder calidad."
        }
      },
      {
        icon: "mdi:check-circle",
        title: { es: "Entrega puntual en tu destino" },
        description: {
          es: "Coordinamos la descarga y colocación básica en tu nuevo hogar. Mudanzas en Madrid capital, Chiclana o cualquier punto intermedio con el trato cercano de una empresa de fletes y mudanzas de confianza."
        }
      }
    ]
  },
  style: {
    paddingTop: "large",
    paddingBottom: "large",
    textAlignment: "left",
    gridMaxWidth: "6xl"
  },
  settings: {
    customId: "timeline-1",
    customClass:
      "[&_img]:!rounded-none [&_.rounded]:!rounded-none [&_.rounded-md]:!rounded-none [&_.rounded-lg]:!rounded-none [&_.rounded-xl]:!rounded-none [&_.rounded-2xl]:!rounded-none [&_.overflow-hidden]:!overflow-visible"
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

  // CTA 4 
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
  style: { 
    paddingTop: "large", 
    paddingBottom: "large", 
    minHeight: 400, 
    backgroundColor: "#EBEBEB" 
  },
  settings: {
    customId: "cta-4",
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
    eyebrow: { es: "Preguntas frecuentes" },
    title: { es: "Dudas rápidas" },
    subtitle: { es: "Si es Cádiz ↔ Madrid, lo resolvemos." },
    items: [
      {
        question: { es: "¿Trabajáis fuera de la ruta Madrid ↔ Cádiz?" },
        answer: { es: "No. Estamos centrados en Madrid–Cádiz (incluye Chiclana). Así optimizamos tiempos y costes y te damos fechas claras." }
      },
      {
        question: { es: "¿Cómo funciona la mudanza compartida?" },
        answer: { es: "Agrupamos cargas de varios clientes en la misma ruta. Pagas solo por el espacio que ocupas: es la opción más económica y eficiente." }
      },
      {
        question: { es: "¿Ofrecéis transporte de motos en la misma ruta?" },
        answer: { es: "Sí. Traslado de motos Madrid–Cádiz con anclajes y protección adecuados. Precio según modelo, fechas y espacio." }
      },
      {
        question: { es: "¿Disponéis de guardamuebles?" },
        answer: { es: "Sí, guardamuebles en Chiclana (Cádiz). Espacio seguro por semanas o meses, con tarifa según volumen y tiempo." }
      },
      {
        question: { es: "¿Qué datos necesitáis para el presupuesto?" },
        answer: { es: "Origen y destino, listado aproximado de enseres/volumen, y fechas preferidas. Con eso te damos un precio realista y sin compromiso." }
      },
      {
        question: { es: "¿Podéis embalar y desmontar muebles?" },
        answer: { es: "Sí, ofrecemos embalaje y desmontaje opcional. Usamos materiales de protección y montamos lo básico en destino." }
      }
    ]
  },
  style: {
    horizontalAlignment: "center",
    textAlignment: "center",
    gridMaxWidth: "2xl",
    headerMaxWidth: "2xl",
    paddingTop: "large",
    paddingBottom: "large"
  },
  settings: {
    customId: "faqs-1",
    customClass:
      "[&_img]:!rounded-none [&_.rounded]:!rounded-none [&_.rounded-md]:!rounded-none [&_.rounded-lg]:!rounded-none [&_.rounded-xl]:!rounded-none [&_.rounded-2xl]:!rounded-none [&_.overflow-hidden]:!overflow-visible"
  }
}

  ]
}));
