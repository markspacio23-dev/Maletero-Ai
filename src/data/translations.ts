export type Language = 'es' | 'en';
export type PageView = 'restaurants' | 'call-centers';

export interface CallScript {
  id: string;
  callNumber: string;
  contextLabel: string;
  durationSeconds: number;
  caller: string;
  agent: string;
  orderSummary: string;
  channels: string[];
}

export interface DashboardRow {
  id: string;
  t: string;
  n: string;
  s: string;
  live: boolean;
  detail: string;
  channel: string;
}

export interface TranslationContent {
  nav: {
    restaurants: string;
    callCenters: string;
    howItWorks: string;
    demo: string;
    login: string;
    restaurantTitle: string;
    restaurantDesc: string;
    barberTitle: string;
    barberDesc: string;
    bookDemo: string;
    menuLabel: string;
    langLabel: string;
  };
  hero: {
    line1: string;
    line2: string;
    verticals: string[];
    italicLine: string;
    cta: string;
    player: {
      previous: string;
      next: string;
      play: string;
      pause: string;
      voiceOn: string;
      voiceOff: string;
      callerLabel: string;
      agentLabel: string;
    };
    scripts: CallScript[];
  };
  howItWorks: {
    eyebrow: string;
    titleStart: string;
    titleItalic: string;
    subtitle: string;
    steps: {
      n: string;
      tag: string;
      icon: 'phone' | 'message' | 'bag';
      title: string;
      body: string;
    }[];
  };
  industries: {
    titleStart: string;
    titleItalic: string;
    titleEnd: string;
    subtitle: string;
    otherIndustry: string;
    otherIndustryCta: string;
    simulateCall: string;
    inspectHint: string;
    restaurant: {
      kicker: string;
      title: string;
      body: string;
      features: string[];
      panelLabel: string;
      panelTitle: string;
      rows: DashboardRow[];
      simulatedPool: DashboardRow[];
    };
    callCenter: {
      kicker: string;
      title: string;
      body: string;
      features: string[];
      more: string;
      panelLabel: string;
      panelTitle: string;
      rows: DashboardRow[];
      simulatedPool: DashboardRow[];
    };
  };
  callCentersPage: {
    eyebrow: string;
    titleStart: string;
    titleItalic: string;
    subtitle: string;
    cta: string;
    proof: string;
    scripts: CallScript[];
    capabilitiesTitle: string;
    capabilitiesSubtitle: string;
    capabilities: {
      code: string;
      title: string;
      body: string;
      metric: string;
    }[];
    calculator: {
      eyebrow: string;
      title: string;
      subtitle: string;
      dailyCallsLabel: string;
      avgMinutesLabel: string;
      agentsNeededLabel: string;
      monthlyTalkMinutes: string;
      billingNote: string;
      cta: string;
    };
  };
  testimonial: {
    quoteStart: string;
    quoteHighlight: string;
    quoteEnd: string;
    attribution: string;
  };
  cta: {
    titleStart: string;
    titleItalic: string;
    subtitle: string;
    primary: string;
  };
  trustedBy: {
    eyebrow: string;
    titleStart: string;
    titleItalic: string;
    filterLabel: string;
    filters: {
      key: 'all' | 'restaurants' | 'logistics' | 'retail';
      label: string;
    }[];
    partners: {
      id: string;
      name: string;
      category: 'restaurants' | 'logistics' | 'retail';
      categoryLabel: string;
      outcome: string;
    }[];
  };
  manifesto: {
    eyebrow: string;
    stats: {
      value: string;
      label: string;
      meta: string;
    }[];
  };
  faq: {
    eyebrow: string;
    titleStart: string;
    titleItalic: string;
    subtitle: string;
    items: {
      id: string;
      question: string;
      answer: string;
    }[];
  };
  edgeNode: {
    title: string;
    subtitle: string;
    close: string;
    statusOffline: string;
    termuxTitle: string;
    bridgeTitle: string;
    testButton: string;
    testing: string;
    testSuccess: string;
    hint: string;
  };
  footer: {
    tagline: string;
    product: string;
    howItWorks: string;
    industries: string;
    callCenters: string;
    demo: string;
    contact: string;
    location: string;
    legal: string;
    terms: string;
    privacy: string;
    copyright: string;
    madeIn: string;
  };
  contactForm: {
    title: string;
    subtitle: string;
    close: string;
    successTitle: string;
    successBody: string;
    name: string;
    namePlaceholder: string;
    email: string;
    emailPlaceholder: string;
    phone: string;
    phonePlaceholder: string;
    company: string;
    companyPlaceholder: string;
    industry: string;
    industryPlaceholder: string;
    employees: string;
    employeesPlaceholder: string;
    message: string;
    messagePlaceholder: string;
    submit: string;
    submitting: string;
    privacyPrefix: string;
    privacyLink: string;
    errors: {
      MISSING_FIELDS: string;
      INVALID_EMAIL: string;
      INVALID_PHONE: string;
    };
  };
  legal: {
    termsTitle: string;
    termsUpdated: string;
    termsParagraphs: string[];
    privacyTitle: string;
    privacyUpdated: string;
    privacyParagraphs: string[];
    close: string;
  };
}

export const TRANSLATIONS: Record<Language, TranslationContent> = {
  es: {
    nav: {
      restaurants: 'Restaurantes',
      callCenters: 'Call centers',
      howItWorks: 'Cómo funciona',
      demo: 'Demo',
      login: 'Iniciar sesión',
      restaurantTitle: 'Restaurante',
      restaurantDesc: 'Gestión para restaurantes',
      barberTitle: 'Barbería',
      barberDesc: 'Gestión para barberías',
      bookDemo: 'Agenda demo',
      menuLabel: 'Menú',
      langLabel: 'Idioma',
    },
    hero: {
      line1: 'El teléfono',
      line2: 'de tu',
      verticals: ['restaurante', 'call center', 'empresa'],
      italicLine: 'que siempre contesta.',
      cta: 'Agenda tu demo',
      player: {
        previous: 'Anterior',
        next: 'Siguiente',
        play: 'Reproducir',
        pause: 'Pausar',
        voiceOn: 'Voz activa',
        voiceOff: 'Escuchar voz',
        callerLabel: 'Cliente',
        agentLabel: 'Mbarete',
      },
      scripts: [
        {
          id: 'pickup',
          callNumber: '#4821',
          contextLabel: 'RESTAURANTE · PICKUP',
          durationSeconds: 38,
          caller: 'Quiero 2 hamburguesas para pasar en 20 min.',
          agent: 'Van dos hamburguesas, ¿a nombre de quién se las preparamos? Te mando link de pago por WhatsApp.',
          orderSummary: 'Pedido tomado · 2 hamburguesas · Pickup 20 min · $340',
          channels: ['WhatsApp', 'POS', 'Dashboard'],
        },
        {
          id: 'delivery',
          callNumber: '#4822',
          contextLabel: 'RESTAURANTE · DELIVERY',
          durationSeconds: 42,
          caller: '¿Me mandan a domicilio 3 tacos al pastor?',
          agent: 'Claro, 3 de pastor. ¿La dirección es la misma que tienes registrada? Tiempo estimado: 30 minutos.',
          orderSummary: 'Pedido tomado · 3 tacos al pastor · Delivery 30 min · $210',
          channels: ['WhatsApp', 'POS', 'Cocina'],
        },
        {
          id: 'hours',
          callNumber: '#4823',
          contextLabel: 'RESTAURANTE · FAQ 24/7',
          durationSeconds: 24,
          caller: '¿Están abiertos hoy?',
          agent: 'Sí, hoy abrimos hasta las 11 pm. ¿Quieres hacer un pedido para pickup o delivery?',
          orderSummary: 'Consulta resuelta · Horario hoy hasta 23:00 · Enrutado a pedido',
          channels: ['Dashboard', 'Registro'],
        },
        {
          id: 'gluten',
          callNumber: '#4824',
          contextLabel: 'RESTAURANTE · MENÚ',
          durationSeconds: 31,
          caller: '¿Tienen opciones sin gluten?',
          agent: 'Sí, tenemos varias opciones sin gluten en nuestro menú. ¿Te las listo o prefieres que te mande el menú por WhatsApp?',
          orderSummary: 'Menú enviado por WhatsApp · Filtro sin gluten aplicado',
          channels: ['WhatsApp', 'Menú'],
        },
      ],
    },
    howItWorks: {
      eyebrow: 'Cómo funciona',
      titleStart: 'Contesta, toma el pedido y lo ',
      titleItalic: 'manda a tu cocina.',
      subtitle: 'Conectamos Mbarete AI con tu número existente en 48 horas. Tú sigues cocinando — nuestra IA contesta todo lo demás.',
      steps: [
        {
          n: '01',
          tag: 'Conecta',
          icon: 'phone',
          title: 'Tu mismo número.',
          body: 'Mbarete AI se enlaza con tu línea actual en minutos. El cliente marca igual que siempre — y contesta al primer ring.',
        },
        {
          n: '02',
          tag: 'Conversa',
          icon: 'message',
          title: 'Voz humana, en español.',
          body: 'Toma el pedido conversando — sin "presiona 1", sin robot. Entiende modismos, acentos y pausas reales. También en inglés, portugués y más.',
        },
        {
          n: '03',
          tag: 'Entrega',
          icon: 'bag',
          title: 'Directo a tu cocina.',
          body: 'El pedido llega a tu POS o al dashboard de Mbarete AI en tiempo real. Pickup o delivery, ya queda listo para preparar — sin el cliente esperando en línea.',
        },
      ],
    },
    industries: {
      titleStart: 'El ',
      titleItalic: 'call center virtual',
      titleEnd: ' del futuro.',
      subtitle: 'Hecho para restaurantes y call centers de alto volumen.',
      otherIndustry: '¿Otra industria?',
      otherIndustryCta: 'Cuéntanos →',
      simulateCall: '+ Simular llamada',
      inspectHint: 'Haz clic en cualquier fila para ver el detalle',
      restaurant: {
        kicker: 'Nuestro enfoque',
        title: 'Restaurantes.',
        body: 'Porque un pedido perdido el viernes a las 8 pm no se recupera. Mbarete AI está diseñada con la hora pico en mente: responde múltiples llamadas simultáneas, conoce tu menú al derecho y al revés, y cobra al instante.',
        features: [
          'Pedidos de pickup y delivery',
          'Menú completo en memoria — lee modificadores, alérgenos, precios',
          'Confirmación por WhatsApp con tiempo estimado',
          'FAQ 24/7 — horario, ubicación, dietéticos',
        ],
        panelLabel: 'Vista del dashboard · Hoy',
        panelTitle: 'Pedidos activos',
        rows: [
          {
            id: 'r1',
            t: '20:34',
            n: 'Carlos M. · Pickup · $420',
            s: 'LIVE',
            live: true,
            detail: '2x Burger Doble + Papas trufadas · Pago enviado por WhatsApp · Cocina #04',
            channel: 'WhatsApp + POS',
          },
          {
            id: 'r2',
            t: '20:31',
            n: 'L. García · Delivery · $680',
            s: 'OK',
            live: false,
            detail: '4x Tacos rib-eye + Agua fresca · Av. Mariscal López 410 · Reparto asignado',
            channel: 'POS + WhatsApp',
          },
          {
            id: 'r3',
            t: '20:22',
            n: '+595 981·9912 · Pickup · $290',
            s: 'OK',
            live: false,
            detail: '1x Pizza Margherita sin gluten · Listo en 15 min',
            channel: 'POS',
          },
          {
            id: 'r4',
            t: '20:18',
            n: 'Jorge R. · Delivery · $1,120',
            s: 'OK',
            live: false,
            detail: 'Combo familiar 4 personas + Postres · Pagado con link digital',
            channel: 'WhatsApp + POS',
          },
          {
            id: 'r5',
            t: '20:05',
            n: 'Ana P. · Pickup · $340',
            s: 'OK',
            live: false,
            detail: '2x Ensalada César con pollo a la parrilla · Recoge 20:25',
            channel: 'Dashboard',
          },
        ],
        simulatedPool: [
          {
            id: 'rs1',
            t: '20:36',
            n: 'Sofía V. · Delivery · $540',
            s: 'LIVE',
            live: true,
            detail: '3x Rollos sushi + Edamames · Villa Morra · Confirmación WhatsApp',
            channel: 'WhatsApp + POS',
          },
          {
            id: 'rs2',
            t: '20:37',
            n: 'Diego T. · Pickup · $395',
            s: 'LIVE',
            live: true,
            detail: '2x Lomito completo + Papas · Listo en 18 min',
            channel: 'POS',
          },
        ],
      },
      callCenter: {
        kicker: 'Entrantes y salientes',
        title: 'Call centers.',
        body: 'Un agente de voz con IA que opera tus campañas entrantes y salientes: telemarketing, servicio al cliente, cobranza. Contesta o marca, sigue tu guion, resuelve objeciones, tipifica y transfiere a un humano cuando hace falta. Solo pagas el minuto hablando con un contacto real.',
        features: [
          'Cientos de llamadas en paralelo, entrantes y salientes',
          'Telemarketing, servicio al cliente, cobranza y encuestas',
          'Tipifica, escribe en tu CRM y transfiere en caliente',
          'Grabaciones y panel de campaña en tiempo real',
        ],
        more: 'Más sobre call centers',
        panelLabel: 'Panel de campañas · Hoy',
        panelTitle: 'Campañas activas',
        rows: [
          {
            id: 'c1',
            t: '10:34',
            n: 'Telemarketing · Saliente · 120 contactos',
            s: 'LIVE',
            live: true,
            detail: 'Campaña Renovación Anual · 48 llamadas simultáneas · Tasa contacto 64%',
            channel: 'CRM Sync',
          },
          {
            id: 'c2',
            t: '10:33',
            n: 'Servicio al cliente · Entrante · Resuelta',
            s: 'OK',
            live: false,
            detail: 'Consulta estatus de envío #8921 · Resuelta en 1m 42s sin escalación',
            channel: 'Zendesk / CRM',
          },
          {
            id: 'c3',
            t: '10:31',
            n: 'Telemarketing · Interesado · Transferido',
            s: 'OK',
            live: false,
            detail: 'Objeción de precio resuelta · Transferencia en caliente a Ejecutivo #12',
            channel: 'Warm Transfer',
          },
          {
            id: 'c4',
            t: '10:30',
            n: 'Cobranza · Saliente · Promesa de pago',
            s: 'OK',
            live: false,
            detail: 'Factura vencida 15 días · Promesa registrada para el viernes · Link enviado',
            channel: 'WhatsApp + ERP',
          },
          {
            id: 'c5',
            t: '10:28',
            n: 'Encuesta NPS · Saliente · Completada',
            s: 'OK',
            live: false,
            detail: 'Calificación 9/10 registrada · Comentario transcrito al dashboard',
            channel: 'Analytics',
          },
        ],
        simulatedPool: [
          {
            id: 'cs1',
            t: '10:36',
            n: 'Cobranza · Saliente · Acuerdo confirmado',
            s: 'LIVE',
            live: true,
            detail: 'Contacto efectivo · Liga de pago enviada por WhatsApp · Tipificado en CRM',
            channel: 'CRM + WhatsApp',
          },
          {
            id: 'cs2',
            t: '10:37',
            n: 'Soporte · Entrante · Cita reagendada',
            s: 'LIVE',
            live: true,
            detail: 'Cambio de horario validado en calendario · Confirmación enviada',
            channel: 'Calendar + CRM',
          },
        ],
      },
    },
    callCentersPage: {
      eyebrow: 'Para call centers',
      titleStart: 'Agentes de voz con IA para ',
      titleItalic: 'campañas de call center.',
      subtitle: 'Contestan, marcan, conversan, tipifican y transfieren. Cientos de llamadas al mismo tiempo, entrantes y salientes. Multilingüe.',
      cta: 'Agenda tu demo',
      proof: 'Más de 40,000 llamadas hechas.',
      scripts: [
        {
          id: 'telemarketing',
          callNumber: '#9104',
          contextLabel: 'CALL CENTER · TELEMARKETING',
          durationSeconds: 46,
          caller: 'Sí, ¿de qué se trata el plan empresarial? Ahorita tengo otro proveedor.',
          agent: 'Entiendo perfecto. Con Mbarete AI mantienes tu número actual y ahorras hasta 35% sin plazos forzosos. ¿Te transfiero 2 minutos con un asesor para darte tu cotización exacta?',
          orderSummary: 'Tipificado: Interesado · Objeción superada · Transferido en caliente',
          channels: ['CRM', 'Grabación', 'Warm Transfer'],
        },
        {
          id: 'collections',
          callNumber: '#9108',
          contextLabel: 'CALL CENTER · COBRANZA',
          durationSeconds: 34,
          caller: 'Se me pasó la fecha de corte, ¿puedo pagar el viernes por transferencia?',
          agent: 'Claro que sí, dejo registrada tu promesa de pago para este viernes. Te acabo de mandar la referencia por WhatsApp para que no tengas problema.',
          orderSummary: 'Tipificado: Promesa de pago · Fecha: Viernes · Liga enviada',
          channels: ['ERP', 'WhatsApp', 'Dashboard'],
        },
        {
          id: 'support',
          callNumber: '#9115',
          contextLabel: 'CALL CENTER · ATENCIÓN 24/7',
          durationSeconds: 29,
          caller: 'Necesito cambiar la dirección de entrega de mi pedido 4490.',
          agent: 'Listo, ya localicé tu pedido 4490. Confírmame la nueva calle y número y lo actualizo en el sistema ahora mismo.',
          orderSummary: 'Ticket #4490 actualizado · Resolución al primer contacto',
          channels: ['CRM', 'Logística', 'Audio'],
        },
      ],
      capabilitiesTitle: 'Operación completa de principio a fin',
      capabilitiesSubtitle: 'Diseñado para equipos que necesitan escalar capacidad sin contratar decenas de estaciones.',
      capabilities: [
        {
          code: '01',
          title: 'Concurrencia masiva',
          body: 'Opera cientos de llamadas salientes y entrantes al mismo tiempo sin tonos de ocupado ni colas de espera.',
          metric: '100+ llamadas en paralelo',
        },
        {
          code: '02',
          title: 'Guion dinámico y objeciones',
          body: 'Sigue tu árbol de conversación, responde preguntas frecuentes y maneja objeciones reales con naturalidad.',
          metric: 'Latencia sub-segundo',
        },
        {
          code: '03',
          title: 'Tipificación automática en CRM',
          body: 'Cada llamada termina con motivo, resumen, grabación, transcripción y campos actualizados en tu CRM.',
          metric: '100% llamadas tipificadas',
        },
        {
          code: '04',
          title: 'Transferencia en caliente',
          body: 'Cuando detecta intención de compra o un caso sensible, transfiere al agente humano con contexto previo.',
          metric: 'Pago solo por minuto efectivo',
        },
      ],
      calculator: {
        eyebrow: 'Estimador operativo',
        title: 'Calcula tu capacidad mensual',
        subtitle: 'Ajusta el volumen diario de tu campaña para proyectar minutos efectivos y estaciones equivalentes.',
        dailyCallsLabel: 'Llamadas efectivas por día',
        avgMinutesLabel: 'Duración promedio (min)',
        agentsNeededLabel: 'Estaciones humanas equivalentes',
        monthlyTalkMinutes: 'Minutos efectivos / mes',
        billingNote: 'Solo pagas el minuto hablando con un contacto real. Buzones y números no contestados no consumen saldo.',
        cta: 'Cotizar volumen',
      },
    },
    testimonial: {
      quoteStart: '"Antes perdíamos ',
      quoteHighlight: 'más de 60 llamadas al día',
      quoteEnd: ' en hora pico. Ahora Mbarete AI contesta todas — y salen más órdenes que nunca."',
      attribution: 'Dueño de restaurante · Asunción, PY',
    },
    cta: {
      titleStart: 'Deja de perder ',
      titleItalic: 'llamadas.',
      subtitle: 'Agenda una demo de 15 minutos. Te mostramos exactamente cómo Mbarete AI contestaría las llamadas de tu negocio.',
      primary: 'Agenda mi demo',
    },
    trustedBy: {
      eyebrow: 'Confían en Mbarete AI',
      titleStart: 'Equipos que nunca dejan ',
      titleItalic: 'un teléfono sin contestar.',
      filterLabel: 'Filtrar por industria',
      filters: [
        { key: 'all', label: 'Todos' },
        { key: 'restaurants', label: 'Restaurantes' },
        { key: 'logistics', label: 'Logística' },
        { key: 'retail', label: 'Retail' },
      ],
      partners: [
        {
          id: 'brasa',
          name: 'La Brasa Parrilla',
          category: 'restaurants',
          categoryLabel: 'Restaurantes · 4 sucursales',
          outcome: '+38% pedidos telefónicos',
        },
        {
          id: 'rioverde',
          name: 'Río Verde Express',
          category: 'logistics',
          categoryLabel: 'Logística · Última milla',
          outcome: '94% entregas confirmadas',
        },
        {
          id: 'mercado24',
          name: 'Mercado Central 24',
          category: 'retail',
          categoryLabel: 'Retail · Tiendas',
          outcome: 'Atención 24/7 sin espera',
        },
        {
          id: 'takito',
          name: 'Takito & Co.',
          category: 'restaurants',
          categoryLabel: 'Restaurantes · Delivery',
          outcome: '0 llamadas perdidas en pico',
        },
        {
          id: 'andescargo',
          name: 'Andes Cargo',
          category: 'logistics',
          categoryLabel: 'Logística · Envíos',
          outcome: '3,200 guías rastreadas/mes',
        },
        {
          id: 'casasol',
          name: 'Casa Sol Hogar',
          category: 'retail',
          categoryLabel: 'Retail · Omnicanal',
          outcome: '2x velocidad de soporte',
        },
      ],
    },
    manifesto: {
      eyebrow: 'Infraestructura de voz · Latencia de borde',
      stats: [
        { value: '48h', label: 'Activación en tu línea', meta: 'SETUP' },
        { value: '24/7', label: 'Cobertura sin espera', meta: 'UPTIME' },
        { value: '100+', label: 'Llamadas simultáneas', meta: 'CONCURRENCIA' },
      ],
    },
    faq: {
      eyebrow: 'Preguntas frecuentes',
      titleStart: 'Todo lo que necesitas ',
      titleItalic: 'saber.',
      subtitle: 'Respuestas claras sobre implementación, precios, integraciones y seguridad antes de activar tu agente.',
      items: [
        {
          id: 'faq-1',
          question: '¿Cuánto tarda activar Mbarete AI en mi número actual?',
          answer: 'En 48 horas enlazamos tu línea telefónica existente, cargamos tu menú o guion comercial y probamos el flujo completo de extremo a extremo. No necesitas cambiar de número ni instalar hardware nuevo.',
        },
        {
          id: 'faq-2',
          question: '¿Cómo funciona el cobro por minuto efectivo?',
          answer: 'En campañas de call center solo pagas los minutos reales conversando con un contacto. Buzones de voz, números ocupados y llamadas no contestadas tienen costo $0.',
        },
        {
          id: 'faq-3',
          question: '¿Entiende español natural, modismos y distintos acentos?',
          answer: 'Sí. Mbarete AI conversa sin menús de "presiona 1", comprende pausas reales, acentos de Latinoamérica, inglés y portugués, y mantiene respuestas fluidas con latencia sub-segundo.',
        },
        {
          id: 'faq-4',
          question: '¿Se integra con mi POS, WhatsApp y CRM?',
          answer: 'Sí. Cada pedido o tipificación puede enviarse en tiempo real a tu POS de cocina, CRM comercial, ERP o por WhatsApp con link de pago y resumen automático.',
        },
        {
          id: 'faq-5',
          question: '¿Qué pasa si un cliente pide hablar con una persona?',
          answer: 'Mbarete AI detecta intención de compra o casos sensibles y ejecuta una transferencia en caliente hacia tu equipo humano con el contexto y resumen de la conversación ya listo.',
        },
        {
          id: 'faq-6',
          question: '¿Puedo ejecutarlo en nodo local (Termux / llama-server)?',
          answer: 'Sí. Para despliegues soberanos de borde, Mbarete Edge se conecta mediante puente Python y base de datos WAL a tu instancia local de llama-server en el puerto 8080.',
        },
      ],
    },
    edgeNode: {
      title: 'Diagnóstico Nodo Local · Mbarete Edge',
      subtitle: 'Conexión con llama-server (llama.cpp) y puente Python en Termux',
      close: 'Cerrar',
      statusOffline: 'Servidor local esperando en 127.0.0.1:8080 (llama-server)',
      termuxTitle: '1. Comando de arranque en Termux (llama-server):',
      bridgeTitle: '2. Ejecución del puente de borde:',
      testButton: 'Probar enlace de borde',
      testing: 'Verificando socket...',
      testSuccess: 'Respuesta atómica de nodo local',
      hint: 'Asegúrate de tener llama-server activo en el puerto 8080.',
    },
    footer: {
      tagline: 'Agentes de voz con IA para restaurantes y call centers de alto volumen. Contestamos y marcamos para que tu equipo se enfoque en operar.',
      product: 'Producto',
      howItWorks: 'Cómo funciona',
      industries: 'Industrias',
      callCenters: 'Call centers',
      demo: 'Demo',
      contact: 'Contacto',
      location: 'Asunción, Paraguay',
      legal: 'Legal',
      terms: 'Términos',
      privacy: 'Privacidad',
      copyright: '© 2026 Mbarete AI · Todos los derechos reservados',
      madeIn: 'Hecho con ♥ en Paraguay',
    },
    contactForm: {
      title: 'Agenda tu Demo Gratis',
      subtitle: 'Te contactamos en menos de 24 horas',
      close: 'Cerrar',
      successTitle: '¡Solicitud Enviada!',
      successBody: 'Nuestro equipo te contactará pronto.',
      name: 'Nombre *',
      namePlaceholder: 'Tu nombre completo',
      email: 'Email *',
      emailPlaceholder: 'tu@empresa.com',
      phone: 'Teléfono *',
      phonePlaceholder: '+595 (9XX) XXX-XXX',
      company: 'Empresa',
      companyPlaceholder: 'Nombre de tu empresa',
      industry: 'Industria',
      industryPlaceholder: 'Ej: Restaurante, Call center, Hotel, Empresa...',
      employees: 'Empleados',
      employeesPlaceholder: 'Ej: 5, 10-20, 50+...',
      message: 'Mensaje (opcional)',
      messagePlaceholder: 'Cuéntanos sobre tu negocio y qué necesitas automatizar...',
      submit: 'Solicitar Demo Gratis',
      submitting: 'Enviando...',
      privacyPrefix: 'Al enviar, aceptas nuestra ',
      privacyLink: 'Política de Privacidad',
      errors: {
        MISSING_FIELDS: 'Nombre, email y teléfono son requeridos.',
        INVALID_EMAIL: 'El email no tiene un formato válido.',
        INVALID_PHONE: 'Ingresa un teléfono de contacto válido.',
      },
    },
    legal: {
      termsTitle: 'Términos y Condiciones',
      termsUpdated: 'Última actualización: 2026 · Mbarete AI',
      termsParagraphs: [
        'Mbarete AI provee agentes de voz automatizados para atención telefónica de restaurantes, comercios y campañas de call center entrantes y salientes.',
        'La contratación del servicio se realiza mediante activación comercial previa y configuración de líneas telefónicas autorizadas por el titular del negocio.',
        'El cliente es responsable de contar con el consentimiento necesario para campañas salientes y del cumplimiento de la normativa aplicable en su jurisdicción.',
      ],
      privacyTitle: 'Política de Privacidad',
      privacyUpdated: 'Última actualización: 2026 · Mbarete AI',
      privacyParagraphs: [
        'Los datos proporcionados en el formulario de contacto (nombre, correo, teléfono, empresa e industria) se utilizan exclusivamente para coordinar tu demostración comercial y dar seguimiento a tu solicitud.',
        'Las grabaciones, transcripciones y registros de pedidos procesados mediante Mbarete AI se resguardan bajo estrictas medidas de seguridad y solo son accesibles para el titular de la cuenta.',
        'Para ejercer derechos de acceso, rectificación o eliminación de datos puedes escribir a hola@mbarete.ai.',
      ],
      close: 'Entendido',
    },
  },
  en: {
    nav: {
      restaurants: 'Restaurants',
      callCenters: 'Call centers',
      howItWorks: 'How it works',
      demo: 'Demo',
      login: 'Log in',
      restaurantTitle: 'Restaurant',
      restaurantDesc: 'Restaurant management',
      barberTitle: 'Barbershop',
      barberDesc: 'Barbershop management',
      bookDemo: 'Book demo',
      menuLabel: 'Menu',
      langLabel: 'Language',
    },
    hero: {
      line1: 'The phone',
      line2: 'for your',
      verticals: ['restaurant', 'call center', 'business'],
      italicLine: 'that always answers.',
      cta: 'Book your demo',
      player: {
        previous: 'Previous',
        next: 'Next',
        play: 'Play',
        pause: 'Pause',
        voiceOn: 'Voice on',
        voiceOff: 'Listen to voice',
        callerLabel: 'Caller',
        agentLabel: 'Mbarete',
      },
      scripts: [
        {
          id: 'pickup',
          callNumber: '#4821',
          contextLabel: 'RESTAURANT · PICKUP',
          durationSeconds: 38,
          caller: 'I want 2 burgers for pickup in 20 minutes.',
          agent: 'Two burgers coming right up — under what name should we prepare them? I am texting your payment link on WhatsApp.',
          orderSummary: 'Order placed · 2 burgers · Pickup 20 min · $340',
          channels: ['WhatsApp', 'POS', 'Dashboard'],
        },
        {
          id: 'delivery',
          callNumber: '#4822',
          contextLabel: 'RESTAURANT · DELIVERY',
          durationSeconds: 42,
          caller: 'Can you deliver 3 al pastor tacos?',
          agent: 'Of course, 3 al pastor tacos. Is it the same delivery address we have on file? Estimated arrival is 30 minutes.',
          orderSummary: 'Order placed · 3 al pastor tacos · Delivery 30 min · $210',
          channels: ['WhatsApp', 'POS', 'Kitchen'],
        },
        {
          id: 'hours',
          callNumber: '#4823',
          contextLabel: 'RESTAURANT · FAQ 24/7',
          durationSeconds: 24,
          caller: 'Are you open today?',
          agent: 'Yes, we are open today until 11 pm. Would you like to place an order for pickup or delivery?',
          orderSummary: 'Inquiry resolved · Open until 11:00 PM · Routed to order',
          channels: ['Dashboard', 'Log'],
        },
        {
          id: 'gluten',
          callNumber: '#4824',
          contextLabel: 'RESTAURANT · MENU',
          durationSeconds: 31,
          caller: 'Do you have gluten-free options?',
          agent: 'Yes, we have several gluten-free options on our menu. Would you like me to list them or send the menu via WhatsApp?',
          orderSummary: 'Menu sent via WhatsApp · Gluten-free filter applied',
          channels: ['WhatsApp', 'Menu'],
        },
      ],
    },
    howItWorks: {
      eyebrow: 'How it works',
      titleStart: 'Answers, takes the order, and ',
      titleItalic: 'sends it to your kitchen.',
      subtitle: 'We connect Mbarete AI to your existing phone number in 48 hours. You keep cooking — our AI handles everything else.',
      steps: [
        {
          n: '01',
          tag: 'Connect',
          icon: 'phone',
          title: 'Your same number.',
          body: 'Mbarete AI links to your current line in minutes. Customers call the same number as always — and Mbarete picks up on the first ring.',
        },
        {
          n: '02',
          tag: 'Converse',
          icon: 'message',
          title: 'Natural human voice.',
          body: 'Takes orders in natural conversation — no "press 1", no robotic prompts. Understands accents, local slang, and real pauses in Spanish and English.',
        },
        {
          n: '03',
          tag: 'Deliver',
          icon: 'bag',
          title: 'Straight to your kitchen.',
          body: 'Orders land directly in your POS or Mbarete AI dashboard in real time. Pickup or delivery, ready to prep without leaving anyone on hold.',
        },
      ],
    },
    industries: {
      titleStart: 'The ',
      titleItalic: 'virtual call center',
      titleEnd: ' of the future.',
      subtitle: 'Built for busy restaurants and high-volume call centers.',
      otherIndustry: 'Another industry?',
      otherIndustryCta: 'Tell us →',
      simulateCall: '+ Simulate call',
      inspectHint: 'Click any row to inspect details',
      restaurant: {
        kicker: 'Our core focus',
        title: 'Restaurants.',
        body: 'Because a missed order on Friday at 8 pm never comes back. Mbarete AI is built for peak rush hours: answers concurrent calls, knows every item and modifier on your menu, and collects payment instantly.',
        features: [
          'Pickup and delivery phone orders',
          'Full menu in memory — modifiers, allergens, pricing',
          'Instant WhatsApp confirmation with ETA',
          '24/7 FAQ — hours, location, dietary options',
        ],
        panelLabel: 'Dashboard view · Today',
        panelTitle: 'Active orders',
        rows: [
          {
            id: 'r1',
            t: '20:34',
            n: 'Carlos M. · Pickup · $420',
            s: 'LIVE',
            live: true,
            detail: '2x Double Burger + Truffle Fries · Payment link sent on WhatsApp · Station #04',
            channel: 'WhatsApp + POS',
          },
          {
            id: 'r2',
            t: '20:31',
            n: 'L. García · Delivery · $680',
            s: 'OK',
            live: false,
            detail: '4x Rib-eye Tacos + Agua Fresca · Av. Mariscal López 410 · Courier assigned',
            channel: 'POS + WhatsApp',
          },
          {
            id: 'r3',
            t: '20:22',
            n: '+595 981·9912 · Pickup · $290',
            s: 'OK',
            live: false,
            detail: '1x Gluten-free Margherita Pizza · Ready in 15 min',
            channel: 'POS',
          },
          {
            id: 'r4',
            t: '20:18',
            n: 'Jorge R. · Delivery · $1,120',
            s: 'OK',
            live: false,
            detail: 'Family combo for 4 + Desserts · Paid via digital link',
            channel: 'WhatsApp + POS',
          },
          {
            id: 'r5',
            t: '20:05',
            n: 'Ana P. · Pickup · $340',
            s: 'OK',
            live: false,
            detail: '2x Grilled Chicken Caesar Salad · Pickup at 20:25',
            channel: 'Dashboard',
          },
        ],
        simulatedPool: [
          {
            id: 'rs1',
            t: '20:36',
            n: 'Sofía V. · Delivery · $540',
            s: 'LIVE',
            live: true,
            detail: '3x Sushi Rolls + Edamame · Villa Morra · WhatsApp confirmation sent',
            channel: 'WhatsApp + POS',
          },
          {
            id: 'rs2',
            t: '20:37',
            n: 'Diego T. · Pickup · $395',
            s: 'LIVE',
            live: true,
            detail: '2x Loaded Steak Sandwich + Fries · Ready in 18 min',
            channel: 'POS',
          },
        ],
      },
      callCenter: {
        kicker: 'Inbound & outbound',
        title: 'Call centers.',
        body: 'An AI voice agent running your inbound and outbound campaigns: telemarketing, customer support, collections. Answers or dials, follows your script, handles objections, logs dispositions, and warm-transfers to a human when needed. Pay only per minute talking to a real contact.',
        features: [
          'Hundreds of parallel inbound and outbound calls',
          'Telemarketing, customer care, collections, and surveys',
          'Auto-dispositions, CRM sync, and live warm transfers',
          'Full call recordings and real-time campaign dashboard',
        ],
        more: 'More on call centers',
        panelLabel: 'Campaign panel · Today',
        panelTitle: 'Active campaigns',
        rows: [
          {
            id: 'c1',
            t: '10:34',
            n: 'Telemarketing · Outbound · 120 contacts',
            s: 'LIVE',
            live: true,
            detail: 'Annual Renewal Campaign · 48 concurrent calls · 64% contact rate',
            channel: 'CRM Sync',
          },
          {
            id: 'c2',
            t: '10:33',
            n: 'Customer Care · Inbound · Resolved',
            s: 'OK',
            live: false,
            detail: 'Shipment status #8921 · Resolved in 1m 42s with zero escalation',
            channel: 'Zendesk / CRM',
          },
          {
            id: 'c3',
            t: '10:31',
            n: 'Telemarketing · Interested · Transferred',
            s: 'OK',
            live: false,
            detail: 'Price objection handled · Warm-transferred to Closer #12',
            channel: 'Warm Transfer',
          },
          {
            id: 'c4',
            t: '10:30',
            n: 'Collections · Outbound · Promise to pay',
            s: 'OK',
            live: false,
            detail: '15-day overdue invoice · Payment promised for Friday · Link sent',
            channel: 'WhatsApp + ERP',
          },
          {
            id: 'c5',
            t: '10:28',
            n: 'NPS Survey · Outbound · Completed',
            s: 'OK',
            live: false,
            detail: '9/10 rating captured · Verbatim transcript synced to dashboard',
            channel: 'Analytics',
          },
        ],
        simulatedPool: [
          {
            id: 'cs1',
            t: '10:36',
            n: 'Collections · Outbound · Agreement confirmed',
            s: 'LIVE',
            live: true,
            detail: 'Live contact · Payment link texted on WhatsApp · Logged in CRM',
            channel: 'CRM + WhatsApp',
          },
          {
            id: 'cs2',
            t: '10:37',
            n: 'Support · Inbound · Appointment rescheduled',
            s: 'LIVE',
            live: true,
            detail: 'New slot verified on calendar · Confirmation message sent',
            channel: 'Calendar + CRM',
          },
        ],
      },
    },
    callCentersPage: {
      eyebrow: 'For call centers',
      titleStart: 'AI voice agents for ',
      titleItalic: 'call center campaigns.',
      subtitle: 'They answer, dial, converse, log dispositions, and transfer. Hundreds of calls simultaneously, inbound and outbound. Multilingual.',
      cta: 'Book your demo',
      proof: 'Over 40,000 calls completed.',
      scripts: [
        {
          id: 'telemarketing',
          callNumber: '#9104',
          contextLabel: 'CALL CENTER · TELEMARKETING',
          durationSeconds: 46,
          caller: 'Yes, what is the business plan about? I currently use another provider.',
          agent: 'Totally fair. With Mbarete AI you keep your existing number and save up to 35% with no lock-in contracts. Can I connect you for 2 minutes with an advisor for an exact quote?',
          orderSummary: 'Disposition: Qualified · Objection handled · Warm transfer',
          channels: ['CRM', 'Recording', 'Warm Transfer'],
        },
        {
          id: 'collections',
          callNumber: '#9108',
          contextLabel: 'CALL CENTER · COLLECTIONS',
          durationSeconds: 34,
          caller: 'I missed the cutoff date — can I pay via bank transfer on Friday?',
          agent: 'Of course, I have logged your payment commitment for this Friday. I just sent the payment reference to your WhatsApp so it is ready.',
          orderSummary: 'Disposition: Promise to pay · Date: Friday · Reference sent',
          channels: ['ERP', 'WhatsApp', 'Dashboard'],
        },
        {
          id: 'support',
          callNumber: '#9115',
          contextLabel: 'CALL CENTER · 24/7 SUPPORT',
          durationSeconds: 29,
          caller: 'I need to update the delivery address for order 4490.',
          agent: 'Got it, I have order 4490 pulled up. Confirm the new street and number and I will update it in the system right away.',
          orderSummary: 'Ticket #4490 updated · First-call resolution',
          channels: ['CRM', 'Logistics', 'Audio'],
        },
      ],
      capabilitiesTitle: 'End-to-end campaign execution',
      capabilitiesSubtitle: 'Built for operations teams scaling call capacity without expanding physical seats.',
      capabilities: [
        {
          code: '01',
          title: 'Massive concurrency',
          body: 'Run hundreds of inbound and outbound calls simultaneously with zero busy signals or hold queues.',
          metric: '100+ parallel calls',
        },
        {
          code: '02',
          title: 'Dynamic scripts & objections',
          body: 'Follows your decision tree, answers product questions, and handles real-world objections naturally.',
          metric: 'Sub-second latency',
        },
        {
          code: '03',
          title: 'Automated CRM dispositioning',
          body: 'Every call wraps up with outcome code, summary, recording, transcript, and synced CRM fields.',
          metric: '100% calls logged',
        },
        {
          code: '04',
          title: 'Live warm transfers',
          body: 'When buying intent or escalation triggers fire, Mbarete AI briefs and connects your human closer instantly.',
          metric: 'Pay only per live minute',
        },
      ],
      calculator: {
        eyebrow: 'Capacity estimator',
        title: 'Estimate your monthly volume',
        subtitle: 'Adjust your daily connected calls to project effective talk minutes and equivalent seat capacity.',
        dailyCallsLabel: 'Connected calls per day',
        avgMinutesLabel: 'Average handle time (min)',
        agentsNeededLabel: 'Equivalent human seats',
        monthlyTalkMinutes: 'Effective talk minutes / mo',
        billingNote: 'You only pay for minutes spent talking with a real contact. Voicemails and unanswered rings cost $0.',
        cta: 'Request volume quote',
      },
    },
    testimonial: {
      quoteStart: '"We used to miss ',
      quoteHighlight: 'over 60 calls a day',
      quoteEnd: ' during rush hour. Now Mbarete AI answers every single one — and more orders go out than ever."',
      attribution: 'Restaurant Owner · Asunción, PY',
    },
    cta: {
      titleStart: 'Stop missing ',
      titleItalic: 'calls.',
      subtitle: 'Book a 15-minute demo. We will show you exactly how Mbarete AI would answer calls for your business.',
      primary: 'Book my demo',
    },
    trustedBy: {
      eyebrow: 'Trusted by',
      titleStart: 'Teams that never leave ',
      titleItalic: 'a call unanswered.',
      filterLabel: 'Filter by industry',
      filters: [
        { key: 'all', label: 'All' },
        { key: 'restaurants', label: 'Restaurants' },
        { key: 'logistics', label: 'Logistics' },
        { key: 'retail', label: 'Retail' },
      ],
      partners: [
        {
          id: 'brasa',
          name: 'La Brasa Parrilla',
          category: 'restaurants',
          categoryLabel: 'Restaurants · 4 locations',
          outcome: '+38% phone orders',
        },
        {
          id: 'rioverde',
          name: 'Río Verde Express',
          category: 'logistics',
          categoryLabel: 'Logistics · Last mile',
          outcome: '94% confirmed deliveries',
        },
        {
          id: 'mercado24',
          name: 'Mercado Central 24',
          category: 'retail',
          categoryLabel: 'Retail · Stores',
          outcome: '24/7 zero-hold support',
        },
        {
          id: 'takito',
          name: 'Takito & Co.',
          category: 'restaurants',
          categoryLabel: 'Restaurants · Delivery',
          outcome: '0 missed rush-hour calls',
        },
        {
          id: 'andescargo',
          name: 'Andes Cargo',
          category: 'logistics',
          categoryLabel: 'Logistics · Freight',
          outcome: '3,200 waybills/mo',
        },
        {
          id: 'casasol',
          name: 'Casa Sol Hogar',
          category: 'retail',
          categoryLabel: 'Retail · Omnichannel',
          outcome: '2x faster resolution',
        },
      ],
    },
    manifesto: {
      eyebrow: 'Voice infrastructure · Edge latency',
      stats: [
        { value: '48h', label: 'Live on your number', meta: 'SETUP' },
        { value: '24/7', label: 'Zero-hold coverage', meta: 'UPTIME' },
        { value: '100+', label: 'Parallel calls', meta: 'CONCURRENCY' },
      ],
    },
    faq: {
      eyebrow: 'Frequently asked questions',
      titleStart: 'Everything you need to ',
      titleItalic: 'know.',
      subtitle: 'Clear answers on setup time, billing, integrations, and security before launching your voice agent.',
      items: [
        {
          id: 'faq-1',
          question: 'How fast can Mbarete AI go live on our existing number?',
          answer: 'Within 48 hours we link your current phone line, load your menu or campaign script, and run end-to-end call checks. No number change or new hardware required.',
        },
        {
          id: 'faq-2',
          question: 'How does per-live-minute billing work?',
          answer: 'For call center campaigns you only pay for minutes spent talking to a real person. Voicemails, busy tones, and unanswered rings cost $0.',
        },
        {
          id: 'faq-3',
          question: 'Does it understand natural speech and regional accents?',
          answer: 'Yes. Mbarete AI handles natural conversation with no "press 1" menus, understanding real pauses, accents, Spanish, English, and Portuguese with sub-second latency.',
        },
        {
          id: 'faq-4',
          question: 'Can it connect to our POS, WhatsApp, and CRM?',
          answer: 'Yes. Every order and call disposition syncs in real time to your kitchen POS, CRM, ERP, or WhatsApp with instant payment links and structured summaries.',
        },
        {
          id: 'faq-5',
          question: 'What happens when a caller asks for a human?',
          answer: 'Mbarete AI detects buying intent or sensitive escalations and executes a warm transfer to your team with full call context ready on screen.',
        },
        {
          id: 'faq-6',
          question: 'Can I run it on a local edge node (Termux / llama-server)?',
          answer: 'Yes. For sovereign edge deployments, Mbarete Edge connects via Python bridge and WAL storage directly to your local llama-server instance on port 8080.',
        },
      ],
    },
    edgeNode: {
      title: 'Local Edge Node Diagnostics · Mbarete Edge',
      subtitle: 'Connection to llama-server (llama.cpp) & Python bridge in Termux',
      close: 'Close',
      statusOffline: 'Local server waiting at 127.0.0.1:8080 (llama-server)',
      termuxTitle: '1. Termux startup command (llama-server):',
      bridgeTitle: '2. Edge bridge execution:',
      testButton: 'Test edge link',
      testing: 'Verifying socket...',
      testSuccess: 'Local node atomic response',
      hint: 'Ensure llama-server is running on port 8080.',
    },
    footer: {
      tagline: 'AI voice agents for restaurants and high-volume call centers. We answer and dial so your team can focus on operations.',
      product: 'Product',
      howItWorks: 'How it works',
      industries: 'Industries',
      callCenters: 'Call centers',
      demo: 'Demo',
      contact: 'Contact',
      location: 'Asunción, Paraguay',
      legal: 'Legal',
      terms: 'Terms',
      privacy: 'Privacy',
      copyright: '© 2026 Mbarete AI · All rights reserved',
      madeIn: 'Made with ♥ in Paraguay',
    },
    contactForm: {
      title: 'Book Your Free Demo',
      subtitle: 'We reach out in under 24 hours',
      close: 'Close',
      successTitle: 'Request Sent!',
      successBody: 'Our team will contact you shortly.',
      name: 'Name *',
      namePlaceholder: 'Your full name',
      email: 'Email *',
      emailPlaceholder: 'you@company.com',
      phone: 'Phone *',
      phonePlaceholder: '+595 (9XX) XXX-XXX',
      company: 'Company',
      companyPlaceholder: 'Your company name',
      industry: 'Industry',
      industryPlaceholder: 'e.g. Restaurant, Call center, Hotel, Enterprise...',
      employees: 'Employees',
      employeesPlaceholder: 'e.g. 5, 10-20, 50+...',
      message: 'Message (optional)',
      messagePlaceholder: 'Tell us about your business and what you want to automate...',
      submit: 'Request Free Demo',
      submitting: 'Sending...',
      privacyPrefix: 'By submitting, you agree to our ',
      privacyLink: 'Privacy Policy',
      errors: {
        MISSING_FIELDS: 'Name, email, and phone are required.',
        INVALID_EMAIL: 'Please enter a valid email address.',
        INVALID_PHONE: 'Please enter a valid phone number.',
      },
    },
    legal: {
      termsTitle: 'Terms & Conditions',
      termsUpdated: 'Last updated: 2026 · Mbarete AI',
      termsParagraphs: [
        'Mbarete AI provides automated voice agents for inbound restaurant ordering and high-volume inbound/outbound call center campaigns.',
        'Service activation requires commercial onboarding and configuration of phone numbers authorized by the business owner.',
        'Clients are responsible for ensuring proper recipient consent for outbound dialing campaigns and compliance with local telecommunications regulations.',
      ],
      privacyTitle: 'Privacy Policy',
      privacyUpdated: 'Last updated: 2026 · Mbarete AI',
      privacyParagraphs: [
        'Contact details submitted in the demo request form (name, email, phone, company, and industry) are used exclusively to schedule your product walkthrough and respond to your inquiry.',
        'Call recordings, transcripts, and order records processed through Mbarete AI are protected under strict access controls and belong solely to the account holder.',
        'To request data access, correction, or deletion, contact hola@mbarete.ai.',
      ],
      close: 'Close',
    },
  },
};
