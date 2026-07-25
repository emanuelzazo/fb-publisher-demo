export interface NavLink {
  label: string
  href: string
}

export interface FeatureItem {
  title: string
  text: string
}

export interface StepItem {
  title: string
  text: string
}

export interface StatItem {
  value: number
  suffix: string
  label: string
}

export interface SecurityItem {
  title: string
  text: string
}

export interface Translations {
  nav: {
    links: NavLink[]
    cta: string
    menuAriaLabel: string
  }
  hero: {
    badge: string
    titleWords: string[]
    leadText: string
    reachWords: string[]
    paragraph: string
    ctaPrimary: string
    ctaSecondary: string
    trustItems: string[]
    demo: {
      panelLabel: string
      queueTitle: string
      campaign: string
      statusRunning: string
      published: string
      publishing: string
      queued: string
      progressLabel: string
      groupsSuffix: string
    }
  }
  idealFor: string[]
  stats: StatItem[]
  publishOnce: {
    imgAlt: string
    badgeTitle: string
    badgeSubtitle: string
    titleStart: string
    titleHighlight: string
    paragraph: string
    benefits: string[]
  }
  features: {
    kicker: string
    title: string
    subtitle: string
    items: FeatureItem[]
  }
  steps: {
    kicker: string
    title: string
    subtitle: string
    items: StepItem[]
  }
  scale: {
    kicker: string
    title: string
    paragraph: string
    mainFeatures: string[]
    imgAlt: string
    statsCardTitle: string
    statsCardText: string
  }
  security: {
    kicker: string
    title: string
    paragraph: string
    items: SecurityItem[]
    imgAlt: string
  }
  pricing: {
    kicker: string
    title: string
    subtitle: string
    planBadge: string
    price: string
    priceUnit: string
    priceNote: string
    features: string[]
    cta: string
    paymentTitle: string
    paymentMethods: string[]
  }
  ctaFinal: {
    title: string
    paragraph: string
    cta: string
  }
  footer: {
    tagline: string
  }
  demoGroups: string[]
}

const es: Translations = {
  nav: {
    links: [
      { label: 'Funciones', href: '#funciones' },
      { label: 'Cómo funciona', href: '#como-funciona' },
      { label: 'Precios', href: '#precios' },
      { label: 'Contacto', href: '#contacto' },
    ],
    cta: 'Empezar ahora',
    menuAriaLabel: 'Menú',
  },
  hero: {
    badge: 'Automatización para grupos de Facebook',
    titleWords: ['Publica', 'una', 'vez.'],
    leadText: 'Llega a',
    reachWords: ['cientos.', 'clientes.', 'mercado.', 'ventas.'],
    paragraph:
      'Publica en decenas o cientos de grupos de Facebook de forma automática, rápida y organizada. Ahorra horas de trabajo cada semana y consigue más alcance para tus productos, servicios o negocios.',
    ctaPrimary: 'Empieza hoy — $20/mes',
    ctaSecondary: 'Ver cómo funciona',
    trustItems: ['Sin trabajo repetitivo', 'Configura una sola vez'],
    demo: {
      panelLabel: 'FB Publisher — Panel de control',
      queueTitle: 'Cola de publicación',
      campaign: 'Campaña: Oferta de la semana',
      statusRunning: 'En ejecución',
      published: 'Publicado',
      publishing: 'Publicando…',
      queued: 'En cola',
      progressLabel: 'Progreso de la campaña',
      groupsSuffix: 'grupos',
    },
  },
  idealFor: [
    'Empresas',
    'Tiendas online',
    'Agencias de marketing',
    'Afiliados',
    'Emprendedores',
    'Inmobiliarias',
    'Venta de vehículos',
    'Servicios locales',
    'Community Managers',
    'Concesionarios',
    'Marketplaces',
    'Freelancers',
  ],
  stats: [
    { value: 1000, suffix: '+', label: 'Grupos gestionables por cuenta' },
    { value: 15, suffix: 'h', label: 'De trabajo ahorradas por semana' },
    { value: 500, suffix: '+', label: 'Publicaciones diarias programables' },
    { value: 1, suffix: '', label: 'Sola configuración inicial' },
  ],
  publishOnce: {
    imgAlt: 'Facebook en un teléfono móvil',
    badgeTitle: 'Publicación masiva',
    badgeSubtitle: 'Cientos de grupos, pocos clics',
    titleStart: 'Automatiza la publicación en Facebook',
    titleHighlight: 'como nunca antes',
    paragraph:
      'FB Publisher elimina el trabajo repetitivo de publicar manualmente en Facebook. Nuestro sistema automatiza todo el proceso para que puedas centrarte en vender mientras el software hace el trabajo.',
    benefits: [
      'Ahorra horas de trabajo cada semana',
      'Publica en cientos de grupos',
      'Incrementa la visibilidad de tu negocio',
      'Más oportunidades de venta',
      'Menos trabajo manual',
      'Todo desde una interfaz sencilla',
    ],
  },
  features: {
    kicker: 'Funciones',
    title: '¿Qué puede hacer FB Publisher?',
    subtitle: 'Todo lo que necesitas para publicar a escala, organizado en un solo panel.',
    items: [
      {
        title: 'Publicación automática',
        text: 'Programa publicaciones y deja que el sistema publique por ti, incluso mientras duermes.',
      },
      {
        title: 'Publicación masiva',
        text: 'Envía un mismo anuncio a cientos de grupos de Facebook con pocos clics.',
      },
      {
        title: 'Múltiples cuentas',
        text: 'Administra varias cuentas de Facebook desde un solo panel centralizado.',
      },
      {
        title: 'Programación inteligente',
        text: 'Publica en horarios estratégicos para obtener el mayor alcance posible.',
      },
      {
        title: 'Rotación de contenido',
        text: 'Alterna textos e imágenes para reducir publicaciones repetitivas.',
      },
      {
        title: 'Gestión de grupos',
        text: 'Organiza tus grupos por categorías: Compra y Venta, Autos, Inmuebles, Tecnología, Moda, Empleo…',
      },
      {
        title: 'Estadísticas completas',
        text: 'Publicaciones realizadas y exitosas, errores, tiempo de ejecución e historial completo.',
      },
      {
        title: 'Automatización total',
        text: 'Solo configura una vez. FB Publisher trabajará automáticamente por ti.',
      },
    ],
  },
  steps: {
    kicker: 'Proceso',
    title: '¿Cómo funciona?',
    subtitle: 'En cuatro pasos sencillos tu negocio empieza a publicar en automático.',
    items: [
      {
        title: 'Agrega tu cuenta',
        text: 'Conecta la cuenta de Facebook que utilizarás.',
      },
      {
        title: 'Selecciona los grupos',
        text: 'Importa o selecciona los grupos donde deseas publicar.',
      },
      {
        title: 'Crea tu publicación',
        text: 'Escribe el texto, añade imágenes y configura los horarios.',
      },
      {
        title: 'Inicia la automatización',
        text: 'FB Publisher hará el resto automáticamente.',
      },
    ],
  },
  scale: {
    kicker: 'Escalabilidad',
    title: 'Diseñado para crecer contigo',
    paragraph:
      'Ya sea que publiques en 20 grupos o en más de 1.000, FB Publisher está preparado para escalar. Su arquitectura permite gestionar grandes volúmenes de publicaciones de forma organizada.',
    mainFeatures: [
      'Dashboard profesional',
      'Publicaciones programadas',
      'Publicaciones instantáneas',
      'Historial completo',
      'Gestión de imágenes',
      'Biblioteca de publicaciones',
      'Gestión de cuentas',
      'Gestión de grupos',
      'Configuración avanzada',
      'Registros de actividad',
      'Actualizaciones continuas',
    ],
    imgAlt: 'Analíticas y estadísticas en un portátil',
    statsCardTitle: 'Estadísticas en tiempo real',
    statsCardText:
      'Publicaciones realizadas, exitosas, errores, tiempo de ejecución e historial — todo visible desde tu dashboard.',
  },
  security: {
    kicker: 'Control y organización',
    title: 'Flujo de trabajo organizado y configurable',
    paragraph:
      'El sistema incorpora mecanismos diseñados para gestionar las publicaciones de forma organizada, adaptando el flujo de trabajo a cada usuario.',
    items: [
      { title: 'Tiempos de espera configurables', text: 'Define pausas entre publicaciones a tu medida.' },
      { title: 'Registros de actividad', text: 'Historial completo de todo lo que hace el sistema.' },
      { title: 'Personalización total', text: 'Opciones para adaptar el flujo de trabajo a cada usuario.' },
      { title: 'Ejecución ordenada', text: 'Publicaciones gestionadas de forma estructurada y previsible.' },
    ],
    imgAlt: 'Equipo de trabajo gestionando campañas',
  },
  pricing: {
    kicker: 'Precios',
    title: 'Un precio simple y transparente',
    subtitle: 'Sin sorpresas: paga por cada cuenta de Facebook que conectes.',
    planBadge: 'Plan único',
    price: '$20',
    priceUnit: 'USD / mes',
    priceNote: 'por cada cuenta de Facebook conectada',
    features: [
      'Publicación automática y masiva',
      'Grupos y cuentas ilimitados de gestión',
      'Programación inteligente y rotación de contenido',
      'Estadísticas e historial completo',
      'Soporte continuo y actualizaciones frecuentes',
    ],
    cta: 'Empieza hoy con FB Publisher',
    paymentTitle: 'Métodos de pago aceptados',
    paymentMethods: ['USD en efectivo', 'CUP', 'Zelle', 'PayPal', 'Visa'],
  },
  ctaFinal: {
    title: 'Convierte horas de trabajo en minutos',
    paragraph:
      'Deja de publicar manualmente. Automatiza tu presencia en Facebook y dedica tu tiempo a hacer crecer tu negocio.',
    cta: 'Empieza hoy con FB Publisher',
  },
  footer: {
    tagline: 'Automatización de publicaciones para Facebook.',
  },
  demoGroups: [
    'Compra y Venta — Ciudad',
    'Autos y Vehículos Usados',
    'Inmuebles y Alquileres',
    'Tecnología y Gadgets',
    'Empleos y Servicios Locales',
  ],
}

const en: Translations = {
  nav: {
    links: [
      { label: 'Features', href: '#funciones' },
      { label: 'How it works', href: '#como-funciona' },
      { label: 'Pricing', href: '#precios' },
      { label: 'Contact', href: '#contacto' },
    ],
    cta: 'Get started',
    menuAriaLabel: 'Menu',
  },
  hero: {
    badge: 'Automation for Facebook groups',
    titleWords: ['Post', 'once.'],
    leadText: 'Reach',
    reachWords: ['hundreds.', 'customers.', 'the market.', 'more sales.'],
    paragraph:
      'Post to dozens or hundreds of Facebook groups automatically, fast and organized. Save hours of work every week and get more reach for your products, services or business.',
    ctaPrimary: 'Start today — $20/mo',
    ctaSecondary: 'See how it works',
    trustItems: ['No repetitive work', 'Set up just once'],
    demo: {
      panelLabel: 'FB Publisher — Control panel',
      queueTitle: 'Posting queue',
      campaign: 'Campaign: Weekly offer',
      statusRunning: 'Running',
      published: 'Posted',
      publishing: 'Posting…',
      queued: 'Queued',
      progressLabel: 'Campaign progress',
      groupsSuffix: 'groups',
    },
  },
  idealFor: [
    'Businesses',
    'Online stores',
    'Marketing agencies',
    'Affiliates',
    'Entrepreneurs',
    'Real estate agencies',
    'Vehicle sales',
    'Local services',
    'Community Managers',
    'Dealerships',
    'Marketplaces',
    'Freelancers',
  ],
  stats: [
    { value: 1000, suffix: '+', label: 'Manageable groups per account' },
    { value: 15, suffix: 'h', label: 'Hours of work saved per week' },
    { value: 500, suffix: '+', label: 'Schedulable daily posts' },
    { value: 1, suffix: '', label: 'Single initial setup' },
  ],
  publishOnce: {
    imgAlt: 'Facebook on a mobile phone',
    badgeTitle: 'Bulk posting',
    badgeSubtitle: 'Hundreds of groups, a few clicks',
    titleStart: 'Automate Facebook posting',
    titleHighlight: 'like never before',
    paragraph:
      'FB Publisher removes the repetitive work of manually posting on Facebook. Our system automates the entire process so you can focus on selling while the software does the work.',
    benefits: [
      'Save hours of work every week',
      'Post to hundreds of groups',
      'Increase your business visibility',
      'More sales opportunities',
      'Less manual work',
      'All from a simple interface',
    ],
  },
  features: {
    kicker: 'Features',
    title: 'What can FB Publisher do?',
    subtitle: 'Everything you need to post at scale, organized in a single panel.',
    items: [
      {
        title: 'Automatic posting',
        text: 'Schedule posts and let the system publish for you, even while you sleep.',
      },
      {
        title: 'Bulk posting',
        text: 'Send the same ad to hundreds of Facebook groups with just a few clicks.',
      },
      {
        title: 'Multiple accounts',
        text: 'Manage several Facebook accounts from a single centralized panel.',
      },
      {
        title: 'Smart scheduling',
        text: 'Post at strategic times to get the widest possible reach.',
      },
      {
        title: 'Content rotation',
        text: 'Alternate texts and images to reduce repetitive posts.',
      },
      {
        title: 'Group management',
        text: 'Organize your groups by category: Buy & Sell, Cars, Real Estate, Technology, Fashion, Jobs…',
      },
      {
        title: 'Complete statistics',
        text: 'Successful and completed posts, errors, execution time and full history.',
      },
      {
        title: 'Total automation',
        text: 'Set it up once. FB Publisher will keep working automatically for you.',
      },
    ],
  },
  steps: {
    kicker: 'Process',
    title: 'How does it work?',
    subtitle: 'In four simple steps your business starts posting automatically.',
    items: [
      {
        title: 'Add your account',
        text: 'Connect the Facebook account you will use.',
      },
      {
        title: 'Select the groups',
        text: 'Import or select the groups where you want to post.',
      },
      {
        title: 'Create your post',
        text: 'Write the text, add images and set the schedule.',
      },
      {
        title: 'Start the automation',
        text: 'FB Publisher will do the rest automatically.',
      },
    ],
  },
  scale: {
    kicker: 'Scalability',
    title: 'Built to grow with you',
    paragraph:
      'Whether you post to 20 groups or more than 1,000, FB Publisher is ready to scale. Its architecture handles large volumes of posts in an organized way.',
    mainFeatures: [
      'Professional dashboard',
      'Scheduled posts',
      'Instant posts',
      'Complete history',
      'Image management',
      'Post library',
      'Account management',
      'Group management',
      'Advanced settings',
      'Activity logs',
      'Continuous updates',
    ],
    imgAlt: 'Analytics and statistics on a laptop',
    statsCardTitle: 'Real-time statistics',
    statsCardText:
      'Completed posts, successes, errors, execution time and history — all visible from your dashboard.',
  },
  security: {
    kicker: 'Control and organization',
    title: 'Organized, configurable workflow',
    paragraph:
      'The system includes mechanisms designed to manage posts in an organized way, adapting the workflow to each user.',
    items: [
      { title: 'Configurable wait times', text: 'Set pauses between posts to your own preference.' },
      { title: 'Activity logs', text: 'Complete history of everything the system does.' },
      { title: 'Full customization', text: 'Options to adapt the workflow to each user.' },
      { title: 'Orderly execution', text: 'Posts managed in a structured, predictable way.' },
    ],
    imgAlt: 'Team working on managing campaigns',
  },
  pricing: {
    kicker: 'Pricing',
    title: 'Simple, transparent pricing',
    subtitle: 'No surprises: pay for each Facebook account you connect.',
    planBadge: 'Single plan',
    price: '$20',
    priceUnit: 'USD / month',
    priceNote: 'per connected Facebook account',
    features: [
      'Automatic and bulk posting',
      'Unlimited groups and account management',
      'Smart scheduling and content rotation',
      'Complete statistics and history',
      'Ongoing support and frequent updates',
    ],
    cta: 'Start today with FB Publisher',
    paymentTitle: 'Accepted payment methods',
    paymentMethods: ['Cash USD', 'CUP', 'Zelle', 'PayPal', 'Visa'],
  },
  ctaFinal: {
    title: 'Turn hours of work into minutes',
    paragraph:
      'Stop posting manually. Automate your Facebook presence and spend your time growing your business.',
    cta: 'Start today with FB Publisher',
  },
  footer: {
    tagline: 'Facebook post automation.',
  },
  demoGroups: [
    'Buy & Sell — City',
    'Used Cars & Vehicles',
    'Real Estate & Rentals',
    'Technology & Gadgets',
    'Jobs & Local Services',
  ],
}

export const translations: Record<'es' | 'en', Translations> = { es, en }
