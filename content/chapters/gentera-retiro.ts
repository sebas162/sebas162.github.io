import { helpers, genteraShared as G, type ChapterContent } from './types';

const { img, s } = helpers('gentera', 'retiro-sin-tarjeta');

export const genteraRetiro: ChapterContent = {
  project: 'gentera',
  slug: 'retiro-sin-tarjeta',
  title: { es: 'Retiro sin tarjeta', en: 'Cardless withdrawal' },
  tldr: {
    es: 'Diseñé de punta a punta el retiro de efectivo sin tarjeta: generar el código en la app, encontrar un punto Yastás cercano, retirar y dar seguimiento o cancelar, en iOS y Android.',
    en: 'I designed cardless cash withdrawal end to end: generate the code in the app, find a nearby Yastás point, withdraw, and track or cancel it, on iOS and Android.',
  },
  hero: [img('07-confirmar'), img('08-clave'), img('12-detalle-punto')],
  context: [
    {
      es: 'El cliente genera un código desde la app, acude a cualquier punto Yastás, como una tienda de abarrotes, y recibe su efectivo sin usar la tarjeta física.',
      en: 'Customers generate a code in the app, go to any Yastás point, such as a corner store, and get their cash without the physical card.',
    },
    {
      es: 'El monto queda retenido mientras el código está vigente, y el cliente puede cancelarlo para recuperar su saldo.',
      en: 'The amount is held while the code is valid, and customers can cancel it to get their balance back.',
    },
  ],
  problem: {
    es: 'Llevar una operación que empieza en el celular y termina en una tienda física, con dinero retenido, montos en múltiplos de $100 y códigos con vigencia, sin dejar al cliente con dudas en ningún punto.',
    en: 'Carrying an operation that starts on the phone and ends at a physical store, with money on hold, amounts in multiples of MXN 100 and expiring codes, without leaving customers in doubt at any point.',
  },
  role: [G.owner, G.team],
  process: [
    {
      es: 'Mapeé el recorrido completo, de la app a la tienda y de regreso: generación, ubicación de puntos, uso del código, seguimiento en movimientos y cancelación, más cada estado final posible del retiro.',
      en: 'I mapped the full journey, from the app to the store and back: generation, finding points, using the code, tracking in transactions and cancellation, plus every possible final state of the withdrawal.',
    },
    G.cycles,
  ],
  decisions: [
    {
      title: { es: 'Reglas visibles antes de confirmar', en: 'Rules visible before confirming' },
      text: {
        es: 'La pantalla de monto ofrece cantidades rápidas y avisa que solo se retiran múltiplos de $100; la confirmación advierte que el monto quedará retenido hasta usarlo o cancelarlo.',
        en: 'The amount screen offers quick amounts and warns that only multiples of MXN 100 can be withdrawn; the confirmation warns the amount will be held until used or cancelled.',
      },
    },
    {
      title: { es: 'El código se lleva a donde haga falta', en: 'A code you can take anywhere' },
      text: {
        es: 'La clave de retiro se muestra grande, con su vigencia y opciones de descargar y compartir, para que el cliente la tenga a la mano en la tienda o se la envíe a alguien más.',
        en: 'The withdrawal code is shown large, with its validity and download and share options, so customers have it at hand in the store or can send it to someone else.',
      },
    },
    {
      title: { es: 'Del código al punto más cercano', en: 'From the code to the nearest point' },
      text: {
        es: 'Integré un mapa y una lista de puntos Yastás con búsqueda por dirección, dirección y horario de cada punto, y salida directa a la app de mapas.',
        en: 'I integrated a map and a list of Yastás points with address search, each point’s address and hours, and a direct handoff to the maps app.',
      },
    },
    {
      title: { es: 'Seguimiento hasta el final', en: 'Tracking to the very end' },
      text: {
        es: 'Cada retiro vive en movimientos con estado pendiente, realizado, cancelado o vencido, y desde el pendiente el cliente puede cancelarlo y recuperar su dinero.',
        en: 'Every withdrawal lives in transactions as pending, completed, cancelled or expired, and from a pending one customers can cancel it and get their money back.',
      },
    },
  ],
  flow: [
    {
      title: { es: 'Generar el retiro', en: 'Generate the withdrawal' },
      text: {
        es: 'De las acciones rápidas a la clave de retiro lista para usar.',
        en: 'From quick actions to a withdrawal code ready to use.',
      },
      screens: [
        s('01-acciones', 'Acciones rápidas: retirar', 'Quick actions: withdraw'),
        s('03-opciones', 'Generar retiro o revisar movimientos', 'Generate or review withdrawals'),
        s('04-origen', 'Cuenta y montos rápidos', 'Account and quick amounts'),
        s('06-otro-monto', 'Otro monto', 'Custom amount'),
        s('07-confirmar', 'Confirmar: el monto queda retenido', 'Confirm: the amount is held'),
        s('08-clave', 'Clave de retiro', 'Withdrawal code'),
        s('09-comprobante', 'Comprobante descargado', 'Receipt downloaded'),
      ],
    },
    {
      title: { es: 'Encontrar un punto Yastás', en: 'Find a Yastás point' },
      text: {
        es: 'Mapa, lista y detalle de cada punto, con salida a la app de mapas.',
        en: 'Map, list and detail for each point, with a handoff to the maps app.',
      },
      screens: [
        s('10-puntos', 'Mapa de puntos Yastás', 'Map of Yastás points'),
        s('11-lista-puntos', 'Lista de puntos', 'List of points'),
        s('12-detalle-punto', 'Dirección y horario', 'Address and hours'),
        s('13-mapas', 'Abrir en la app de mapas', 'Open in the maps app'),
      ],
    },
    {
      title: { es: 'Dar seguimiento o cancelar', en: 'Track or cancel' },
      text: {
        es: 'Cada retiro con su estado y la opción de cancelarlo mientras esté pendiente.',
        en: 'Every withdrawal with its status and the option to cancel while pending.',
      },
      screens: [
        s('14-movimientos', 'Retiros pendientes y finalizados', 'Pending and finished withdrawals'),
        s('15-pendiente', 'Retiro pendiente', 'Pending withdrawal'),
        s('16-cancelar', 'Confirmar cancelación', 'Confirm cancellation'),
        s('17-cancelado', 'Retiro cancelado', 'Withdrawal cancelled'),
        s('18-realizado', 'Retiro realizado', 'Withdrawal completed'),
        s('19-vencido', 'Retiro vencido', 'Withdrawal expired'),
      ],
    },
  ],
  edge: {
    title: { es: 'Errores y estados alternos', en: 'Errors and edge cases' },
    text: {
      es: 'Fallas al generar o cancelar, estados vacíos y permisos, todos con salida clara.',
      en: 'Failures generating or cancelling, empty states and permissions, all with a clear way forward.',
    },
    screens: [
      s('30-timeout', 'La solicitud tardó demasiado', 'Request took too long'),
      s('31-error-retiro', 'No se pudo generar el retiro', 'Withdrawal could not be generated'),
      s('32-error-cancelar', 'No se pudo cancelar el retiro', 'Withdrawal could not be cancelled'),
      s('33-sin-movimientos', 'Sin retiros pendientes', 'No pending withdrawals'),
      s('34-salir', 'Confirmar salida sin guardar', 'Confirm leaving without saving'),
      s('35-galeria', 'Sin permiso para guardar el comprobante', 'No permission to save the receipt'),
    ],
  },
  platforms: {
    text: {
      es: 'Cada pantalla existe en iOS y Android, adaptada a los patrones de cada plataforma.',
      en: 'Every screen exists on iOS and Android, adapted to each platform’s patterns.',
    },
    pairs: [[s('08-clave', 'iOS: clave de retiro', 'iOS: withdrawal code'), s('40-android-clave', 'Android: clave de retiro', 'Android: withdrawal code')]],
  },
  outcome: [
    G.noMetrics,
    {
      es: 'El recorrido completo, de la app a la tienda y su seguimiento, quedó listo para desarrollo en ambas plataformas.',
      en: 'The full journey, from the app to the store and its tracking, was handed off ready for development on both platforms.',
    },
  ],
  learnings: [G.learning],
};
