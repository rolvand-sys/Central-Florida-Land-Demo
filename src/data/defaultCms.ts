import type {
  CmsDensityOption,
  CmsLotSizeOption,
  CmsPricingConfig,
  DynamicLotEstimateResult,
  SiteCmsData,
} from '../types/cms';

export const defaultSiteCms: SiteCmsData = {
  templateVersion: 'cfld-v1',
  updatedAt: '2026-12-23T18:00:00.000Z',
  theme: {
    primaryColor: '#B91C1C',
    primaryDarkColor: '#991B1B',
    accentColor: '#F87171',
    lightGreenColor: '#94A3B8',
    darkSurfaceColor: '#18222F',
    darkCardColor: '#222E3E',
  },
  business: {
    businessName: 'Central Florida Land & Demo',
    shortName: 'Central Florida Land & Demo',
    brandMonogram: 'CFLD',
    ownerName: 'Matt',
    assistantName: 'Amy',
    primaryKeyword: {
      en: 'Land Clearing, Forestry Mulching & Demolition',
      es: 'Limpieza de Terrenos, Triturado Forestal y Demolición',
    },
    cityState: 'Lakeland, FL',
    serviceArea:
      'Polk, Hillsborough, Orange, Osceola & Lake Counties — Lakeland, Winter Haven, Orlando, Tampa, Bartow, Auburndale, Brandon, Clermont, Davenport, Kissimmee, Haines City & Plant City',
    serviceCities: [
      'Lakeland, FL',
      'Winter Haven, FL',
      'Orlando, FL',
      'Tampa, FL',
      'Bartow, FL',
      'Kissimmee, FL',
    ],
    phone: '(863) 226-2264',
    phoneHref: 'tel:+18632262264',
    email: 'info@FloridaLandDemo.com',
    operatingHours: {
      en: 'Mon – Sat 9:00 AM – 5:00 PM · 24/7 Emergency Storm Response',
      es: 'Lun – Sáb 9:00 AM – 5:00 PM · Emergencias de Tormenta 24/7',
    },
    googleRating: 5.0,
    googleReviewCount: 15,
    googleRatingLabel: {
      en: '5.0★ Rated on Google & Yelp · Licensed & Insured · Free Estimates',
      es: '5.0★ en Google y Yelp · Licencia y Seguro · Estimados Gratis',
    },
    logoUrl: '/assets/cfld/logo.jpg',
    heroImageUrl: '/assets/cfld/53266ff28c881dbaeb0e.webp',
    assistantAvatarUrl: '/assets/cfld/amy-avatar.jpg',
    contractorToolPin: '1234',
  },
  pricing: {
    minimumMobilizationFee: 1100,
    bulkDiscountRate: 0.12,
    lotSizes: [
      {
        id: '0.25',
        acres: 0.25,
        isFivePlus: false,
        isBulkDiscountEligible: false,
        pricingMode: 'fixed',
        labelEn: '1/4 Acre',
        labelEs: '1/4 Acre',
        subtitleEn: 'Residential lot, fence line or backyard clearing',
        subtitleEs: 'Lote residencial, cerca o limpieza de patio',
      },
      {
        id: '0.50',
        acres: 0.5,
        isFivePlus: false,
        isBulkDiscountEligible: false,
        pricingMode: 'fixed',
        labelEn: '1/2 Acre',
        labelEs: '1/2 Acre',
        subtitleEn: 'Half-acre forestry mulching or brush hogging',
        subtitleEs: 'Triturado forestal o desbroce (1/2 acre)',
      },
      {
        id: '1.00',
        acres: 1.0,
        isFivePlus: false,
        isBulkDiscountEligible: false,
        pricingMode: 'fixed',
        labelEn: '1 Acre',
        labelEs: '1 Acre',
        subtitleEn: 'Full 1-acre land clearing, grading or mulching',
        subtitleEs: 'Limpieza completa, nivelación o triturado (1 acre)',
      },
      {
        id: '2.00',
        acres: 2.0,
        isFivePlus: false,
        isBulkDiscountEligible: false,
        pricingMode: 'fixed',
        labelEn: '2 Acres',
        labelEs: '2 Acres',
        subtitleEn: 'Homesite, pasture or commercial prep clearing',
        subtitleEs: 'Terreno residencial, potrero o preparación de obra',
      },
      {
        id: '5.00',
        acres: 5.0,
        isFivePlus: true,
        isBulkDiscountEligible: true,
        pricingMode: 'perAcre',
        labelEn: '5+ Acres',
        labelEs: '5+ Acres',
        subtitleEn: 'Multi-acre discount · Commercial & large tracts',
        subtitleEs: 'Descuento multi-acre · Comercial y grandes lotes',
      },
    ],
    densities: [
      {
        id: 'light',
        icon: 'sprout',
        labelEn: 'Light Brush & Tall Weeds',
        labelEs: 'Maleza Ligera y Hierba Alta',
        descriptionEn: 'Overgrown grass, light scrub, brush hogging fields & small saplings',
        descriptionEs: 'Pasto crecido, matorral ligero, campos para desbroce y brotes',
        fixedRates: {
          '0.25': [1100, 1300],
          '0.50': [1250, 1550],
          '1.00': [1650, 2100],
          '2.00': [3000, 3800],
        },
        perAcreRange: [1450, 1850],
      },
      {
        id: 'medium',
        icon: 'trees',
        labelEn: 'Medium Brush & Palmetto',
        labelEs: 'Matorral y Palma Enana Media',
        descriptionEn: 'Dense underbrush, Brazilian pepper, saw palmetto & saplings up to 5"',
        descriptionEs: 'Maleza densa, pimiento brasileño, palmetto y árboles hasta 5"',
        fixedRates: {
          '0.25': [1200, 1450],
          '0.50': [1450, 1850],
          '1.00': [2100, 2650],
          '2.00': [3900, 4900],
        },
        perAcreRange: [1850, 2350],
      },
      {
        id: 'heavy',
        icon: 'treepine',
        labelEn: 'Heavy Timber & Dense Overgrowth',
        labelEs: 'Arboleda Densa y Vegetación Pesada',
        descriptionEn: 'Thick oak, pine & melaleuca canopy, up to 8" mulching & downed trees',
        descriptionEs: 'Robles, pinos y melaleuca densa, triturado hasta 8" y árboles caídos',
        fixedRates: {
          '0.25': [1350, 1650],
          '0.50': [1750, 2250],
          '1.00': [2650, 3400],
          '2.00': [5000, 6400],
        },
        perAcreRange: [2400, 3100],
      },
    ],
    addons: [
      {
        id: 'grading-leveling',
        icon: 'shovel',
        price: 650,
        labelEn: 'Precision Land Grading & Pad Prep',
        labelEs: 'Nivelación de Terreno y Plataforma',
        descriptionEn: 'Laser/box-blade grading for drainage, pads, driveways & construction readiness',
        descriptionEs: 'Nivelación de precisión para drenaje, plataformas, accesos y construcción',
      },
      {
        id: 'stumps',
        icon: 'disc',
        price: 500,
        labelEn: 'Stump & Root Extraction',
        labelEs: 'Extracción de Tocones y Raíces',
        descriptionEn: 'Excavator removal of stubborn stumps, root balls & subsurface debris',
        descriptionEs: 'Retiro con excavadora de tocones firmes, raíces profundas y escombros',
      },
      {
        id: 'fence-creek',
        icon: 'wrench',
        price: 450,
        labelEn: 'Fence Line, Creek & Retention Bank',
        labelEs: 'Cercas, Arroyos y Estanques',
        descriptionEn: 'Clear property perimeters, drainage swales, creek banks & retention areas',
        descriptionEs: 'Despeje de linderos, zanjas de drenaje, orillas de arroyos y estanques',
      },
      {
        id: 'debris',
        icon: 'truck',
        price: 550,
        labelEn: 'Storm Debris & Demolition Haul-Off',
        labelEs: 'Escombros de Tormenta y Acarreo',
        descriptionEn: 'Heavy grapple loading, concrete/asphalt breakdown & clean site haul-off',
        descriptionEs: 'Carga pesada con garra, retiro de concreto/escombros y limpieza final',
      },
    ],
  },
  sections: {
    hero: {
      trustLine: {
        en: 'Transforming Central Florida Land — Clearing, Mulching & Demolition',
        es: 'Transformando Terrenos en Florida Central — Limpieza, Triturado y Demolición',
      },
      licensedLabel: {
        en: 'Licensed, Insured & Accredited',
        es: 'Empresa con Licencia y Seguro',
      },
      spanishBadge: {
        en: 'Polk County Base · 24/7 Storm Response',
        es: 'Base en Polk County · Tormentas 24/7',
      },
      subheadline: {
        en: 'Commercial and residential land clearing, forestry mulching, brush hogging, precision grading, and demolition across Lakeland, Polk, Hillsborough, Orange, Osceola & Lake Counties. Modern Kubota & FAE equipment operated safely on time and on budget.',
        es: 'Limpieza comercial y residencial de terrenos, triturado forestal, desbroce (brush hogging), nivelación y demolición en Lakeland y los condados de Polk, Hillsborough, Orange, Osceola y Lake con equipo moderno Kubota y FAE.',
      },
      ctaEstimate: {
        en: 'Calculate Lot Estimate',
        es: 'Calcular Estimado',
      },
      ctaCall: {
        en: 'Call (863) 226-2264',
        es: 'Llamar (863) 226-2264',
      },
      serviceAreaPrefix: {
        en: 'Serving Central Florida',
        es: 'Sirviendo Florida Central',
      },
      formTitle: {
        en: 'Request Your Free Estimate',
        es: 'Solicita Tu Estimado Gratis',
      },
      formSubtitle: {
        en: 'Send Matt and the Central Florida Land & Demo crew your parcel details — or call (863) 226-2264!',
        es: 'Envía los detalles de tu terreno a Matt y al equipo de Central Florida Land & Demo — ¡o llama al (863) 226-2264!',
      },
    },
    estimator: {
      kicker: {
        en: 'Transparent Project Planning · Free Site Quotes',
        es: 'Planificación Clara · Cotizaciones Gratis en Sitio',
      },
      title: {
        en: 'Central Florida Land Clearing Estimator',
        es: 'Calculadora de Limpieza de Terrenos',
      },
      subtitle: {
        en: 'Get an instant ballpark estimate for forestry mulching, brush hogging, land clearing, or grading across Lakeland, Winter Haven, Orlando & Tampa.',
        es: 'Obtén un estimado preliminar para triturado forestal, desbroce, limpieza de terrenos o nivelación en Lakeland, Winter Haven, Orlando y Tampa.',
      },
      bulkDiscountBadge: {
        en: 'Multi-Acre Discount (5+ Acres)',
        es: 'Descuento Multi-Acre (5+ Acres)',
      },
      disclaimer: {
        en: 'Preliminary ballpark figures only. Terrain grade, vegetation density, root removal, and demolition permitting are confirmed during your free walkthrough.',
        es: 'Cifras preliminares de referencia. La pendiente, densidad vegetal, extracción de raíces o permisos de demolición se confirman en la visita gratuita.',
      },
      lockFormTitle: {
        en: 'Lock In Your Free Site Evaluation',
        es: 'Solicita Tu Evaluación Gratuita',
      },
      lockFormSubtitle: {
        en: 'Send this ballpark range straight to Matt and our Lakeland crew to schedule your property walkthrough.',
        es: 'Envía este rango preliminar directamente a Matt y nuestro equipo en Lakeland para agendar tu inspección.',
      },
    },
    calendar: {
      kicker: {
        en: 'Mon – Sat 9 AM – 5 PM · 24/7 Storm Dispatch',
        es: 'Lun – Sáb 9 AM – 5 PM · Emergencias 24/7',
      },
      title: {
        en: 'Schedule Your Free Property Walkthrough',
        es: 'Agenda Tu Inspección Gratuita',
      },
      subtitle: {
        en: 'Pick a window for Matt to walk your Central Florida lot, assess soil and vegetation, and give you a written estimate.',
        es: 'Elige un horario para que Matt recorra tu propiedad en Florida Central, evalúe suelo y vegetación y te entregue tu presupuesto.',
      },
    },
    services: {
      kicker: {
        en: '6 Core Capabilities · Residential & Commercial',
        es: '6 Especialidades · Residencial y Comercial',
      },
      title: {
        en: 'Land Clearing, Mulching & Demolition',
        es: 'Limpieza, Triturado y Demolición',
      },
      subtitle: {
        en: 'From overgrown Lakeland pastures and FAE forestry mulching to commercial site prep, structural demolition, and 24/7 hurricane cleanup.',
        es: 'Desde lotes cubiertos en Lakeland y triturado forestal FAE hasta preparación comercial de obra, demolición y limpieza tras huracanes 24/7.',
      },
      requestAction: {
        en: 'Request Quote for This Service',
        es: 'Cotizar Este Servicio',
      },
    },
    gallery: {
      kicker: {
        en: 'Published Field Equipment & Job Sites',
        es: 'Maquinaria Real y Trabajos en Campo',
      },
      title: {
        en: 'See Our Equipment & Sites Across Central Florida',
        es: 'Nuestro Equipo y Proyectos en Florida Central',
      },
      subtitle: {
        en: 'Nine verified job-site and cleared-parcel photographs from Central Florida Land & Demo—cleared acreage, FAE forestry mulching, brush hogging, demolition, and precision grading across Polk County & Central Florida.',
        es: 'Nueve fotografías reales de terrenos despejados y proyectos terminados por Central Florida Land & Demo: limpieza de lotes, triturado forestal FAE, desbroce, demolición y nivelación en Polk County y Florida Central.',
      },
    },
    reviews: {
      kicker: {
        en: 'Verified 5.0★ Reviews · Google, Facebook & Yelp',
        es: 'Reseñas Verificadas 5.0★ · Google, Facebook y Yelp',
      },
      title: {
        en: 'What Central Florida Clients Say',
        es: 'Lo Que Dicen Nuestros Clientes',
      },
      subtitle: {
        en: 'Homeowners and landowners across Lakeland and Polk County trust Matt and the Central Florida Land & Demo team for thorough work, fair pricing, and punctual results.',
        es: 'Propietarios en Lakeland y el condado de Polk confían en Matt y Central Florida Land & Demo por su profesionalismo, puntualidad y resultados impecables.',
      },
      leaveReviewNote: {
        en: 'Worked with Matt & Central Florida Land & Demo? Leave a review on Google, Yelp, or follow project updates on Facebook.',
        es: '¿Trabajaste con Matt y Central Florida Land & Demo? Déjanos una reseña en Google, Yelp o síguenos en Facebook.',
      },
    },
    faq: {
      kicker: {
        en: 'Frequently Asked Questions',
        es: 'Preguntas Frecuentes',
      },
      title: {
        en: 'Permits, Mulching, Demolition & Cost FAQ',
        es: 'Preguntas Sobre Permisos, Triturado y Costos',
      },
      subtitle: {
        en: 'Clear answers on Polk County Section 227 clearing exemptions, forestry mulching vs. brush hogging, demolition permitting, and scheduling in Central Florida.',
        es: 'Respuestas claras sobre permisos en el condado de Polk, triturado forestal vs. brush hogging, demolición y programación de obra.',
      },
    },
    footer: {
      tagline: {
        en: 'Central Florida Land & Demo — Licensed and insured land clearing, forestry mulching, brush hogging, commercial site prep, demolition & 24/7 disaster relief based in Lakeland, FL.',
        es: 'Central Florida Land & Demo — Limpieza de terrenos, triturado forestal, desbroce, preparación comercial de sitios, demolición y respuesta ante tormentas 24/7 desde Lakeland, FL.',
      },
      rightsReserved: {
        en: 'All rights reserved.',
        es: 'Todos los derechos reservados.',
      },
    },
    assistant: {
      welcomeEn:
        "Hi! I'm Amy with Central Florida Land & Demo in Lakeland, FL. Ask me about land clearing, forestry mulching, brush hogging, demolition, rough pricing, or booking a free estimate with Matt!",
      welcomeEs:
        '¡Hola! Soy Amy de Central Florida Land & Demo en Lakeland, FL. Pregúntame sobre limpieza de terrenos, triturado forestal, brush hogging, demolición, estimados o agenda una visita gratis con Matt.',
      extraInstructions:
        'You are Amy, the helpful bilingual virtual assistant for Central Florida Land & Demo (https://floridalanddemo.com/) based at 720 S Wabash Ave, Lakeland, FL 33815 (Polk County, Central Florida). Owner / Lead Operator: Matt Mequio. Phone: (863) 226-2264. Email: info@FloridaLandDemo.com. Hours: Mon-Sat 9:00 AM - 5:00 PM plus 24/7 Emergency Storm & Disaster Relief. Profiles: Google Business (https://share.google/gSJHTslQkPPNdhW7Y), Facebook (https://www.facebook.com/CentralFloridaLandDemo), Yelp (https://www.yelp.com/biz/central-florida-land-and-demo-lakeland-3). Service Area: Polk, Hillsborough, Orange, Osceola & Lake Counties (Lakeland, Winter Haven, Orlando, Tampa, Bartow, Auburndale, Brandon, Clermont, Davenport, Kissimmee, Haines City, Lake Wales, Plant City, St. Cloud). 6 Core Services: Land Clearing & Grading, Forestry Mulching (single-pass up to 8" trees with Kubota SVL 95-2s + FAE mulcher), Brush Hogging (tall grass, overgrown pastures & fence lines), Commercial Site Preparation (earthwork, retention ponds, access roads), Demolition Services (houses, mobile homes, barns, pools, concrete driveways & permit coordination), and 24/7 Disaster Relief & Storm Cleanup. Polk County Permit Context: Under Polk County Land Development Code Section 227, many unincorporated upland clearing projects are exempt unless removing 12"+/protected trees, disturbing wetlands (SWFWMD/SFWMD), affecting gopher tortoises, or inside city limits; demolition usually requires permits which we help coordinate. Estimator ballpark figures: Minimum mobilization $1,100; 1/4 acre ~$1,100–$1,650, 1/2 acre ~$1,250–$2,250, 1 acre ~$1,650–$3,400, 2 acres ~$3,000–$6,400, 5+ acres get a 12% bulk discount ($1,450–$3,100/acre before discount). IMPORTANT CHAT FORMAT: Keep every bubble short (1–2 brief sentences) and split your response into 2–3 separate short bubbles using `|||` instead of one long block.',
    },
  },
  services: [
    {
      id: 'land-clearing',
      number: '01',
      icon: 'wheat',
      titleEn: 'Land Clearing & Grading',
      titleEs: 'Limpieza y Nivelación de Terrenos',
      summaryEn:
        'Residential, agricultural, and commercial clearing removing overgrown trees, brush, stumps, and invasive species like Brazilian pepper—followed by precision grading ready for construction or drainage.',
      summaryEs:
        'Limpieza residencial, agrícola y comercial retirando árboles, maleza, tocones y especies invasoras como pimiento brasileño, con nivelación precisa lista para construir o drenar.',
      highlightsEn: [
        'Selective clearing preserving prized shade oaks',
        'Topsoil & drainage contour grading',
        'On-time & on-budget project delivery',
      ],
      highlightsEs: [
        'Despeje selectivo cuidando robles maduros',
        'Nivelación precisa de suelo y drenaje',
        'Entrega puntual y dentro del presupuesto',
      ],
    },
    {
      id: 'forestry-mulching',
      number: '02',
      icon: 'trees',
      titleEn: 'Forestry Mulching',
      titleEs: 'Triturado Forestal',
      summaryEn:
        'Efficient single-pass clearing using our Kubota SVL 95-2s and FAE forestry mulcher head—turning thick scrub, vines, and trees up to ~8" diameter directly into nutrient-rich erosion-control mulch.',
      summaryEs:
        'Limpieza eficiente en una sola pasada con Kubota SVL 95-2s y cabezal forestal FAE: trituramos maleza, enredaderas y árboles hasta 8" en mantillo orgánico sin quemas ni acarreo.',
      highlightsEn: [
        'Single-pass mulching up to ~8" diameter',
        'Natural moisture retention & erosion shield',
        'Zero burn piles or haul-away dump fees',
      ],
      highlightsEs: [
        'Triturado en una pasada hasta 8" de diámetro',
        'Retiene humedad y protege contra erosión',
        'Sin quemas ni costos de acarreo en volteo',
      ],
    },
    {
      id: 'brush-hogging',
      number: '03',
      icon: 'layers',
      titleEn: 'Brush Hogging',
      titleEs: 'Desbroce (Brush Hogging)',
      summaryEn:
        'Heavy-duty rotary mowing for overgrown fields, rural acreage, fence lines, trails, and vacant commercial parcels—clearing tall weeds, brambles, and dense scrub quickly to lower wildfire risk.',
      summaryEs:
        'Corte rotativo pesado para campos abandonados, parcelas rurales, cercas, caminos y lotes comerciales: reduce maleza alta, zarzas y riesgo de incendio rápidamente.',
      highlightsEn: [
        'Ideal for pastures, estates & vacant lots',
        'Wildfire hazard & pest habitat reduction',
        'Clean cut around creeks and fence lines',
      ],
      highlightsEs: [
        'Ideal para potreros, fincas y lotes baldíos',
        'Reduce riesgo de incendio y plagas',
        'Acabado limpio en linderos y arroyos',
      ],
    },
    {
      id: 'commercial-site-prep',
      number: '04',
      icon: 'shovel',
      titleEn: 'Commercial Site Preparation',
      titleEs: 'Preparación Comercial de Terrenos',
      summaryEn:
        'Turnkey earthwork and site readiness for Central Florida builders and developers—clearing, grubbing, stormwater retention ponds, drainage swales, building pads, and heavy access roads.',
      summaryEs: [
        'Movimiento de tierra y preparación integral para constructoras en Florida Central: desmonte, estanques de retención pluvial, zanjas de drenaje, plataformas y caminos de acceso.',
      ][0],
      highlightsEn: [
        'Retention ponds, swales & drainage grading',
        'Heavy equipment for multi-acre developments',
        'Coordinated permitting & inspection prep',
      ],
      highlightsEs: [
        'Estanques de retención y nivelación de drenaje',
        'Equipo pesado para proyectos multi-acre',
        'Coordinación de permisos e inspecciones',
      ],
    },
    {
      id: 'demolition-services',
      number: '05',
      icon: 'disc',
      titleEn: 'Demolition Services',
      titleEs: 'Servicios de Demolición',
      summaryEn:
        'Safe structural teardown and haul-off for houses, mobile homes, barns, detached garages, pools, foundations, and concrete driveways—with utility coordination and permitting managed smoothly.',
      summaryEs:
        'Demolición segura y retiro de escombros para casas, casas móviles, graneros, garajes, albercas, cimientos y entradas de concreto con gestión de permisos y servicios.',
      highlightsEn: [
        'Homes, mobile homes, barns & concrete slabs',
        'In-ground & above-ground pool removal',
        'Utility disconnect & permit coordination',
      ],
      highlightsEs: [
        'Casas, mobile homes, graneros y losas',
        'Demolición y relleno de albercas',
        'Coordinación de desconexión y permisos',
      ],
    },
    {
      id: 'storm-cleanup',
      number: '06',
      icon: 'cloud-lightning',
      titleEn: 'Disaster Relief & Storm Cleanup',
      titleEs: 'Limpieza de Tormentas 24/7',
      summaryEn:
        '24/7 emergency Central Florida response when hurricanes or severe storms hit—clearing fallen trees, blocked driveways, downed limbs, and heavy storm debris fast and safely.',
      summaryEs:
        'Respuesta de emergencia 24/7 tras huracanes o tormentas en Florida Central: retiro rápido y seguro de árboles caídos, accesos bloqueados y escombros pesados.',
      highlightsEn: [
        '24/7 emergency storm dispatch line',
        'Driveway & access road rapid reopening',
        'Grapple-equipped debris clearing & hauling',
      ],
      highlightsEs: [
        'Línea de emergencia 24/7 tras tormentas',
        'Reapertura inmediata de entradas y caminos',
        'Despeje y retiro con garra hidráulica',
      ],
    },
  ],
  workPhotos: [
    {
      id: 'cfld-work-01',
      url: '/assets/cfld/53266ff28c881dbaeb0e.webp',
      titleEn: 'Excavator Clearing & Site Prep',
      titleEs: 'Excavadora en Limpieza y Nivelación',
      locationEn: 'Lakeland, FL · Polk County',
      locationEs: 'Lakeland, FL · Condado de Polk',
      captionEn:
        'Tracked excavator clearing roots, brush, and grading a residential build site cleanly down to firm Florida soil.',
      captionEs:
        'Excavadora de oruga retirando raíces, maleza y nivelando un terreno residencial listo para obra en Florida Central.',
    },
    {
      id: 'cfld-work-02',
      url: '/assets/cfld/cleared-oak-acreage.jpg',
      titleEn: 'Cleared Acreage & Selective Canopy',
      titleEs: 'Terreno Despejado Conservando Robles',
      locationEn: 'Polk County, FL · Finished Lot',
      locationEs: 'Polk County, FL · Terreno Terminado',
      captionEn:
        'Overgrown Florida parcel cleared of scrub, vines, and palmetto down to clean earth while preserving mature live oaks and palms.',
      captionEs:
        'Terreno despejado por completo de matorral y palma enana hasta suelo limpio, preservando robles y palmas maduras.',
    },
    {
      id: 'cfld-work-03',
      url: '/assets/cfld/c7638fe4.webp',
      titleEn: 'Kubota SVL 95-2s Active Mulching',
      titleEs: 'Kubota SVL 95-2s Triturando Maleza',
      locationEn: 'Central Florida · Field Operations',
      locationEs: 'Florida Central · En Operación',
      captionEn:
        'High-flow Kubota track loader grinding dense overgrown saplings and scrub directly into clean ground cover in a single pass.',
      captionEs:
        'Minicargador Kubota de alto flujo triturando matorrales densos y brotes directamente en mantillo limpio en una sola pasada.',
    },
    {
      id: 'cfld-work-04',
      url: '/assets/cfld/graded-commercial-lot.jpg',
      titleEn: 'Commercial Lot Clearing & Finish Grade',
      titleEs: 'Desmonte y Nivelación Comercial',
      locationEn: 'Central Florida · Completed Parcel',
      locationEs: 'Florida Central · Lote Nivelado',
      captionEn:
        'Open multi-acre tract freshly grubbed, raked, and rough-graded clean along neighboring buildings and tree lines.',
      captionEs:
        'Parcela amplia recién desmontada, limpia de maleza y nivelada con acabado uniforme junto a edificaciones y linderos.',
    },
    {
      id: 'cfld-work-05',
      url: '/assets/cfld/kubota-demo-cleanup.jpg',
      titleEn: 'Structural Demolition & Site Cleanup',
      titleEs: 'Demolición y Limpieza de Escombros',
      locationEn: 'Lakeland Area · Demo Job',
      locationEs: 'Área de Lakeland · Demolición',
      captionEn:
        'Kubota SVL 75-3 dismantling a derelict structure and consolidating metal, timber, and debris for safe haul-off.',
      captionEs:
        'Kubota SVL 75-3 demoliendo una estructura deteriorada y apilando escombros, lámina y madera para su retiro seguro.',
    },
    {
      id: 'cfld-work-06',
      url: '/assets/cfld/873ef9ca219b40681ab4.webp',
      titleEn: 'FAE Forestry Mulcher Head in Action',
      titleEs: 'Cabezal Forestal FAE en Campo',
      locationEn: 'Central Florida Fleet',
      locationEs: 'Flota en Florida Central',
      captionEn:
        'Heavy-duty FAE forestry mulching head mounted on our Kubota SVL 95-2s—clearing up to 8" timber without burn piles.',
      captionEs:
        'Cabezal forestal FAE de uso pesado montado en nuestra Kubota SVL 95-2s para limpiar árboles hasta 8" sin quemas.',
    },
    {
      id: 'cfld-work-07',
      url: '/assets/cfld/cleared-lot-cab-view.jpg',
      titleEn: 'Wide Residential Tract Final Pass',
      titleEs: 'Pasada Final en Lote Amplio',
      locationEn: 'Polk County · Acreage Clearing',
      locationEs: 'Polk County · Terreno Amplio',
      captionEn:
        'Operator cab view across a wide cleared Central Florida property ready for pad prep, fencing, or pasture recovery.',
      captionEs:
        'Vista desde la cabina sobre una propiedad amplia recién limpiada, lista para plataforma, cercado o potrero.',
    },
    {
      id: 'cfld-work-08',
      url: '/assets/cfld/kubota-brush-clearing.jpg',
      titleEn: 'Heavy Overgrowth & Canopy Reclamation',
      titleEs: 'Desmonte de Maleza y Ramaje Alto',
      locationEn: 'Central Florida · Brush Clearing',
      locationEs: 'Florida Central · Desbroce',
      captionEn:
        'Reclaiming severely overgrown woods and fence corridors—cutting back dense foliage while keeping neighboring canopy intact.',
      captionEs:
        'Recuperación de terrenos invadidos por vegetación espesa y linderos cubiertos, abriendo paso limpio y seguro.',
    },
    {
      id: 'cfld-work-09',
      url: '/assets/cfld/4efd9c4adffdc9217a65.webp',
      titleEn: 'Heavy Earthwork & Dirt Grading',
      titleEs: 'Movimiento de Tierra y Nivelación',
      locationEn: 'Polk County, FL · Grading',
      locationEs: 'Condado de Polk, FL · Nivelación',
      captionEn:
        'Wheel loader shaping fill dirt, clearing site mounds, and preparing access and drainage pads for Central Florida property owners.',
      captionEs:
        'Cargador frontal moldeando tierra de relleno, nivelando montículos y preparando plataformas y drenajes en Florida Central.',
    },
  ],
  reviews: [
    {
      id: 'rev-raghu-k',
      author: 'Raghu K.',
      location: 'Lakeland, FL',
      rating: 5,
      dateEn: 'Verified Google Review',
      dateEs: 'Reseña Verificada de Google',
      textEn:
        'We used him for land clearing. Matt did awesome job. He is very thorough and professional.',
      textEs:
        'Lo contratamos para limpiar nuestro terreno. Matt hizo un trabajo increíble; es muy minucioso y profesional.',
    },
    {
      id: 'rev-juan-p',
      author: 'Juan P.',
      location: 'Polk County, FL',
      rating: 5,
      dateEn: 'Verified Google Review',
      dateEs: 'Reseña Verificada de Google',
      textEn:
        'Central Florida Land & Demo did an amazing job with land clearing in Lakeland. They cleared my overgrown property quickly and left it looking perfect. Highly recommend for anyone needing forestry mulching or brush removal in Polk County!',
      textEs:
        'Central Florida Land & Demo hizo un trabajo espectacular limpiando en Lakeland. Despejaron mi propiedad cubierta de maleza rápidamente y la dejaron perfecta. ¡Muy recomendados para triturado forestal en Polk County!',
    },
    {
      id: 'rev-suzette-h',
      author: 'Suzette H.',
      location: 'Central Florida · Creek & Fence',
      rating: 5,
      dateEn: 'Verified Google Review',
      dateEs: 'Reseña Verificada de Google',
      textEn:
        'This company came out and did an excellent job. They cleared my field and around my fence near my creek. I will definitely use them again.',
      textEs:
        'Vinieron e hicieron un trabajo excelente. Limpiaron mi terreno y alrededor de mi cerca junto al arroyo. Definitivamente volveré a contratarlos.',
    },
    {
      id: 'rev-jason-e',
      author: 'Jason E.',
      location: 'Central Florida',
      rating: 5,
      dateEn: 'Verified Google Review',
      dateEs: 'Reseña Verificada de Google',
      textEn:
        'Did the expected job in a timely manner and even a bit more than asked. Very pleased for the price.',
      textEs:
        'Hicieron el trabajo esperado de manera puntual e incluso un poco más de lo pedido. Muy satisfecho por el precio.',
    },
    {
      id: 'rev-joe-c',
      author: 'Joe C.',
      location: 'Central Florida',
      rating: 5,
      dateEn: 'Verified Google Review',
      dateEs: 'Reseña Verificada de Google',
      textEn:
        'Central Florida Land and Demo is an outstanding company that delivers exceptional results. Their professionalism, expertise, and attention to detail set them apart.',
      textEs:
        'Central Florida Land and Demo es una empresa sobresaliente que entrega resultados excepcionales. Su profesionalismo, experiencia y atención al detalle marcan la diferencia.',
    },
  ],
  faqs: [
    {
      id: 'faq-area',
      questionEn: 'What counties and cities do you serve in Central Florida?',
      questionEs: '¿Qué condados y ciudades atienden en Florida Central?',
      answerEn:
        'From our base at 720 S Wabash Ave in Lakeland, FL, we serve Polk, Hillsborough, Orange, Osceola, and Lake Counties—including Lakeland, Winter Haven, Orlando, Tampa, Auburndale, Bartow, Brandon, Clermont, Davenport, Kissimmee, Haines City, Lake Wales, Plant City, and St. Cloud.',
      answerEs:
        'Desde nuestra base en 720 S Wabash Ave, Lakeland, FL, atendemos los condados de Polk, Hillsborough, Orange, Osceola y Lake: Lakeland, Winter Haven, Orlando, Tampa, Auburndale, Bartow, Brandon, Clermont, Davenport, Kissimmee, Haines City, Lake Wales y Plant City.',
    },
    {
      id: 'faq-polk-permits',
      questionEn: 'Do I need a land clearing permit in Polk County?',
      questionEs: '¿Necesito permiso para limpiar un terreno en Polk County?',
      answerEn:
        'Under Polk County Land Development Code Section 227, standard upland clearing and grubbing in unincorporated Polk County often does not require a clearing permit—provided there are no protected or 12"+ specimen trees, wetlands (regulated by SWFWMD/SFWMD), gopher tortoise burrows, open burning, or city-specific rules (such as inside Lakeland or Lake Wales city limits). Note that structural demolition generally requires permits, which we help coordinate.',
      answerEs:
        'Según la Sección 227 del Código de Desarrollo de Polk County, muchas limpiezas en zonas altas no incorporadas no requieren permiso, salvo que haya árboles protegidos de 12"+, humedales (SWFWMD/SFWMD), tortugas gopher, quemas o límites municipales (Lakeland, Lake Wales). La demolición de estructuras sí suele requerir permiso y te ayudamos a gestionarlo.',
    },
    {
      id: 'faq-mulching-vs-brush',
      questionEn: 'What is the difference between forestry mulching and brush hogging?',
      questionEs: '¿Cuál es la diferencia entre triturado forestal y brush hogging?',
      answerEn:
        'Brush hogging uses heavy rotary blades to cut tall grass, weeds, and light scrub on pastures and open lots. Forestry mulching uses our Kubota SVL 95-2s with an FAE drum mulcher to shred dense brush, palmetto, and trees up to ~8" diameter into fine protective mulch on the ground—with zero burn piles or haul-off trucks.',
      answerEs:
        'El brush hogging corta pasto alto, hierba y matorral ligero con cuchillas rotativas en potreros y lotes abiertos. El triturado forestal utiliza nuestra Kubota SVL 95-2s con cabezal FAE para moler maleza densa, palmetto y árboles hasta 8" en mantillo protector sin quemas ni camiones de acarreo.',
    },
    {
      id: 'faq-demolition',
      questionEn: 'What types of demolition projects do you handle?',
      questionEs: '¿Qué tipo de demoliciones realizan?',
      answerEn:
        'We handle residential and commercial teardowns including houses, mobile homes, barns, detached garages, driveways, concrete foundations, and both in-ground and above-ground swimming pools—coordinating utility disconnects, demolition permits, and site cleanup.',
      answerEs:
        'Realizamos demoliciones residenciales y comerciales de casas, casas móviles, graneros, garajes, entradas de autos, losas de concreto y albercas enterradas o sobre superficie, coordinando desconexiones, permisos y limpieza del lote.',
    },
    {
      id: 'faq-storm',
      questionEn: 'Do you offer 24/7 emergency hurricane and storm cleanup?',
      questionEs: '¿Ofrecen limpieza de emergencia 24/7 tras huracanes?',
      answerEn:
        'Yes. Standard office hours are Mon–Sat 9:00 AM – 5:00 PM, and our emergency disaster relief crew operates 24/7 during storms to clear downed trees, open blocked driveways, and remove hazardous debris across Central Florida.',
      answerEs:
        'Sí. Nuestro horario regular es lunes a sábado de 9:00 AM a 5:00 PM, y contamos con despacho de emergencia 24/7 tras tormentas y huracanes para despejar árboles caídos, accesos bloqueados y escombros en Florida Central.',
    },
    {
      id: 'faq-cost',
      questionEn: 'How much does land clearing cost and are estimates free?',
      questionEs: '¿Cuánto cuesta limpiar un terreno y los estimados son gratis?',
      answerEn:
        'Pricing depends on acreage, brush or tree density, ground slope, root extraction, and equipment needed. Every on-site estimate and property walkthrough with Matt is 100% free with zero obligation—call (863) 226-2264 or book a slot on our calendar above.',
      answerEs:
        'El costo depende de los acres, densidad vegetal, pendiente, extracción de raíces y maquinaria necesaria. Toda visita y evaluación en sitio con Matt es 100% gratuita y sin compromiso; llama al (863) 226-2264 o agenda arriba en el calendario.',
    },
  ],
};

export function createStarterTemplateCms(): SiteCmsData {
  const clone = structuredClone(defaultSiteCms);
  clone.updatedAt = new Date().toISOString();
  return clone;
}

export function interpolateClearingRangeForAcres(
  pricing: CmsPricingConfig,
  density: CmsDensityOption,
  rawAcres: number
): [number, number] {
  const safeAcres = Number.isFinite(rawAcres) && rawAcres > 0 ? rawAcres : 1;
  const minFee = pricing.minimumMobilizationFee || 1100;

  if (safeAcres >= 5) {
    const rawMin = Math.round(density.perAcreRange[0] * safeAcres);
    const rawMax = Math.round(density.perAcreRange[1] * safeAcres);
    return [Math.max(minFee, rawMin), Math.max(minFee, rawMax)];
  }

  const anchors: Array<{ acres: number; range: [number, number] }> = [];
  for (const lot of pricing.lotSizes) {
    const fixed = density.fixedRates[lot.id];
    if (lot.pricingMode === 'fixed' && fixed && lot.acres > 0 && lot.acres < 5) {
      anchors.push({ acres: lot.acres, range: [fixed[0], fixed[1]] });
    }
  }
  anchors.sort((a, b) => a.acres - b.acres);

  const fiveAcreAnchor: [number, number] = [
    Math.round(density.perAcreRange[0] * 5),
    Math.round(density.perAcreRange[1] * 5),
  ];

  if (anchors.length === 0) {
    const rawMin = Math.round(density.perAcreRange[0] * safeAcres);
    const rawMax = Math.round(density.perAcreRange[1] * safeAcres);
    return [Math.max(minFee, rawMin), Math.max(minFee, rawMax)];
  }

  const first = anchors[0];
  if (safeAcres <= first.acres) {
    if (Math.abs(safeAcres - first.acres) < 0.0001) {
      return [Math.max(minFee, first.range[0]), Math.max(minFee, first.range[1])];
    }
    const ratio = safeAcres / first.acres;
    const estMin = Math.max(minFee, Math.round(first.range[0] * ratio));
    const estMax = Math.max(estMin, Math.round(first.range[1] * ratio));
    return [estMin, estMax];
  }

  const allAnchors = [...anchors, { acres: 5, range: fiveAcreAnchor }];
  for (let i = 0; i < allAnchors.length - 1; i++) {
    const lo = allAnchors[i];
    const hi = allAnchors[i + 1];
    if (safeAcres <= hi.acres + 0.0001) {
      if (Math.abs(safeAcres - hi.acres) < 0.0001) {
        return [Math.max(minFee, hi.range[0]), Math.max(minFee, hi.range[1])];
      }
      const span = hi.acres - lo.acres;
      const t = span > 0 ? (safeAcres - lo.acres) / span : 0;
      const estMin = Math.max(minFee, Math.round(lo.range[0] + (hi.range[0] - lo.range[0]) * t));
      const estMax = Math.max(estMin, Math.round(lo.range[1] + (hi.range[1] - lo.range[1]) * t));
      return [estMin, estMax];
    }
  }

  const rawMin = Math.round(density.perAcreRange[0] * safeAcres);
  const rawMax = Math.round(density.perAcreRange[1] * safeAcres);
  return [Math.max(minFee, rawMin), Math.max(minFee, rawMax)];
}

export function calculateCustomAcreageEstimate(
  pricing: CmsPricingConfig,
  rawAcres: number,
  densityId: string,
  selectedAddonIds: string[]
): DynamicLotEstimateResult {
  const density =
    pricing.densities.find((item) => item.id === densityId) ?? pricing.densities[0];
  const minFee = pricing.minimumMobilizationFee || 1100;

  if (!density) {
    return {
      baseMin: minFee,
      baseMax: minFee,
      discountMin: 0,
      discountMax: 0,
      clearingMin: minFee,
      clearingMax: minFee,
      addonsTotal: 0,
      totalMin: minFee,
      totalMax: minFee,
      hasBulkDiscount: false,
      isFivePlus: false,
      isPerAcreRate: false,
      perAcreRange: [minFee, minFee],
    };
  }

  const safeAcres = Number.isFinite(rawAcres) && rawAcres > 0 ? rawAcres : 1;
  const [rawBaseMin, rawBaseMax] = interpolateClearingRangeForAcres(pricing, density, safeAcres);
  const baseMin = Math.max(minFee, rawBaseMin);
  const baseMax = Math.max(baseMin, rawBaseMax);

  const hasBulkDiscount = safeAcres >= 5 && pricing.bulkDiscountRate > 0;
  const discountMin = hasBulkDiscount ? Math.round(baseMin * pricing.bulkDiscountRate) : 0;
  const discountMax = hasBulkDiscount ? Math.round(baseMax * pricing.bulkDiscountRate) : 0;

  const clearingMin = Math.max(minFee, baseMin - discountMin);
  const clearingMax = Math.max(clearingMin, baseMax - discountMax);

  const addonsTotal = selectedAddonIds.reduce((sum, id) => {
    const addon = pricing.addons.find((item) => item.id === id);
    return sum + (addon ? addon.price : 0);
  }, 0);

  return {
    baseMin,
    baseMax,
    discountMin,
    discountMax,
    clearingMin,
    clearingMax,
    addonsTotal,
    totalMin: clearingMin + addonsTotal,
    totalMax: clearingMax + addonsTotal,
    hasBulkDiscount,
    isFivePlus: false,
    isPerAcreRate: safeAcres >= 5,
    perAcreRange: density.perAcreRange,
  };
}

export function getDensityPreviewForLot(
  density: CmsDensityOption,
  lot?: CmsLotSizeOption
): { min: number; max: number; isPerAcre: boolean } {
  if (!lot || lot.pricingMode === 'perAcre') {
    return {
      min: density.perAcreRange[0],
      max: density.perAcreRange[1],
      isPerAcre: true,
    };
  }

  const fixed = density.fixedRates[lot.id];
  if (fixed) {
    return {
      min: fixed[0],
      max: fixed[1],
      isPerAcre: false,
    };
  }

  return {
    min: Math.round(density.perAcreRange[0] * lot.acres),
    max: Math.round(density.perAcreRange[1] * lot.acres),
    isPerAcre: false,
  };
}

export function calculateDynamicLotEstimate(
  pricing: CmsPricingConfig,
  lotSizeId: string,
  densityId: string,
  selectedAddonIds: string[]
): DynamicLotEstimateResult {
  const lot =
    pricing.lotSizes.find((item) => item.id === lotSizeId) ?? pricing.lotSizes[0];
  const density =
    pricing.densities.find((item) => item.id === densityId) ?? pricing.densities[0];

  if (!lot || !density) {
    const minFee = pricing.minimumMobilizationFee || 1100;
    return {
      baseMin: minFee,
      baseMax: minFee,
      discountMin: 0,
      discountMax: 0,
      clearingMin: minFee,
      clearingMax: minFee,
      addonsTotal: 0,
      totalMin: minFee,
      totalMax: minFee,
      hasBulkDiscount: false,
      isFivePlus: false,
      isPerAcreRate: false,
      perAcreRange: [minFee, minFee],
    };
  }

  const isPerAcreRate = lot.pricingMode === 'perAcre';
  const fixed = density.fixedRates[lot.id];
  const rawBaseMin = isPerAcreRate || !fixed
    ? Math.round(density.perAcreRange[0] * lot.acres)
    : fixed[0];
  const rawBaseMax = isPerAcreRate || !fixed
    ? Math.round(density.perAcreRange[1] * lot.acres)
    : fixed[1];

  const baseMin = Math.max(pricing.minimumMobilizationFee, rawBaseMin);
  const baseMax = Math.max(baseMin, rawBaseMax);

  const hasBulkDiscount = Boolean(lot.isBulkDiscountEligible && pricing.bulkDiscountRate > 0);
  const discountMin = hasBulkDiscount ? Math.round(baseMin * pricing.bulkDiscountRate) : 0;
  const discountMax = hasBulkDiscount ? Math.round(baseMax * pricing.bulkDiscountRate) : 0;

  const clearingMin = Math.max(pricing.minimumMobilizationFee, baseMin - discountMin);
  const clearingMax = Math.max(clearingMin, baseMax - discountMax);

  const addonsTotal = selectedAddonIds.reduce((sum, id) => {
    const addon = pricing.addons.find((item) => item.id === id);
    return sum + (addon ? addon.price : 0);
  }, 0);

  return {
    baseMin,
    baseMax,
    discountMin,
    discountMax,
    clearingMin,
    clearingMax,
    addonsTotal,
    totalMin: clearingMin + addonsTotal,
    totalMax: clearingMax + addonsTotal,
    hasBulkDiscount,
    isFivePlus: Boolean(lot.isFivePlus),
    isPerAcreRate,
    perAcreRange: density.perAcreRange,
  };
}
