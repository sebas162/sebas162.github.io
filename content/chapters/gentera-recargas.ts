import { helpers, genteraShared as G, type ChapterContent } from './types';

const { img, s } = helpers('gentera', 'recargas');

export const genteraRecargas: ChapterContent = {
  project: 'gentera',
  slug: 'recargas',
  title: { es: 'Recargas', en: 'Mobile top-ups' },
  tldr: {
    es: 'Diseñé de punta a punta el flujo de recargas de tiempo aire y paquetes: cuenta de origen, contactos frecuentes, compañía, monto y confirmación, en iOS y Android, con beneficios por lealtad integrados al pago.',
    en: 'I designed the airtime and bundle top-up flow end to end: source account, saved contacts, carrier, amount and confirmation, on iOS and Android, with loyalty discounts built into checkout.',
  },
  hero: [img('03-contactos'), img('06-confirmar-beneficio'), img('07-exito')],
  context: [
    {
      es: 'Recargar el celular es una operación cotidiana para los clientes. El flujo trabaja con el catálogo de compañías y paquetes de Yastás: Telcel, Bait, Movistar, Unefon e Iusacell.',
      en: 'Topping up a phone is an everyday task for customers. The flow runs on Yastás’ catalog of carriers and bundles: Telcel, Bait, Movistar, Unefon and Iusacell.',
    },
    {
      es: 'Cada compañía tiene sus propios montos fijos y planes, y el cliente suele recargar a los mismos números una y otra vez.',
      en: 'Each carrier has its own fixed amounts and plans, and customers tend to top up the same numbers again and again.',
    },
  ],
  problem: {
    es: 'Convertir una operación repetitiva en algo de segundos, sin perder el control: cada compañía tiene montos distintos, los términos de cada paquete deben aceptarse y el número debe ser correcto antes de cobrar.',
    en: 'Turning a repetitive task into a matter of seconds without losing control: each carrier has different amounts, every bundle’s terms must be accepted and the number must be right before charging.',
  },
  role: [G.owner, G.team],
  process: [
    {
      es: 'Partí del catálogo de servicios de Yastás para entender montos, planes y reglas por compañía, y mapeé todas las ramas: número propio, frecuentes, contactos registrados, número nuevo y la administración de contactos.',
      en: 'I started from Yastás’ service catalog to understand amounts, plans and rules per carrier, and mapped every branch: own number, frequent numbers, saved contacts, a new number and contact management.',
    },
    G.cycles,
  ],
  decisions: [
    {
      title: { es: 'Los contactos frecuentes primero', en: 'Frequent contacts first' },
      text: {
        es: 'El cliente guarda números con alias y compañía, y los encuentra con búsqueda. Así, recargar de nuevo al mismo número es mucho más rápido.',
        en: 'Customers save numbers with an alias and carrier and find them with search. Topping up the same number again becomes much faster.',
      },
    },
    {
      title: { es: 'Montos que se tocan, no se escriben', en: 'Amounts you tap, not type' },
      text: {
        es: 'Los montos de cada compañía aparecen como opciones fijas, con el aviso de términos del paquete justo antes de elegir, para evitar errores de captura.',
        en: 'Each carrier’s amounts appear as fixed options, with the bundle terms notice right before choosing, to avoid typing errors.',
      },
    },
    {
      title: { es: 'El beneficio se ve en el momento del pago', en: 'The reward shows at the moment of payment' },
      text: {
        es: 'Cuando el cliente tiene un descuento por lealtad, la confirmación muestra el precio original, el descuento y el monto final antes de pagar, y el comprobante lo repite.',
        en: 'When a loyalty discount applies, the confirmation shows the original price, the discount and the final amount before paying, and the receipt repeats it.',
      },
    },
    {
      title: { es: 'Confirmación fuera de la app', en: 'Confirmation outside the app' },
      text: {
        es: 'Al terminar, una notificación push confirma que la recarga fue exitosa y el saldo ya está disponible, aunque el cliente ya haya salido de la app.',
        en: 'Once done, a push notification confirms the top-up succeeded and the balance is ready, even if the customer has already left the app.',
      },
    },
  ],
  flow: [
    {
      title: { es: 'Recargar', en: 'Top up' },
      text: {
        es: 'De la cuenta de origen a la recarga confirmada y su comprobante.',
        en: 'From the source account to a confirmed top-up and its receipt.',
      },
      screens: [
        s('01-cuenta', 'Seleccionar cuenta de origen', 'Choose source account'),
        s('03-contactos', 'Contactos registrados', 'Saved contacts'),
        s('02-origen', 'Monto según la compañía', 'Amount by carrier'),
        s('06-confirmar-beneficio', 'Confirmar con descuento por lealtad', 'Confirm with loyalty discount'),
        s('07-exito', 'Recarga realizada', 'Top-up completed'),
        s('08-comprobante', 'Comprobante descargado', 'Receipt downloaded'),
        s('09-notificacion', 'Notificación push de recarga exitosa', 'Push notification: top-up completed'),
      ],
    },
    {
      title: { es: 'Administrar contactos', en: 'Manage contacts' },
      text: {
        es: 'Agregar, guardar, editar, buscar y eliminar números, cada acción con su confirmación.',
        en: 'Add, save, edit, search and delete numbers, each action with its own confirmation.',
      },
      screens: [
        s('04-agregar', 'Agregar contacto', 'Add contact'),
        s('05-guardado', 'Contacto guardado', 'Contact saved'),
        s('10-editar', 'Editar contacto', 'Edit contact'),
        s('11-editado', 'Contacto actualizado', 'Contact updated'),
        s('14-sin-resultados', 'Búsqueda sin resultados', 'No search results'),
        s('12-eliminar', 'Confirmar eliminación', 'Confirm deletion'),
        s('13-eliminado', 'Contacto eliminado', 'Contact deleted'),
      ],
    },
  ],
  edge: {
    title: { es: 'Errores y estados alternos', en: 'Errors and edge cases' },
    text: {
      es: 'Permisos, estados vacíos y fallas del sistema, cada uno con una salida concreta.',
      en: 'Permissions, empty states and system failures, each with a concrete way forward.',
    },
    screens: [
      s('30-sin-contactos', 'Sin contactos registrados', 'No saved contacts'),
      s('31-permiso-contactos', 'Permiso para acceder a la agenda', 'Permission to access contacts'),
      s('32-error-crear', 'Error al guardar contacto', 'Error saving contact'),
      s('33-timeout', 'La solicitud tardó demasiado', 'Request took too long'),
      s('34-error-recarga', 'No se pudo completar la recarga', 'Top-up could not be completed'),
      s('35-descartar', 'Descartar cambios', 'Discard changes'),
      s('36-galeria', 'Sin permiso para guardar el comprobante', 'No permission to save the receipt'),
    ],
  },
  platforms: {
    text: {
      es: 'Cada pantalla existe en iOS y Android, adaptada a los patrones de cada plataforma.',
      en: 'Every screen exists on iOS and Android, adapted to each platform’s patterns.',
    },
    pairs: [
      [s('01-cuenta', 'iOS: cuenta de origen', 'iOS: source account'), s('40-android-cuenta', 'Android: cuenta de origen', 'Android: source account')],
      [s('07-exito', 'iOS: recarga realizada', 'iOS: top-up completed'), s('41-android-exito', 'Android: recarga realizada', 'Android: top-up completed')],
    ],
  },
  outcome: [
    G.noMetrics,
    {
      es: 'El flujo de recargas y la administración de contactos quedaron listos para desarrollo en ambas plataformas, dentro del roadmap del producto.',
      en: 'The top-up flow and contact management were handed off ready for development on both platforms, as part of the product roadmap.',
    },
  ],
  learnings: [G.learning],
};
