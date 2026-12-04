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
    role: { es: 'UX Designer', en: 'UX Designer' },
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
    period: { es: 'Jul 2023 – hoy', en: 'Jul 2023 – present' },
    platforms: { es: 'Móvil, tablet y web', en: 'Mobile, tablet and web' },
    role: { es: 'Product Designer · Líder de proyecto UX', en: 'Product Designer · UX project lead' },
    title: {
      es: 'Herramientas comerciales y productos digitales para una aerolínea',
      en: 'Commercial tools and digital products for an airline',
    },
    summary: {
      es: 'Lideré dashboards modulares para el área comercial que redujeron 30% el tiempo de consulta, y creé el design system de mi área sobre el sistema global de la marca.',
      en: 'I led modular dashboards for the commercial team that cut lookup time by 30%, and built my area’s design system on top of the brand’s global system.',
    },
    ready: false,
    chapters: [],
  },
  {
    slug: 'hestezna',
    name: 'Hestezna',
    client: { es: 'Hestezna', en: 'Hestezna' },
    period: { es: '2025 – hoy', en: '2025 – present' },
    platforms: { es: 'Web y WhatsApp', en: 'Web and WhatsApp' },
    role: { es: 'Product Design e IA', en: 'Product design and AI' },
    title: {
      es: 'Un CRM con un agente de IA que vende por WhatsApp',
      en: 'A CRM with an AI agent that sells over WhatsApp',
    },
    summary: {
      es: 'Diseño de punta a punta: flujos conversacionales del agente, pipeline de ventas y onboarding, llevados de Figma a producto funcional con desarrollo asistido por IA.',
      en: 'End-to-end design of the agent’s conversation flows, sales pipeline and onboarding, taken from Figma to a working product with AI-assisted development.',
    },
    ready: false,
    chapters: [],
  },
];

export const more: { name: string; line: T }[] = [
  // Descripciones pendientes de confirmar con Sebastian al migrar Behance.
  { name: 'You Ticket', line: { es: 'App móvil', en: 'Mobile app' } },
  { name: 'App Camp', line: { es: 'App móvil', en: 'Mobile app' } },
  { name: 'Mercado Libre', line: { es: 'Propuesta de diseño web', en: 'Web design proposal' } },
];
