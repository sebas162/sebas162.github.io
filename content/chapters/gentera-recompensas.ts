import { helpers, genteraShared as G, type ChapterContent } from './types';

const { img, s } = helpers('gentera', 'recompensas');

export const genteraRecompensas: ChapterContent = {
  project: 'gentera',
  slug: 'recompensas',
  title: { es: 'Recompensas', en: 'Rewards' },
  tldr: {
    es: 'Diseñé la sección de Beneficios de la app, donde el cliente consulta sus puntos y los canjea, en iOS y Android, con estados de carga y error que protegen la confianza en sus recompensas.',
    en: 'I designed the app’s Benefits section, where customers check their points and redeem them, on iOS and Android, with loading and error states that protect trust in their rewards.',
  },
  hero: [img('01-beneficios'), img('02-saldo'), img('31-no-disponible')],
  context: [
    {
      es: 'Beneficios es una de las cuatro secciones principales de la navegación inferior. El cliente gana puntos con las campañas activas del banco y cada punto equivale a $1.',
      en: 'Benefits is one of the four main sections in the bottom navigation. Customers earn points through the bank’s active campaigns, and each point is worth MXN 1.',
    },
    {
      es: 'El canje de puntos ocurre en el sitio web de Compartamos, fuera de la app.',
      en: 'Points are redeemed on the Compartamos website, outside the app.',
    },
  ],
  problem: {
    es: 'Mostrar el valor de los puntos de forma clara y llevar al cliente a canjearlos en otro canal, sin que una falla técnica le haga pensar que perdió sus recompensas.',
    en: 'Showing the value of points clearly and taking customers to redeem them in another channel, without a technical failure making them think they lost their rewards.',
  },
  role: [G.owner, G.team],
  process: [
    {
      es: 'Definí la estructura de la sección, su estado de carga, la salida al sitio web y los estados de error, y los llevé a ambas plataformas.',
      en: 'I defined the section’s structure, its loading state, the handoff to the website and the error states, and brought them to both platforms.',
    },
    G.cycles,
  ],
  decisions: [
    {
      title: { es: 'El valor, en pesos', en: 'Value, in pesos' },
      text: {
        es: 'El saldo muestra los puntos disponibles y su equivalencia (1 punto = $1), y explica cómo ganar más: con las campañas activas, preguntando a su asesor o promotor.',
        en: 'The balance shows available points and their equivalence (1 point = MXN 1), and explains how to earn more: through active campaigns, by asking their advisor or promoter.',
      },
    },
    {
      title: { es: 'Avisar antes de salir de la app', en: 'Warn before leaving the app' },
      text: {
        es: 'Como el canje sucede en la web, un aviso explica a dónde va el cliente antes de llevarlo, para que el cambio de canal no lo sorprenda.',
        en: 'Since redemption happens on the web, a notice explains where customers are going before taking them there, so the channel change doesn’t surprise them.',
      },
    },
    {
      title: { es: 'Las recompensas nunca se ven perdidas', en: 'Rewards never look lost' },
      text: {
        es: 'Si la información no carga, el mensaje dice primero que sus recompensas siguen disponibles y luego ofrece reintentar. El error protege la confianza, no solo informa.',
        en: 'If the information doesn’t load, the message first says their rewards are still available and then offers to retry. The error protects trust, it doesn’t just inform.',
      },
    },
  ],
  flow: [
    {
      title: { es: 'Consultar y canjear', en: 'Check and redeem' },
      text: {
        es: 'Del estado de carga al saldo de puntos y la salida al canje.',
        en: 'From the loading state to the points balance and the redemption handoff.',
      },
      screens: [
        s('01-beneficios', 'Cargando beneficios', 'Loading benefits'),
        s('02-saldo', 'Puntos disponibles', 'Available points'),
        s('03-saldras', 'Aviso: canje en el sitio web', 'Notice: redeem on the website'),
      ],
    },
  ],
  edge: {
    title: { es: 'Errores y estados alternos', en: 'Errors and edge cases' },
    text: {
      es: 'Mensajes que mantienen la confianza aunque el sistema falle.',
      en: 'Messages that keep trust even when the system fails.',
    },
    screens: [
      s('30-timeout', 'La solicitud tardó demasiado', 'Request took too long'),
      s('31-no-disponible', 'Tus recompensas siguen disponibles', 'Your rewards are still available'),
    ],
  },
  platforms: {
    text: {
      es: 'Cada pantalla existe en iOS y Android, adaptada a los patrones de cada plataforma.',
      en: 'Every screen exists on iOS and Android, adapted to each platform’s patterns.',
    },
    pairs: [
      [s('01-beneficios', 'iOS: cargando', 'iOS: loading'), s('40-android-beneficios', 'Android: cargando', 'Android: loading')],
      [s('02-saldo', 'iOS: puntos', 'iOS: points'), s('41-android-saldo', 'Android: puntos', 'Android: points')],
    ],
  },
  outcome: [
    G.noMetrics,
    {
      es: 'La sección de Beneficios quedó lista para desarrollo en ambas plataformas, con su estado de carga y sus errores resueltos.',
      en: 'The Benefits section was handed off ready for development on both platforms, with its loading state and errors resolved.',
    },
  ],
  learnings: [G.learning],
};
