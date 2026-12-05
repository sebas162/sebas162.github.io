import type { T } from './i18n';

/** kind 'system': trabajo transversal que se construyó dentro de cada flujo (no es una etapa final). */
export type Chapter = { slug: string; title: T; line: T; kind?: 'flow' | 'system' };

export type Project = {
  slug: string;
  name: string;
  client: T;
  period: T;
  platforms: T;
  role: T;
  title: T;
  summary: T;
  chapters: Chapter[];
  ready: boolean;
  hero?: string[];
  /** Texto propio para la sección "En todos los flujos" (si no, se usa el genérico). */
  systemText?: T;
  heroWide?: boolean;
};

// Solo hechos confirmados (CV de Sebastian y material de Figma). Sin métricas inventadas.
export const flowsOf = (p: Project) => p.chapters.filter((c) => c.kind !== 'system');
export const systemOf = (p: Project) => p.chapters.filter((c) => c.kind === 'system');

export const featured: Project[] = [
  {
    slug: 'gentera',
    name: 'Gentera',
    client: { es: 'Gentera · Compartamos Banco, vía Multiplica', en: 'Gentera · Compartamos Banco, via Multiplica' },
    period: { es: 'Mar – Dic 2026', en: 'Mar – Dec 2026' },
    platforms: { es: 'iOS y Android', en: 'iOS and Android' },
    role: { es: 'Senior UX Designer', en: 'Senior UX Designer' },
    title: {
      es: 'La app de banca móvil de un banco de microfinanzas',
      en: 'The mobile banking app of a microfinance bank',
    },
    summary: {
      es: 'Lideré de punta a punta el diseño de 9 flujos de la nueva banca móvil de Compartamos en iOS y Android, de inversiones y ahorro a pagos, retiro sin tarjeta y seguridad, y en cada uno construí la arquitectura de navegación y fortalecí el design system del banco.',
      en: 'I led the end-to-end design of 9 flows in Compartamos’ new mobile banking app on iOS and Android, from investments and savings to payments, cardless withdrawal and security, and in each one I built the navigation architecture and strengthened the bank’s design system.',
    },
    ready: true,
    hero: ['/work/gentera/inversiones/12-sim-resultado.webp', '/work/gentera/apartados/08-lista.webp', '/work/gentera/pago-de-servicios/09-enfoca.webp'],
    chapters: [
      { slug: 'inversiones', title: { es: 'Inversiones', en: 'Investments' }, line: { es: 'El flujo completo para invertir desde la app.', en: 'The complete flow to invest from the app.' } },
      { slug: 'apartados', title: { es: 'Apartados', en: 'Savings goals' }, line: { es: 'Crear, depositar, retirar, editar y eliminar una meta de ahorro.', en: 'Create, deposit, withdraw, edit and delete a savings goal.' } },
      { slug: 'recargas', title: { es: 'Recargas', en: 'Mobile top-ups' }, line: { es: 'Recargas de tiempo aire con montos fijos por compañía.', en: 'Prepaid top-ups with fixed amounts per carrier.' } },
      { slug: 'pago-de-servicios', title: { es: 'Pago de servicios', en: 'Bill payments' }, line: { es: 'Catálogo de 30 servicios con captura por código de barras o manual.', en: 'A 30-biller catalog with barcode or manual entry.' } },
      { slug: 'historial', title: { es: 'Historial de movimientos', en: 'Transaction history' }, line: { es: 'Movimientos, estados de transferencia y estados vacíos.', en: 'Transactions, transfer states and empty states.' } },
      { slug: 'retiro-sin-tarjeta', title: { es: 'Retiro sin tarjeta', en: 'Cardless withdrawal' }, line: { es: 'Retirar efectivo sin la tarjeta física.', en: 'Withdraw cash without the physical card.' } },
      { slug: 'recompensas', title: { es: 'Recompensas', en: 'Rewards' }, line: { es: 'Puntos disponibles, su valor y el canje.', en: 'Available points, their value and redemption.' } },
      { slug: 'notificaciones', title: { es: 'Notificaciones push', en: 'Push notifications' }, line: { es: 'Avisos push, centro de notificaciones y preferencias.', en: 'Push alerts, notification center and preferences.' } },
      { slug: 'seguridad', title: { es: 'Seguridad', en: 'Security' }, line: { es: 'Red Wi-Fi no segura y dispositivos modificados.', en: 'Unsafe Wi-Fi networks and modified devices.' } },
      { slug: 'arquitectura', kind: 'system', title: { es: 'Arquitectura de navegación', en: 'Navigation architecture' }, line: { es: 'El menú lateral de todo el ecosistema y sus secciones.', en: 'The side menu for the whole app and its sections.' } },
      { slug: 'design-system', kind: 'system', title: { es: 'Design system', en: 'Design system' }, line: { es: 'Homologación de componentes y plantillas canónicas.', en: 'Aligned components and canonical templates.' } },
    ],
  },
  {
    slug: 'aeromexico',
    name: 'Aeroméxico',
    client: { es: 'Aeroméxico, vía Orion Innovation', en: 'Aeroméxico, via Orion Innovation' },
    period: { es: 'Ago 2023 – hoy', en: 'Aug 2023 – present' },
    platforms: { es: 'Escritorio, tablet y móvil', en: 'Desktop, tablet and mobile' },
    role: { es: 'Product Designer · Líder de proyecto UX', en: 'Product Designer · UX project lead' },
    title: {
      es: 'El portal y las herramientas de una aerolínea para agencias de viaje',
      en: 'An airline’s portal and tools for travel agencies',
    },
    summary: {
      es: 'Lideré el rebrand completo del sitio para agencias de viaje y diseñé desde cero, de punta a punta, todas sus herramientas en escritorio, tablet y móvil. Juntas redujeron 30% el tiempo de consulta de las agencias y aumentaron 37% la adopción, con más de 2,400 usuarios activos.',
      en: 'I led the full rebrand of the travel agency site and designed all of its tools from scratch, end to end, on desktop, tablet and mobile. Together they cut agencies’ lookup time by 30% and raised adoption by 37%, with more than 2,400 active users.',
    },
    systemText: {
      es: 'Los estados de error y el design system no fueron una etapa al final: los construí flujo a flujo, en cada herramienta que diseñé.',
      en: 'Error states and the design system weren’t a final phase: I built them flow by flow, in every tool I designed.',
    },
    ready: true,
    heroWide: true,
    hero: ['/work/aeromexico/herramientas/01-catalogo-d.webp', '/work/aeromexico/asientos/05-seleccion-d.webp', '/work/aeromexico/herramientas/06-correccion-encontrado-d.webp'],
    chapters: [
      { slug: 'sitio-agencias', title: { es: 'Rebrand del sitio para agencias', en: 'Rebranding the agency site' }, line: { es: 'Home, navegación, secciones y correos con la nueva marca.', en: 'Home, navigation, sections and emails with the new brand.' } },
      { slug: 'acceso', title: { es: 'Inicio de sesión y recuperación', en: 'Sign-in and recovery' }, line: { es: 'Acceso, código de verificación y ayuda.', en: 'Access, verification code and help.' } },
      { slug: 'herramientas', title: { es: 'Herramientas para agencias', en: 'Tools for agencies' }, line: { es: 'Catálogo, corrección de nombre, equipaje, check-in y cotizaciones.', en: 'Catalog, name correction, baggage, check-in and quotes.' } },
      { slug: 'waivers', title: { es: 'Waivers y cambio de nombre', en: 'Waivers and name changes' }, line: { es: 'Reporte de waivers y autorización con NIP.', en: 'Waivers report and PIN authorization.' } },
      { slug: 'asientos', title: { es: 'Asientos y Corporate Priority', en: 'Seats and Corporate Priority' }, line: { es: 'Mapa por cabina, varios pasajeros y asientos preferentes.', en: 'Cabin map, several passengers and preferred seats.' } },
      { slug: 'estatus-de-vuelo', title: { es: 'Estatus de vuelo', en: 'Flight status' }, line: { es: 'Consulta por número y fecha.', en: 'Lookup by number and date.' } },
      { slug: 'aeroflow-trip', title: { es: 'AeroFlow Trip', en: 'AeroFlow Trip' }, line: { es: 'Envío de itinerarios por pasajero.', en: 'Itinerary delivery per passenger.' } },
      { slug: 'usuarios', title: { es: 'Usuarios y grupos', en: 'Users and groups' }, line: { es: 'Altas, carga masiva, grupos y permisos.', en: 'Sign-ups, bulk upload, groups and permissions.' } },
      { slug: 'chat-y-atencion', title: { es: 'Chat, encuestas y comunicados', en: 'Chat, surveys and announcements' }, line: { es: 'Global Sales Support y la encuesta en cada herramienta.', en: 'Global Sales Support and the in-tool survey.' } },
      { slug: 'b2b-rifas', title: { es: 'Rifas en eventos B2B', en: 'B2B event raffles' }, line: { es: 'Registro con código de evento.', en: 'Sign-up with an event code.' } },
      { slug: 'errores', kind: 'system', title: { es: 'Errores y estados alternos', en: 'Errors and alternate states' }, line: { es: 'Un mismo lenguaje de errores en todo el portal.', en: 'One error language across the portal.' } },
      { slug: 'design-system', kind: 'system', title: { es: 'Design system del área', en: 'The area’s design system' }, line: { es: 'Color, tipografía, tokens y componentes.', en: 'Color, typography, tokens and components.' } },
    ],
  },
];

