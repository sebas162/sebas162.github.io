import type { T } from './i18n';

/** Proyectos cortos migrados de Behance. Las láminas originales se muestran completas, en orden. */
export type ShortProject = {
  slug: string;
  name: string;
  year: string;
  kind: T; // cliente o concepto
  platforms: T;
  tools: string;
  title: T;
  summary: T[];
  highlights: T[];
  boards: { folder: string; count: number }[];
  confirm?: string; // nota interna: dato pendiente de confirmar con Sebastian
};

const bitgray: T = { es: 'Cliente, vía Bitgraylabs', en: 'Client, via Bitgraylabs' };

export const shortProjects: ShortProject[] = [
  {
    slug: 'ansab',
    name: 'Ansab',
    year: '2021 – 2022',
    kind: bitgray,
    platforms: { es: 'Web app, iOS y Android', en: 'Web app, iOS and Android' },
    tools: 'Figma, Adobe XD, Illustrator',
    title: {
      es: 'Web app y app móvil enfocadas en eficiencia operativa',
      en: 'A web app and mobile app built for operational efficiency',
    },
    summary: [
      {
        es: 'Lideré el diseño UX/UI de la plataforma de Ansab en web y móvil: acceso, registro, reportes, transacciones, pagos con tarjeta y preferencias de cuenta.',
        en: 'I led the UX/UI design of Ansab’s platform on web and mobile: sign-in, sign-up, reports, transactions, card payments and account preferences.',
      },
    ],
    highlights: [
      { es: 'Identidad y logotipo aplicados a la experiencia digital.', en: 'Identity and logo applied to the digital experience.' },
      { es: 'Flujos de pago con verificación por código y administración de tarjetas.', en: 'Payment flows with code verification and card management.' },
      { es: 'Design system propio para web y móvil.', en: 'Its own design system for web and mobile.' },
    ],
    boards: [
      { folder: 'ansab-web', count: 5 },
      { folder: 'ansab-mobile', count: 5 },
    ],
  },
  {
    slug: 'shared-space',
    name: 'Shared Space',
    year: '2021',
    kind: bitgray,
    platforms: { es: 'iOS y Android', en: 'iOS and Android' },
    tools: 'Adobe XD',
    title: {
      es: 'App móvil de gestión colaborativa para un centro de tratamiento',
      en: 'A collaborative management mobile app for a treatment center',
    },
    summary: [
      {
        es: 'Diseñé la interfaz de una app móvil para la comunidad de un centro de tratamiento: feed, grabación de notas de voz, escritura, eventos, perfil y botón de emergencia, con pruebas funcionales y validaciones de diseño.',
        en: 'I designed the interface of a mobile app for a treatment center’s community: feed, voice note recording, writing, events, profile and an emergency button, with functional tests and design validations.',
      },
    ],
    highlights: [
      { es: 'Navegación radial que pone las cuatro acciones principales al centro.', en: 'Radial navigation that puts the four main actions at the center.' },
      { es: 'Interfaz en tema oscuro en toda la app.', en: 'A dark-themed interface across the app.' },
      { es: 'Acceso directo a emergencias desde el inicio.', en: 'Direct access to emergency help from the home screen.' },
    ],
    boards: [{ folder: 'shared-space', count: 5 }],
  },
  {
    slug: 'variable-steel',
    name: 'Variable Steel',
    year: '2022',
    kind: bitgray,
    platforms: { es: 'Web app', en: 'Web app' },
    tools: 'Figma, Adobe XD',
    title: {
      es: 'Plataforma empresarial para gestionar proyectos de construcción',
      en: 'An enterprise platform to manage construction projects',
    },
    summary: [
      {
        es: 'Lideré la estructura de navegación, los flujos de usuario y los componentes visuales de una plataforma empresarial compleja: creación de proyectos, carga y revisión de planos, archivos, reportes y tablas de datos.',
        en: 'I led the navigation structure, user flows and visual components of a complex enterprise platform: project creation, uploading and reviewing drawings, files, reports and data tables.',
      },
    ],
    highlights: [
      { es: 'Visor de planos integrado al flujo de trabajo.', en: 'A drawing viewer built into the workflow.' },
      { es: 'Tablas densas de información con jerarquía clara.', en: 'Dense data tables with a clear hierarchy.' },
    ],
    boards: [{ folder: 'variable-steel', count: 5 }],
    confirm: 'Confirmar que la lámina "Web App Design" de Behance corresponde a Variable Steel.',
  },
  {
    slug: 'claro',
    name: 'Claro',
    year: '2023',
    kind: { es: 'Rediseño web', en: 'Website redesign' },
    platforms: { es: 'Web, tablet y móvil', en: 'Web, tablet and mobile' },
    tools: 'Figma, Adobe XD',
    title: {
      es: 'Rediseño del sitio de Claro en web y móvil',
      en: 'Redesign of Claro’s website on web and mobile',
    },
    summary: [
      {
        es: 'Rediseño responsive del sitio de Claro: home con promociones, comparación de planes, equipos y protección al usuario, adaptado a escritorio, tablet y celular.',
        en: 'A responsive redesign of Claro’s website: home with promotions, plan comparison, devices and customer protection, adapted to desktop, tablet and phone.',
      },
    ],
    highlights: [
      { es: 'Comparador de planes legible en cualquier pantalla.', en: 'A plan comparison readable on any screen.' },
      { es: 'Sistema responsive de escritorio a celular.', en: 'A responsive system from desktop to phone.' },
    ],
    boards: [{ folder: 'claro', count: 3 }],
    confirm: 'Confirmar si Claro fue cliente (y vía qué empresa) o una propuesta de rediseño.',
  },
  {
    slug: 'you-ticket',
    name: 'You Ticket',
    year: '2021',
    kind: { es: 'Caso de producto propio', en: 'Self-initiated product case' },
    platforms: { es: 'iOS', en: 'iOS' },
    tools: 'Figma, Adobe XD, Illustrator, Photoshop',
    title: {
      es: 'Una app de boletos para eventos, del problema al prototipo',
      en: 'An event ticketing app, from problem to prototype',
    },
    summary: [
      {
        es: 'En México una sola boletera concentra el mercado, con quejas por fraude y por procesos de reembolso. Diseñé una app que da más seguridad y control en la compra de boletos para conciertos, festivales, teatro y deportes.',
        en: 'In Mexico a single ticketing company dominates the market, with complaints about fraud and refunds. I designed an app that gives more security and control when buying tickets for concerts, festivals, theater and sports.',
      },
      {
        es: 'Recorrí el proceso UX completo: benchmarking de TicketCo-Wallet y TicketSwap, arquetipo de usuario, punto de vista y MVP, storytelling, card sorting con 10 personas, task flow, user flow, moodboard, UI kit y prototipo.',
        en: 'I went through the full UX process: benchmarking TicketCo-Wallet and TicketSwap, a user archetype, point of view and MVP, storytelling, card sorting with 10 people, task flow, user flow, moodboard, UI kit and prototype.',
      },
    ],
    highlights: [
      { es: 'MVP centrado en buscar eventos, perfil y boletos virtuales con código QR.', en: 'An MVP focused on finding events, profile and virtual QR tickets.' },
      { es: 'Card sorting con 10 personas y 16 tarjetas para definir la navegación.', en: 'Card sorting with 10 people and 16 cards to define navigation.' },
      { es: 'Prototipo navegable en Figma.', en: 'A clickable prototype in Figma.' },
    ],
    boards: [
      { folder: 'you-ticket', count: 17 },
      { folder: 'you-ticket-mockups', count: 3 },
    ],
  },
  {
    slug: 'app-camp',
    name: 'App Camp',
    year: '2021',
    kind: { es: 'Caso de producto propio', en: 'Self-initiated product case' },
    platforms: { es: 'iOS y Android', en: 'iOS and Android' },
    tools: 'Figma, Illustrator',
    title: {
      es: 'Reservas de glamping para quien quiere salir de la ciudad',
      en: 'Glamping bookings for people who want to escape the city',
    },
    summary: [
      {
        es: 'Después del Covid-19, el turismo de experiencias cercanas a la naturaleza creció rápido. Diseñé una app para descubrir y reservar glampings cerca de la Ciudad de México, pensada para un público de 18 a 34 años.',
        en: 'After Covid-19, nature-based travel grew fast. I designed an app to discover and book glampings near Mexico City, aimed at people aged 18 to 34.',
      },
      {
        es: 'Definí problema, objetivo y solución, evolucioné los wireframes de media fidelidad a un prototipo funcional y armé el UI kit. También estimé el equipo y el esfuerzo para construirla en iOS, Android y web.',
        en: 'I defined the problem, goal and solution, evolved mid-fidelity wireframes into a working prototype and built the UI kit. I also estimated the team and effort to build it on iOS, Android and web.',
      },
    ],
    highlights: [
      { es: 'Investigación de glampings reales en Tlaxcala, Morelos, Hidalgo y CDMX.', en: 'Research on real glampings in Tlaxcala, Morelos, Hidalgo and Mexico City.' },
      { es: 'Evolución de wireframes a prototipo funcional.', en: 'Evolution from wireframes to a working prototype.' },
      { es: 'Estimación de equipo: backend, frontend, iOS, Android, QA, PO y diseño.', en: 'Team estimate: backend, frontend, iOS, Android, QA, PO and design.' },
    ],
    boards: [{ folder: 'app-camp', count: 8 }],
  },
  {
    slug: 'mercado-pago',
    name: 'Mercado Pago',
    year: '2023',
    kind: { es: 'Propuesta de diseño', en: 'Design proposal' },
    platforms: { es: 'Web', en: 'Web' },
    tools: 'Figma',
    title: {
      es: 'Propuesta de landing para el lector de tarjetas de Mercado Pago',
      en: 'A landing page proposal for Mercado Pago’s card reader',
    },
    summary: [
      {
        es: 'Propuesta de diseño para la página que vende el lector de tarjetas: convierte el celular en punto de venta, pagos a meses, costos claros, beneficios y requisitos de uso, hasta el formulario de solicitud.',
        en: 'A design proposal for the page that sells the card reader: turning a phone into a point of sale, installment payments, clear costs, benefits and requirements, down to the request form.',
      },
    ],
    highlights: [
      { es: 'Narrativa de venta de arriba abajo: beneficio, costo, confianza y acción.', en: 'A top-to-bottom sales narrative: benefit, cost, trust and action.' },
    ],
    boards: [{ folder: 'mercado-pago', count: 4 }],
  },
];
