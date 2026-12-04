import { helpers, genteraShared as G, type ChapterContent } from './types';

const { img, s } = helpers('gentera', 'historial');

export const genteraHistorial: ChapterContent = {
  project: 'gentera',
  slug: 'historial',
  title: { es: 'Historial de movimientos', en: 'Transaction history' },
  tldr: {
    es: 'Diseñé el historial de movimientos y el detalle de cada tipo de operación de la app, de SPEI y CoDi a inversiones, recargas y donativos, en iOS y Android, con estados de transferencia claros y comprobantes descargables.',
    en: 'I designed the transaction history and the detail for every operation type in the app, from SPEI and CoDi transfers to investments, top-ups and donations, on iOS and Android, with clear transfer states and downloadable receipts.',
  },
  hero: [img('01-movimientos'), img('02-spei'), img('13-transferencia-revision')],
  context: [
    {
      es: 'El historial es donde el cliente confirma que su dinero se movió como esperaba. Concentra operaciones de naturaleza muy distinta: transferencias SPEI, cobros y pagos CoDi, pagos con tarjeta, inversiones, apartados, recargas, pagos de servicios, retiros de efectivo y donativos.',
      en: 'The history is where customers confirm their money moved as expected. It brings together very different operations: SPEI transfers, CoDi requests and payments, card payments, investments, savings goals, top-ups, bill payments, cash withdrawals and donations.',
    },
  ],
  problem: {
    es: 'Darle a cada tipo de operación el detalle que necesita, con datos y regulación distintos, sin que el historial se sienta como diez productos diferentes.',
    en: 'Giving each operation type the detail it needs, with different data and regulation, without the history feeling like ten different products.',
  },
  role: [G.owner, G.team],
  process: [
    {
      es: 'Inventarié cada tipo de movimiento y los datos que requiere su detalle (clave de rastreo, folio, referencia, beneficiario, comisiones), y definí una estructura común que cada operación completa con lo suyo.',
      en: 'I inventoried every transaction type and the data its detail requires (tracking key, folio, reference, beneficiary, fees), and defined a common structure that each operation fills with its own fields.',
    },
    G.cycles,
  ],
  decisions: [
    {
      title: { es: 'Una plantilla, todos los movimientos', en: 'One template, every transaction' },
      text: {
        es: 'Todos los detalles comparten la misma jerarquía: tipo de operación, estado, monto, fecha, acciones de descargar y compartir, y la tabla de datos. El cliente aprende a leer uno y los entiende todos.',
        en: 'Every detail shares the same hierarchy: operation type, status, amount, date, download and share actions, and the data table. Customers learn to read one and understand them all.',
      },
    },
    {
      title: { es: 'El estado se entiende de un vistazo', en: 'Status at a glance' },
      text: {
        es: 'Las transferencias tienen tres estados visualmente distintos, enviada, en revisión y rechazada, con el copy ajustado para que el cliente sepa qué pasó y qué sigue.',
        en: 'Transfers have three visually distinct states, sent, under review and rejected, with copy tuned so customers know what happened and what comes next.',
      },
    },
    {
      title: { es: 'Reconocer y reportar', en: 'Recognize and report' },
      text: {
        es: 'El historial invita a seleccionar cualquier operación desconocida para reportarla desde su detalle, y cada detalle ofrece ayuda directa con atención a clientes.',
        en: 'The history invites customers to select any unrecognized operation to report it from its detail, and every detail offers direct help from customer support.',
      },
    },
    {
      title: { es: 'Estados vacíos que orientan', en: 'Empty states that guide' },
      text: {
        es: 'Sin movimientos en los últimos 15 o 90 días, la pantalla explica dónde aparecerán y ofrece revisar meses anteriores en lugar de quedarse en blanco.',
        en: 'With no transactions in the last 15 or 90 days, the screen explains where they will appear and offers to check earlier months instead of staying blank.',
      },
    },
  ],
  flow: [
    {
      title: { es: 'Movimientos y detalle', en: 'Transactions and detail' },
      text: {
        es: 'Una misma estructura para operaciones muy distintas.',
        en: 'One structure for very different operations.',
      },
      screens: [
        s('01-movimientos', 'Lista de movimientos', 'Transaction list'),
        s('02-spei', 'SPEI enviado', 'SPEI transfer sent'),
        s('03-inversion', 'Inversión realizada', 'Investment made'),
        s('04-cobro-codi', 'Cobro CoDi', 'CoDi request'),
        s('05-pago-codi', 'Pago CoDi', 'CoDi payment'),
        s('06-tarjeta', 'Pago con tarjeta', 'Card payment'),
        s('07-recarga', 'Recarga', 'Top-up'),
        s('08-servicio', 'Pago de servicio', 'Bill payment'),
        s('09-donativo', 'Donativo', 'Donation'),
        s('10-retiro-efectivo', 'Retiro de efectivo', 'Cash withdrawal'),
        s('11-comprobante', 'Comprobante descargado', 'Receipt downloaded'),
      ],
    },
    {
      title: { es: 'Estados de una transferencia', en: 'Transfer states' },
      text: {
        es: 'Tres resultados posibles, cada uno con color, título y copy propios.',
        en: 'Three possible outcomes, each with its own color, title and copy.',
      },
      screens: [
        s('12-transferencia-enviada', 'Transferencia enviada', 'Transfer sent'),
        s('13-transferencia-revision', 'Transferencia en revisión', 'Transfer under review'),
        s('14-transferencia-rechazada', 'Transferencia rechazada', 'Transfer rejected'),
      ],
    },
  ],
  edge: {
    title: { es: 'Errores y estados alternos', en: 'Errors and edge cases' },
    text: {
      es: 'Vacíos, fallas de carga y salidas a otros canales, cada uno con un siguiente paso.',
      en: 'Empty states, loading failures and handoffs to other channels, each with a next step.',
    },
    screens: [
      s('30-vacio-15', 'Sin movimientos en 15 días', 'No transactions in 15 days'),
      s('31-vacio-90', 'Sin movimientos en 90 días', 'No transactions in 90 days'),
      s('32-error-detalle', 'No se pudo cargar el detalle', 'Detail could not be loaded'),
      s('33-timeout', 'La solicitud tardó demasiado', 'Request took too long'),
      s('34-no-carga', 'No se pudo cargar la información', 'Information could not be loaded'),
      s('35-ayuda', 'Ayuda: atención telefónica', 'Help: phone support'),
      s('36-saldras', 'Aviso antes de salir de la app', 'Notice before leaving the app'),
      s('37-galeria', 'Sin permiso para guardar el comprobante', 'No permission to save the receipt'),
    ],
  },
  platforms: {
    text: {
      es: 'Cada pantalla existe en iOS y Android, adaptada a los patrones de cada plataforma.',
      en: 'Every screen exists on iOS and Android, adapted to each platform’s patterns.',
    },
    pairs: [
      [s('01-movimientos', 'iOS: movimientos', 'iOS: transactions'), s('40-android-movimientos', 'Android: movimientos', 'Android: transactions')],
      [s('02-spei', 'iOS: detalle SPEI', 'iOS: SPEI detail'), s('41-android-spei', 'Android: detalle SPEI', 'Android: SPEI detail')],
    ],
  },
  outcome: [
    G.noMetrics,
    {
      es: 'El historial y los detalles de cada tipo de operación quedaron listos para desarrollo en ambas plataformas, sobre una estructura común.',
      en: 'The history and the details for every operation type were handed off ready for development on both platforms, on a shared structure.',
    },
  ],
  learnings: [G.learning],
};
