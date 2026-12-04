import { helpers, genteraShared as G, type ChapterContent } from './types';

const { img, s } = helpers('gentera', 'seguridad');

export const genteraSeguridad: ChapterContent = {
  project: 'gentera',
  slug: 'seguridad',
  title: { es: 'Seguridad', en: 'Security' },
  tldr: {
    es: 'Diseñé cómo la app protege al cliente en dos riesgos críticos, una red Wi-Fi no segura y un dispositivo con el sistema operativo modificado, en iOS y Android, explicando cada bloqueo sin generar miedo.',
    en: 'I designed how the app protects customers from two critical risks, an unsafe Wi-Fi network and a device with a modified operating system, on iOS and Android, explaining every block without causing fear.',
  },
  hero: [img('02-wifi'), img('05-dispositivo'), img('08-por-que')],
  context: [
    {
      es: 'Un banco debe detener operaciones cuando detecta riesgo: una conexión Wi-Fi no segura durante una transferencia, o un dispositivo con jailbreak o root que puede exponer la información financiera.',
      en: 'A bank must stop operations when it detects risk: an unsafe Wi-Fi connection during a transfer, or a jailbroken or rooted device that can expose financial information.',
    },
  ],
  problem: {
    es: 'Bloquear lo que hay que bloquear sin que el cliente sienta que lo acusan o que la app falló, y darle siempre una forma de resolverlo.',
    en: 'Blocking what must be blocked without customers feeling accused or thinking the app broke, and always giving them a way to fix it.',
  },
  role: [G.owner, G.team],
  process: [
    {
      es: 'Definí con el equipo en qué momento se detecta cada riesgo (al confirmar una operación o al iniciar sesión), qué puede hacer el cliente y cómo explicarlo en lenguaje claro.',
      en: 'With the team I defined when each risk is detected (when confirming an operation or when logging in), what customers can do and how to explain it in plain language.',
    },
    G.cycles,
  ],
  decisions: [
    {
      title: { es: 'La seguridad se presenta como cuidado', en: 'Security framed as care' },
      text: {
        es: 'Los mensajes abren con "Detuvimos la operación por tu seguridad" y "Tu seguridad es nuestra prioridad": el bloqueo se explica como protección, no como error.',
        en: 'Messages open with “We stopped the operation for your security” and “Your security is our priority”: the block is explained as protection, not as an error.',
      },
    },
    {
      title: { es: 'Siempre una salida', en: 'Always a way out' },
      text: {
        es: 'Ante una red no segura, el cliente va directo a ajustes para cambiar de conexión y reintentar. Ante un dispositivo modificado, puede consultar más información.',
        en: 'On an unsafe network, customers go straight to settings to switch connections and retry. On a modified device, they can read more information.',
      },
    },
    {
      title: { es: 'Explicar lo técnico en simple', en: 'Explaining the technical simply' },
      text: {
        es: 'Una sección de ayuda responde qué son las modificaciones del sistema operativo, por qué no se puede usar la app y qué hacer, con un teléfono de orientación.',
        en: 'A help section answers what operating system modifications are, why the app can’t be used and what to do, with a phone number for guidance.',
      },
    },
  ],
  flow: [
    {
      title: { es: 'Red Wi-Fi no segura', en: 'Unsafe Wi-Fi network' },
      text: {
        es: 'Al confirmar una transferencia, la app detiene la operación y guía al cliente a una red confiable.',
        en: 'When confirming a transfer, the app stops the operation and guides customers to a trusted network.',
      },
      screens: [
        s('01-confirmar', 'Confirmar transferencia', 'Confirm transfer'),
        s('02-wifi', 'Operación detenida por red no segura', 'Operation stopped: unsafe network'),
        s('03-saldras', 'Aviso: la sesión se cerrará', 'Notice: the session will close'),
      ],
    },
    {
      title: { es: 'Dispositivo modificado', en: 'Modified device' },
      text: {
        es: 'Al iniciar sesión, la app protege la información y explica por qué.',
        en: 'At login, the app protects the information and explains why.',
      },
      screens: [
        s('04-login', 'Inicio de sesión', 'Login'),
        s('05-dispositivo', 'Dispositivo con sistema modificado', 'Device with a modified system'),
        s('06-dispositivo-login', 'Bloqueo con más información', 'Block with more information'),
        s('07-ayuda', 'Preguntas frecuentes', 'FAQ'),
        s('08-por-que', 'Por qué no puedo usar la app', 'Why I can’t use the app'),
      ],
    },
  ],
  platforms: {
    text: {
      es: 'Cada pantalla existe en iOS y Android: jailbreak en iOS y root en Android se comunican con el mismo lenguaje.',
      en: 'Every screen exists on iOS and Android: jailbreak on iOS and root on Android are communicated in the same language.',
    },
    pairs: [
      [s('02-wifi', 'iOS: red no segura', 'iOS: unsafe network'), s('40-android-wifi', 'Android: red no segura', 'Android: unsafe network')],
      [s('05-dispositivo', 'iOS: dispositivo modificado', 'iOS: modified device'), s('41-android-dispositivo', 'Android: dispositivo modificado', 'Android: modified device')],
    ],
  },
  outcome: [
    G.noMetrics,
    {
      es: 'Ambos escenarios de seguridad quedaron listos para desarrollo en las dos plataformas.',
      en: 'Both security scenarios were handed off ready for development on both platforms.',
    },
  ],
  learnings: [G.learning],
};
