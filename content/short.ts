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
    platforms: { es: 'App móvil y panel web', en: 'Mobile app and web panel' },
    tools: 'Figma, Adobe XD, Illustrator',
    title: {
      es: 'Enviar dinero de Estados Unidos a familias en África, aunque no tengan smartphone',
      en: 'Sending money from the US to families in Africa, even without a smartphone',
    },
    summary: [
      {
        es: 'Ansab permite que personas en Estados Unidos envíen dinero a sus familias en una ciudad de África. Lideré el diseño UX/UI de la app móvil para quien envía y del panel administrativo web para operar la plataforma.',
        en: 'Ansab lets people in the United States send money to their families in a city in Africa. I led the UX/UI design of the mobile app for senders and the web admin panel that runs the platform.',
      },
      {
        es: 'El reto era unir dos realidades: en Estados Unidos, tecnología completa; en el destino, personas que ni siquiera tienen smartphone. La solución fue vincular la plataforma con el banco de la ciudad para que el dinero llegue a la familia sin que necesite una app.',
        en: 'The challenge was bridging two realities: full technology in the US, and recipients who don’t even have a smartphone. The solution was linking the platform with the city’s bank so the money reaches the family without them needing an app.',
      },
    ],
    highlights: [
      { es: 'Experiencia diseñada para dos realidades tecnológicas opuestas.', en: 'An experience designed for two opposite technology realities.' },
      { es: 'Envío con verificación por código y administración de tarjetas en la app.', en: 'Transfers with code verification and card management in the app.' },
      { es: 'Panel web para operar envíos, reportes y transacciones.', en: 'A web panel to operate transfers, reports and transactions.' },
      { es: 'Identidad, logotipo y design system propio para web y móvil.', en: 'Identity, logo and its own design system for web and mobile.' },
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
    platforms: { es: 'App móvil y panel web', en: 'Mobile app and web panel' },
    tools: 'Adobe XD',
    title: {
      es: 'Un hub de centros de tratamiento para acompañar la recuperación de adicciones',
      en: 'A hub of treatment centers to support addiction recovery',
    },
    summary: [
      {
        es: 'Shared Space conecta a centros de tratamiento de adicciones a drogas y alcohol con las personas que atienden. Diseñé la app móvil para los pacientes y el panel web para administradores y centros.',
        en: 'Shared Space connects drug and alcohol addiction treatment centers with the people they care for. I designed the mobile app for patients and the web panel for administrators and centers.',
      },
      {
        es: 'La app acompaña el día a día de la recuperación con diario, grabaciones de audio, grupos con todos los del centro, calendario y eventos, además de un acceso directo a emergencias. Incluyó pruebas funcionales y validaciones de diseño.',
        en: 'The app supports day-to-day recovery with a journal, audio recordings, groups with everyone at the center, calendar and events, plus direct access to emergency help. It included functional testing and design validation.',
      },
    ],
    highlights: [
      { es: 'Dos experiencias conectadas: pacientes en móvil, centros y administración en web.', en: 'Two connected experiences: patients on mobile, centers and admins on web.' },
      { es: 'Navegación radial con las acciones principales al centro: feed, grabar, escribir y perfil.', en: 'Radial navigation with the main actions at the center: feed, record, write and profile.' },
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
      es: 'De 5 a 10 horas a 3 segundos: estimar el acero de una obra desde sus planos',
      en: 'From 5–10 hours to 3 seconds: estimating a project’s steel from its drawings',
    },
    summary: [
      {
        es: 'Variable Steel vende acero y hierro a constructoras, y para cotizar necesita leer los planos de cada obra y calcular cuánto material lleva. Diseñé la plataforma web que hace ese trabajo, pensada para competir con herramientas como AutoCAD.',
        en: 'Variable Steel sells steel and iron to construction companies, and to quote it has to read each project’s drawings and calculate how much material it needs. I designed the web platform that does that job, built to compete with tools like AutoCAD.',
      },
      {
        es: 'Lideré la estructura de navegación, los flujos y los componentes de un visor de planos donde el equipo corta, edita, agrega texto, colorea, escala, mide con exactitud y genera la estimación. La lectura de planos pasó de 5 a 10 horas a 3 segundos.',
        en: 'I led the navigation structure, flows and components of a drawing viewer where the team crops, edits, adds text, colors, scales, measures precisely and generates the estimate. Reading drawings went from 5–10 hours to 3 seconds.',
      },
    ],
    highlights: [
      { es: 'Lectura de planos de 5 a 10 horas a 3 segundos.', en: 'Drawing reading cut from 5–10 hours to 3 seconds.' },
      { es: 'Herramientas de edición y medición exacta dentro del visor.', en: 'Editing and precise measuring tools inside the viewer.' },
      { es: 'Estimación de material generada desde el plano.', en: 'Material estimates generated from the drawing.' },
    ],
    boards: [{ folder: 'variable-steel', count: 5 }],
  },
  {
    slug: 'claro',
    name: 'Claro',
    year: '2023',
    kind: { es: 'Cliente', en: 'Client' },
    platforms: { es: 'Web responsive', en: 'Responsive web' },
    tools: 'Figma, Adobe XD',
    title: {
      es: 'Nuevo look and feel del sitio de Claro para Latinoamérica',
      en: 'A new look and feel for Claro’s website across Latin America',
    },
    summary: [
      {
        es: 'Rediseño completo del look and feel del sitio web de Claro para Latinoamérica, responsive de escritorio a celular: home con promociones, comparación de planes, equipos y protección al usuario.',
        en: 'A complete redesign of the look and feel of Claro’s website for Latin America, responsive from desktop to phone: home with promotions, plan comparison, devices and customer protection.',
      },
    ],
    highlights: [
      { es: 'Comparador de planes legible en cualquier pantalla.', en: 'A plan comparison readable on any screen.' },
      { es: 'Sistema responsive de escritorio a celular.', en: 'A responsive system from desktop to phone.' },
    ],
    boards: [{ folder: 'claro', count: 3 }],
  },
  {
    slug: 'you-ticket',
    name: 'You Ticket',
    year: '2021',
    kind: { es: 'Caso de producto propio', en: 'Self-initiated product case' },
    platforms: { es: 'iOS', en: 'iOS' },
    tools: 'Figma, Adobe XD, Illustrator, Photoshop',
    title: {
      es: 'Una app de boletos para competir con Ticketmaster, del problema al prototipo',
      en: 'A ticketing app to compete with Ticketmaster, from problem to prototype',
    },
    summary: [
      {
        es: 'En México una sola boletera concentra el mercado, con quejas por fraude y por procesos de reembolso. Diseñé una app de venta de boletos pensada para competir de frente con Ticketmaster, con más seguridad y control en la compra para conciertos, festivales, teatro y deportes.',
        en: 'In Mexico a single ticketing company dominates the market, with complaints about fraud and refunds. I designed a ticketing app built to compete head-on with Ticketmaster, with more security and control when buying tickets for concerts, festivals, theater and sports.',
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
      es: 'Como Airbnb, pero solo para glampings',
      en: 'Like Airbnb, but only for glamping',
    },
    summary: [
      {
        es: 'Después del Covid-19, el turismo de experiencias cercanas a la naturaleza creció rápido. Diseñé una app de reservas al estilo de Airbnb, enfocada solo en glampings, para descubrirlos y reservarlos cerca de la Ciudad de México; pensada para un público de 18 a 34 años.',
        en: 'After Covid-19, nature-based travel grew fast. I designed an Airbnb-style booking app focused only on glamping, to discover and book them near Mexico City, aimed at people aged 18 to 34.',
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
    kind: { es: 'Rediseño', en: 'Redesign' },
    platforms: { es: 'Web', en: 'Web' },
    tools: 'Figma',
    title: {
      es: 'Rediseño de las páginas de producto de Mercado Pago para captar clientes',
      en: 'Redesigning Mercado Pago’s product pages to win customers',
    },
    summary: [
      {
        es: 'Rediseño completo de las páginas donde Mercado Pago presenta sus productos digitales y físicos, enfocadas en captar clientes. Aquí, la del lector de tarjetas: convierte el celular en punto de venta, pagos a meses, costos claros, beneficios y requisitos, hasta el formulario de solicitud.',
        en: 'A complete redesign of the pages where Mercado Pago presents its digital and physical products, focused on winning customers. Shown here, the card reader page: turning a phone into a point of sale, installments, clear costs, benefits and requirements, down to the request form.',
      },
    ],
    highlights: [
      { es: 'Narrativa de venta de arriba abajo: beneficio, costo, confianza y acción.', en: 'A top-to-bottom sales narrative: benefit, cost, trust and action.' },
    ],
    boards: [{ folder: 'mercado-pago', count: 4 }],
  },
];
