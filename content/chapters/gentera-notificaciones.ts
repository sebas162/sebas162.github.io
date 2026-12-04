import { helpers, genteraShared as G, type ChapterContent } from './types';

const { img, s } = helpers('gentera', 'notificaciones');

export const genteraNotificaciones: ChapterContent = {
  project: 'gentera',
  slug: 'notificaciones',
  title: { es: 'Notificaciones push', en: 'Push notifications' },
  tldr: {
    es: 'Diseñé el sistema de notificaciones de la app: los avisos push que confirman cada operación fuera de la app, el centro de notificaciones y las preferencias por canal, en iOS y Android.',
    en: 'I designed the app’s notification system: the push alerts that confirm each operation outside the app, the notification center and per-channel preferences, on iOS and Android.',
  },
  hero: [img('09-push-recarga'), img('01-centro'), img('06-preferencias')],
  context: [
    {
      es: 'Cada operación importante, como una recarga, un pago de servicio, un cambio de límite o la asociación de un celular, debe confirmarse aunque el cliente ya haya salido de la app.',
      en: 'Every important operation, such as a top-up, a bill payment, a limit change or linking a phone number, must be confirmed even if the customer has already left the app.',
    },
  ],
  problem: {
    es: 'Dar certeza en cada operación sin saturar al cliente, y respetar sus preferencias de canal sin apagar los avisos que la regulación y la seguridad exigen.',
    en: 'Giving certainty on every operation without overwhelming customers, and respecting their channel preferences without turning off the alerts that regulation and security require.',
  },
  role: [G.owner, G.team],
  process: [
    {
      es: 'Definí el catálogo de avisos por operación (inversiones, pagos de servicio, retiro sin tarjeta, recargas y apartados, entre otros), su texto para la pantalla de bloqueo y su detalle dentro de la app.',
      en: 'I defined the catalog of alerts per operation (investments, bill payments, cardless withdrawals, top-ups and savings goals, among others), their lock screen copy and their in-app detail.',
    },
    G.cycles,
  ],
  decisions: [
    {
      title: { es: 'La confirmación llega aunque salgas', en: 'Confirmation arrives even if you leave' },
      text: {
        es: 'Cada push dice qué pasó, por cuánto y en qué cuenta, en una sola línea legible desde la pantalla de bloqueo.',
        en: 'Every push says what happened, how much and on which account, in a single line readable from the lock screen.',
      },
    },
    {
      title: { es: 'Un centro para no perder nada', en: 'One center so nothing is lost' },
      text: {
        es: 'El centro de notificaciones agrupa los avisos por fecha, distingue leídas y no leídas, y permite seleccionar y borrar en bloque.',
        en: 'The notification center groups alerts by date, separates read and unread, and allows bulk selection and deletion.',
      },
    },
    {
      title: { es: 'Preferencias honestas', en: 'Honest preferences' },
      text: {
        es: 'El cliente elige recibir avisos en la app, por SMS o por correo, y la pantalla aclara que los avisos obligatorios de seguridad y operaciones seguirán llegando.',
        en: 'Customers choose to receive alerts in the app, by SMS or by email, and the screen makes clear that mandatory security and operation alerts will keep arriving.',
      },
    },
  ],
  flow: [
    {
      title: { es: 'Avisos push', en: 'Push alerts' },
      text: {
        es: 'La confirmación de cada operación, directo en la pantalla de bloqueo.',
        en: 'Confirmation of each operation, straight on the lock screen.',
      },
      screens: [
        s('09-push-recarga', 'Recarga exitosa', 'Top-up completed'),
        s('10-push-pago', 'Pago de servicio realizado', 'Bill payment completed'),
        s('07-push-celular', 'Número celular asociado', 'Phone number linked'),
        s('08-push-acceso', 'Acceso desactivado', 'Access deactivated'),
      ],
    },
    {
      title: { es: 'Centro de notificaciones', en: 'Notification center' },
      text: {
        es: 'Consultar, filtrar, seleccionar y borrar, más las preferencias por canal.',
        en: 'View, filter, select and delete, plus per-channel preferences.',
      },
      screens: [
        s('01-centro', 'Centro de notificaciones', 'Notification center'),
        s('02-filtros', 'Todas, leídas y no leídas', 'All, read and unread'),
        s('05-detalle', 'Detalle de notificación', 'Notification detail'),
        s('03-seleccionar', 'Seleccionar para borrar', 'Select to delete'),
        s('04-eliminadas', 'Notificaciones eliminadas', 'Notifications deleted'),
        s('06-preferencias', 'Preferencias por canal', 'Channel preferences'),
      ],
    },
  ],
  edge: {
    title: { es: 'Errores y estados alternos', en: 'Errors and edge cases' },
    text: {
      es: 'Estado vacío y error al borrar, cada uno con su mensaje.',
      en: 'Empty state and deletion error, each with its own message.',
    },
    screens: [
      s('30-vacio', 'Sin notificaciones', 'No notifications'),
      s('31-error-eliminar', 'Error al eliminar', 'Error deleting'),
    ],
  },
  outcome: [
    G.noMetrics,
    {
      es: 'El catálogo de avisos, el centro de notificaciones y las preferencias quedaron listos para desarrollo.',
      en: 'The alert catalog, notification center and preferences were handed off ready for development.',
    },
  ],
  learnings: [G.learning],
};
