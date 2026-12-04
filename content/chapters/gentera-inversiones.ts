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
    es: 'Diseñé el flujo completo para que un cliente simule, contrate y administre una inversión desde la app, en iOS y Android, con todos sus errores y casos alternos resueltos.',
    en: 'I designed the complete flow for a customer to simulate, open and manage an investment from the app, on iOS and Android, with every error and edge case resolved.',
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
      es: 'Fui el diseñador UX/UI de este flujo de punta a punta, del mapeo al hand-off a desarrollo.',
      en: 'I was the UX/UI designer for this flow end to end, from mapping to developer hand-off.',
    },
    {
      es: 'Trabajé con PO, scrum master, tech lead, desarrolladores iOS, Android y backend, QA, y con los equipos de design system y copy. El banco tenía 3 equipos de banca, cada uno con sus diseñadores.',
      en: 'I worked with the PO, scrum master, tech lead, iOS, Android and backend developers, QA, and the design system and copy teams. The bank had 3 banking squads, each with its own designers.',
    },
  ],
  process: [
    {
      es: 'Mapeé el flujo completo con todas sus ramas: primera inversión, simulador, seguimiento, cambio de instrucción al vencimiento y cada error que podía devolver el sistema.',
      en: 'I mapped the full flow with every branch: first investment, simulator, tracking, changing the maturity instruction and every error the system could return.',
    },
    {
      es: 'Diseñé cada pantalla en paralelo para iOS y Android con el design system del banco, y lo entregué a desarrollo.',
      en: 'I designed every screen in parallel for iOS and Android using the bank’s design system, and handed it off to development.',
    },
  ],
  decisions: [
    {
      title: { es: 'Simular antes de comprometer dinero', en: 'Simulate before committing money' },
      text: {
        es: 'Un simulador de 3 pasos muestra el rendimiento estimado por plazo y marca el plazo recomendado. El cliente compara opciones sin contratar nada.',
        en: 'A 3-step simulator shows the estimated return for each term and flags the recommended one. Customers compare options without committing to anything.',
      },
    },
    {
      title: { es: 'Decidir el vencimiento desde el inicio', en: 'Choose what happens at maturity up front' },
      text: {
        es: 'Al configurar la inversión el cliente elige qué pasa al vencer: reinvertir todo, retirar el rendimiento o recibir todo. Puede cambiarlo después desde el detalle de la inversión.',
        en: 'While setting up, customers choose what happens at maturity: reinvest everything, withdraw the return or receive it all. They can change it later from the investment detail.',
      },
    },
    {
      title: { es: 'Convertir la espera en aprendizaje', en: 'Turn the wait into learning' },
      text: {
        es: 'Mientras se valida el token y se genera la inversión, la pantalla muestra tips de inversión en lugar de un spinner vacío.',
        en: 'While the token is validated and the investment is created, the screen shows investing tips instead of an empty spinner.',
      },
    },
    {
      title: { es: 'Cada error dice qué hacer', en: 'Every error says what to do next' },
      text: {
        es: 'Ningún error es un callejón sin salida: cada uno ofrece una acción concreta, como reintentar, llamar a atención a clientes, ir a sucursal, abrir ajustes o abrir la cuenta necesaria.',
        en: 'No error is a dead end: each one offers a concrete action, such as retrying, calling support, visiting a branch, opening settings or opening the required account.',
      },
    },
  ],
  flow: [
    {
      title: { es: 'Descubrir y contratar', en: 'Discover and invest' },
      text: {
        es: 'De la presentación del producto a la inversión confirmada, en pasos numerados que siempre dejan regresar.',
        en: 'From the product intro to a confirmed investment, in numbered steps that always let you go back.',
      },
      screens: [
        s('01-intro', 'Presentación del producto', 'Product intro'),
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
      es: 'Diseñé 8 casos fuera del camino feliz, cada uno con una salida clara.',
      en: 'I designed 8 cases off the happy path, each with a clear way forward.',
    },
    screens: [
      s('37-sin-cuenta', 'Sin cuenta que permita invertir', 'No eligible account'),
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
      es: 'El flujo quedó listo para desarrollo en ambas plataformas, con el camino feliz, el simulador, la administración y los 8 casos alternos resueltos.',
      en: 'The flow was handed off ready for development on both platforms, with the happy path, the simulator, management and all 8 edge cases resolved.',
    },
  ],
  learnings: [
    {
      es: 'En un producto regulado, los casos de error son la mitad del diseño: definirlos temprano con backend evita sorpresas en desarrollo.',
      en: 'In a regulated product, error cases are half the design: defining them early with backend avoids surprises during development.',
    },
  ],
};

export const chapters = [genteraInversiones];
