import { helpers, genteraShared as G, type ChapterContent } from './types';

const { img, s } = helpers('gentera', 'design-system');
const arq = helpers('gentera', 'arquitectura');

export const genteraDesignSystem: ChapterContent = {
  project: 'gentera',
  slug: 'design-system',
  title: { es: 'Design system', en: 'Design system' },
  tldr: {
    es: 'Fortalecí el design system del banco homologando componentes entre flujos y definiendo plantillas canónicas de confirmación, éxito y error, para que la app se sienta como un solo producto aunque la construyan 3 equipos.',
    en: 'I strengthened the bank’s design system by aligning components across flows and defining canonical confirmation, success and error templates, so the app feels like one product even though 3 squads build it.',
  },
  hero: [img('01-inversion'), img('02-apartado'), img('03-recargas')],
  context: [
    {
      es: 'Con 3 equipos de banca diseñando en paralelo, mantener la consistencia es un reto constante. El banco ya tenía un design system; mi trabajo fue fortalecerlo.',
      en: 'With 3 banking squads designing in parallel, keeping consistency is a constant challenge. The bank already had a design system; my job was to strengthen it.',
    },
    {
      es: 'No fue una etapa aparte: cada flujo que diseñé usó el sistema y lo alimentó con componentes y patrones nuevos.',
      en: 'It wasn’t a separate phase: every flow I designed used the system and fed it new components and patterns.',
    },
  ],
  problem: {
    es: 'Evitar que cada equipo reinventara componentes y pantallas comunes, y alinear la forma de pedir y documentar componentes entre diseño y desarrollo.',
    en: 'Preventing each squad from reinventing common components and screens, and aligning how components are requested and documented between design and engineering.',
  },
  role: [
    {
      es: 'Fui responsable de la homologación de la card principal de UI y colaboré con el equipo de design system en los procesos de solicitud de componentes.',
      en: 'I owned the alignment of the main UI card and worked with the design system team on the component request process.',
    },
    G.team,
  ],
  process: [
    {
      es: 'Identifiqué patrones repetidos entre inversiones, apartados y recargas, como la selección de cuenta de origen, y los consolidé en un solo componente documentado.',
      en: 'I identified repeated patterns across investments, savings goals and top-ups, like choosing the source account, and consolidated them into a single documented component.',
    },
    {
      es: 'Definí plantillas y flujos canónicos para los momentos que se repiten en toda la app: confirmar, éxito, espera y error.',
      en: 'I defined canonical templates and flows for the moments repeated across the app: confirm, success, waiting and error.',
    },
  ],
  decisions: [
    {
      title: { es: 'Un componente, todos los flujos', en: 'One component, every flow' },
      text: {
        es: 'La card de selección de cuenta es la misma en inversiones, apartados y recargas: nombre, terminación, saldo y etiquetas como "Con apartados". El cliente la reconoce en cualquier flujo.',
        en: 'The account selection card is the same in investments, savings goals and top-ups: name, last digits, balance and tags like “With savings goals”. Customers recognize it in any flow.',
      },
    },
    {
      title: { es: 'Momentos canónicos', en: 'Canonical moments' },
      text: {
        es: 'Confirmar, éxito y error siguen la misma estructura en toda la app, con espacio para los datos propios de cada operación.',
        en: 'Confirm, success and error follow the same structure across the app, with room for each operation’s own data.',
      },
    },
    {
      title: { es: 'Diseño y desarrollo hablan igual', en: 'Design and engineering speak the same language' },
      text: {
        es: 'Homologué los procesos de solicitud de componentes para reducir interpretaciones entre lo diseñado y lo construido.',
        en: 'I aligned the component request process to reduce interpretation gaps between what was designed and what was built.',
      },
    },
  ],
  flow: [
    {
      title: { es: 'Card de selección de cuenta', en: 'Account selection card' },
      text: {
        es: 'El mismo componente en tres flujos distintos.',
        en: 'The same component across three different flows.',
      },
      screens: [
        s('01-inversion', 'Inversiones', 'Investments'),
        s('02-apartado', 'Apartados', 'Savings goals'),
        s('03-recargas', 'Recargas', 'Top-ups'),
      ],
    },
    {
      title: { es: 'Plantillas canónicas', en: 'Canonical templates' },
      text: {
        es: 'Confirmación, éxito, espera y error con la misma estructura en cada operación.',
        en: 'Confirmation, success, waiting and error with the same structure in every operation.',
      },
      screens: [
        arq.s('c01-confirmar', 'Confirmar', 'Confirm'),
        arq.s('c02-exito', 'Comprobante de éxito', 'Success receipt'),
        arq.s('c04-recarga-ok', 'Éxito en otra operación', 'Success in another operation'),
        arq.s('c09-exito-cero', 'Éxito con aviso parcial', 'Success with a partial notice'),
        arq.s('c07-timeout', 'Espera prolongada', 'Long wait'),
        arq.s('c08-error', 'Error en contexto', 'Error in context'),
      ],
    },
  ],
  platforms: {
    text: {
      es: 'El componente se define para iOS y Android, respetando los patrones de cada plataforma.',
      en: 'The component is defined for iOS and Android, respecting each platform’s patterns.',
    },
    pairs: [
      [s('01-inversion', 'iOS: inversiones', 'iOS: investments'), s('04-android-inversion', 'Android: inversiones', 'Android: investments')],
      [s('02-apartado', 'iOS: apartados', 'iOS: savings goals'), s('05-android-apartado', 'Android: apartados', 'Android: savings goals')],
      [s('03-recargas', 'iOS: recargas', 'iOS: top-ups'), s('06-android-recargas', 'Android: recargas', 'Android: top-ups')],
    ],
  },
  outcome: [
    G.noMetrics,
    {
      es: 'La card homologada y las plantillas canónicas quedaron como base compartida para los flujos de los 3 equipos de banca.',
      en: 'The aligned card and canonical templates became the shared foundation for the flows of the 3 banking squads.',
    },
  ],
  learnings: [
    {
      es: 'Un design system se sostiene con procesos, no solo con componentes: alinear cómo se piden y documentan evita que la consistencia dependa de cada persona.',
      en: 'A design system is sustained by processes, not just components: aligning how they are requested and documented keeps consistency from depending on each individual.',
    },
  ],
};
