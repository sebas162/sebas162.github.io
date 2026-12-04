import type { T } from '../i18n';

export type Screen = { src: string; alt: T; caption?: T };
export type ScreenGroup = { title: T; text: T; screens: Screen[] };
export type Decision = { title: T; text: T };

export type ChapterContent = {
  project: string;
  slug: string;
  title: T;
  tldr: T;
  hero: string[];
  context: T[];
  problem: T;
  role: T[];
  process: T[];
  decisions: Decision[];
  flow: ScreenGroup[];
  edge: ScreenGroup;
  platforms: { text: T; pairs: [Screen, Screen][] };
  outcome: T[];
  learnings: T[];
};

const img = (name: string) => `/work/gentera/inversiones/${name}.webp`;
const s = (name: string, es: string, en: string): Screen => ({ src: img(name), alt: { es, en }, caption: { es, en } });

// BORRADOR: decisiones y aprendizajes pendientes de validar con Sebastian.
export const genteraInversiones: ChapterContent = {
  project: 'gentera',
  slug: 'inversiones',
  title: { es: 'Inversiones', en: 'Investments' },
  tldr: {
    es: 'Lideré de punta a punta el diseño del producto de inversiones de la nueva banca móvil de Compartamos: simulación, contratación y administración en iOS y Android, con cada escenario de error resuelto antes de llegar a desarrollo.',
    en: 'I led the end-to-end design of the investments product in Compartamos’ new mobile banking app: simulation, opening and management on iOS and Android, with every error scenario resolved before it reached development.',
  },
  hero: [img('12-sim-resultado'), img('05-vencimiento'), img('08-exito')],
  context: [
    {
      es: 'Inversiones es un producto nuevo dentro de la nueva Banca Móvil de Compartamos Banco. Permite invertir desde $1,000, a plazos de 28 días a 1 año, sin comisiones y desde el celular.',
      en: 'Investments is a new product inside Compartamos Banco’s new mobile banking app. Customers can invest from MXN 1,000, for terms of 28 days to 1 year, with no fees, from their phone.',
    },
    {
      es: 'Para muchos clientes sería su primera inversión, así que la experiencia tenía que explicar el producto mientras lo vendía.',
      en: 'For many customers it would be their first investment, so the experience had to explain the product while selling it.',
    },
  ],
  problem: {
    es: 'Llevar a personas sin experiencia en inversión a contratar con confianza, en un producto regulado donde cada paso tiene reglas: cuenta permitida, monto mínimo, aviso legal y validación con token.',
    en: 'Getting people with no investing experience to open an investment with confidence, in a regulated product where every step has rules: an eligible account, a minimum amount, a legal notice and token validation.',
  },
  role: [
    {
      es: 'Fui el único diseñador UX/UI de mi equipo y dueño del flujo de punta a punta: del mapeo de escenarios a la entrega a desarrollo.',
      en: 'I was the only UX/UI designer on my squad and owned the flow end to end, from scenario mapping to developer hand-off.',
    },
    {
      es: 'Coordiné el diseño con PO, scrum master, tech lead, desarrollo iOS, Android y backend, QA, y con los equipos de design system y copy, dentro de una operación de 3 equipos de banca con diseñadores en cada uno.',
      en: 'I coordinated design with the PO, scrum master, tech lead, iOS, Android and backend engineering, QA, and the design system and copy teams, inside an organization of 3 banking squads with designers in each.',
    },
  ],
  process: [
    {
      es: 'Mapeé el flujo completo con todas sus ramas: primera inversión, simulador, seguimiento, cambio de instrucción al vencimiento y cada respuesta posible del sistema.',
      en: 'I mapped the full flow with every branch: first investment, simulator, tracking, changing the maturity instruction and every possible system response.',
    },
    {
      es: 'Trabajé en ciclos continuos con producto, desarrollo, backend y QA para descubrir y validar cada escenario, y diseñé cada pantalla en paralelo para iOS y Android sobre el design system del banco.',
      en: 'I worked in continuous cycles with product, engineering, backend and QA to uncover and validate every scenario, and designed each screen in parallel for iOS and Android on the bank’s design system.',
    },
  ],
  decisions: [
    {
      title: { es: 'Confianza antes del compromiso', en: 'Confidence before commitment' },
      text: {
        es: 'Separé la simulación de la contratación. El cliente compara el rendimiento por plazo, con un plazo recomendado, antes de mover un solo peso: así baja la barrera para quien invierte por primera vez.',
        en: 'I separated simulating from investing. Customers compare the return for each term, with a recommended one, before moving a single peso, lowering the barrier for first-time investors.',
      },
    },
    {
      title: { es: 'El cliente tiene el control de su dinero', en: 'Customers stay in control of their money' },
      text: {
        es: 'La instrucción al vencimiento se decide al contratar (reinvertir todo, retirar el rendimiento o recibir todo) y se puede cambiar después desde el detalle de la inversión, sin salir de la app.',
        en: 'The maturity instruction is chosen when investing (reinvest everything, withdraw the return or receive it all) and can be changed later from the investment detail, without leaving the app.',
      },
    },
    {
      title: { es: 'La espera también comunica', en: 'The wait communicates too' },
      text: {
        es: 'Convertí la validación del token y la generación de la inversión en un momento de educación financiera, con tips de inversión en lugar de un spinner sin contexto.',
        en: 'I turned token validation and investment creation into a moment of financial education, with investing tips instead of a spinner with no context.',
      },
    },
    {
      title: { es: 'Cero callejones sin salida', en: 'No dead ends' },
      text: {
        es: 'Con el equipo mapeamos cada respuesta del sistema, y diseñé una salida concreta para cada error: reintentar, contactar a atención a clientes, acudir a sucursal o habilitar permisos.',
        en: 'With the team we mapped every system response, and I designed a concrete way forward for each error: retry, contact support, visit a branch or enable permissions.',
      },
    },
  ],
  flow: [
    {
      title: { es: 'Descubrir y contratar', en: 'Discover and invest' },
      text: {
        es: 'De entender el producto a la inversión confirmada, en pasos numerados que siempre dejan regresar.',
        en: 'From understanding the product to a confirmed investment, in numbered steps that always let you go back.',
      },
      screens: [
        s('03-como-funcionan', 'Cómo funcionan las inversiones', 'How investing works'),
        s('04-generar', 'Paso 1: revisar la inversión', 'Step 1: review the investment'),
        s('05-vencimiento', 'Paso 2: qué pasa al vencimiento', 'Step 2: what happens at maturity'),
        s('06-confirmar', 'Confirmar la operación', 'Confirm the operation'),
        s('07-espera-tips', 'Tips mientras se valida el token', 'Tips while the token is validated'),
        s('08-exito', 'Inversión realizada', 'Investment confirmed'),
        s('09-comprobante', 'Comprobante descargado', 'Receipt downloaded'),
      ],
    },
    {
      title: { es: 'Simular', en: 'Simulate' },
      text: {
        es: 'El cliente elige la cuenta de origen, escribe un monto y compara el rendimiento por plazo.',
        en: 'Customers pick the source account, enter an amount and compare the return for each term.',
      },
      screens: [
        s('10-sim-origen', 'Paso 1: cuenta de origen', 'Step 1: source account'),
        s('11-sim-monto', 'Paso 2: monto a simular', 'Step 2: amount to simulate'),
        s('12-sim-resultado', 'Paso 3: rendimiento por plazo', 'Step 3: return by term'),
      ],
    },
    {
      title: { es: 'Seguir y administrar', en: 'Track and manage' },
      text: {
        es: 'Con inversiones activas, el cliente ve su total, filtra, revisa el detalle y cambia la instrucción al vencimiento.',
        en: 'With active investments, customers see their total, filter, check details and change the maturity instruction.',
      },
      screens: [
        s('20-portafolio', 'Total invertido e inversiones activas', 'Total invested and active investments'),
        s('21-filtros', 'Filtros: todas, por vencer, mayor monto', 'Filters: all, maturing soon, largest'),
        s('22-detalle', 'Detalle de la inversión', 'Investment detail'),
        s('23-manejo', 'Cambiar la instrucción al vencimiento', 'Change the maturity instruction'),
        s('24-ajuste-ok', 'Ajuste guardado', 'Change saved'),
      ],
    },
  ],
  edge: {
    title: { es: 'Errores y estados alternos', en: 'Errors and edge cases' },
    text: {
      es: 'Diseñé 7 casos fuera del camino feliz, cada uno con una salida clara.',
      en: 'I designed 7 cases off the happy path, each with a clear way forward.',
    },
    screens: [
      s('30-monto-minimo', 'Saldo menor al monto mínimo', 'Balance below the minimum'),
      s('31-timeout', 'La solicitud tardó demasiado', 'Request took too long'),
      s('32-no-permitida', 'Operación no permitida: atención a clientes', 'Not allowed: contact support'),
      s('33-sucursal', 'Operación no permitida: ir a sucursal', 'Not allowed: visit a branch'),
      s('34-galeria', 'Sin permiso para guardar el comprobante', 'No permission to save the receipt'),
      s('35-salir', 'Confirmar salida sin guardar', 'Confirm leaving without saving'),
      s('36-error-ajuste', 'Error al cambiar la instrucción', 'Error changing the instruction'),
    ],
  },
  platforms: {
    text: {
      es: 'Cada pantalla existe en iOS y Android, adaptada a los patrones y medidas de cada plataforma: 164 frames de iOS y 136 de Android en este flujo.',
      en: 'Every screen exists on iOS and Android, adapted to each platform’s patterns and sizes: 164 iOS frames and 136 Android frames in this flow.',
    },
    pairs: [
      [s('02-sin-inversiones', 'iOS: sin inversiones', 'iOS: no investments'), s('40-android-sin-inversiones', 'Android: sin inversiones', 'Android: no investments')],
      [s('03-como-funcionan', 'iOS: cómo funciona', 'iOS: how it works'), s('41-android-como-funcionan', 'Android: cómo funciona', 'Android: how it works')],
    ],
  },
  outcome: [
    {
      es: 'La nueva Banca Móvil sigue en construcción, así que aún no hay métricas de uso.',
      en: 'The new mobile banking app is still being built, so there are no usage metrics yet.',
    },
    {
      es: 'El flujo quedó listo para desarrollo en ambas plataformas, con el camino feliz, el simulador, la administración y los 7 casos alternos resueltos.',
      en: 'The flow was handed off ready for development on both platforms, with the happy path, the simulator, management and all 7 edge cases resolved.',
    },
  ],
  learnings: [
    {
      es: 'Validar todas las casuísticas con el equipo completo, de producto a QA, mejora el flujo de trabajo: los escenarios se descubren juntos, en trabajo continuo, y llegan resueltos a desarrollo.',
      en: 'Validating every scenario with the whole team, from product to QA, improves how the team works: scenarios are uncovered together, continuously, and reach development already solved.',
    },
  ],
};

export const chapters = [genteraInversiones];
