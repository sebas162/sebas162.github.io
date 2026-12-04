import { helpers, genteraShared as G, type ChapterContent } from './types';

const { img, s } = helpers('gentera', 'pago-de-servicios');

export const genteraPagoServicios: ChapterContent = {
  project: 'gentera',
  slug: 'pago-de-servicios',
  title: { es: 'Pago de servicios', en: 'Bill payments' },
  tldr: {
    es: 'Diseñé de punta a punta el pago de servicios integrando el catálogo de Yastás a la app: categorías, búsqueda, captura por código de barras o manual y confirmación, en iOS y Android, con cada regla de captura resuelta en la interfaz.',
    en: 'I designed bill payments end to end by bringing Yastás’ catalog into the app: categories, search, barcode or manual entry and confirmation, on iOS and Android, with every entry rule resolved in the interface.',
  },
  hero: [img('02-categorias'), img('09-enfoca'), img('12-exito')],
  context: [
    {
      es: 'Desde la app el cliente paga luz, agua, gas, televisión, internet, telefonía, venta por catálogo y trámites de gobierno. El catálogo viene de Yastás y cada servicio tiene sus propias reglas.',
      en: 'From the app, customers pay electricity, water, gas, TV, internet, phone, catalog sales and government fees. The catalog comes from Yastás and every biller has its own rules.',
    },
    {
      es: 'Algunos servicios aceptan código de barras, otros solo captura manual y otros ambos; cada referencia tiene una longitud y un tipo de dato distinto.',
      en: 'Some billers accept barcodes, others only manual entry and others both; each reference has a different length and data type.',
    },
  ],
  problem: {
    es: 'Que pagar cualquier servicio se sintiera igual de simple, aunque detrás hubiera decenas de reglas distintas de captura, montos y tiempos de aplicación del pago.',
    en: 'Making any bill feel equally simple to pay, even with dozens of different entry rules, amounts and payment posting times behind it.',
  },
  role: [G.owner, G.team],
  process: [
    {
      es: 'Mapeé el catálogo de servicios de Yastás en un documento para diseño y desarrollo: jerarquía de categorías, método de captura por servicio (código de barras, manual o ambos), tipo de dato, longitud exacta o variable, y si el monto es fijo o lo captura el usuario.',
      en: 'I mapped Yastás’ service catalog into a document for design and engineering: category hierarchy, entry method per biller (barcode, manual or both), data type, exact or variable length, and whether the amount is fixed or entered by the user.',
    },
    {
      es: 'Con ese mapa definí la arquitectura de categorías y las variantes de captura, e identifiqué los servicios con información pendiente para pedirla antes de diseñar.',
      en: 'With that map I defined the category architecture and the entry variants, and flagged the billers with missing information so it could be requested before designing.',
    },
    G.cycles,
  ],
  decisions: [
    {
      title: { es: 'Navegar como piensa el cliente', en: 'Navigate the way customers think' },
      text: {
        es: 'Organicé el catálogo en categorías reconocibles (agua, luz y gas, movilidad, suscripciones, televisión, teléfono e internet, gobierno) y sumé búsqueda por nombre para quien ya sabe qué quiere pagar.',
        en: 'I organized the catalog into recognizable categories (water, electricity and gas, mobility, subscriptions, TV, phone and internet, government) and added search by name for those who already know what to pay.',
      },
    },
    {
      title: { es: 'La interfaz se adapta a cada servicio', en: 'The interface adapts to each biller' },
      text: {
        es: 'Según el servicio, la pantalla ofrece escanear el código de barras, capturar a mano o ambos, y un contador muestra cuántos dígitos faltan. El cliente sabe exactamente qué escribir.',
        en: 'Depending on the biller, the screen offers barcode scanning, manual entry or both, and a counter shows how many digits are left. Customers know exactly what to type.',
      },
    },
    {
      title: { es: 'Ayuda justo donde surge la duda', en: 'Help right where the doubt appears' },
      text: {
        es: 'Junto al campo de referencia, una ayuda explica qué es y dónde encontrarla en el recibo, para que el cliente no abandone el pago buscando el dato.',
        en: 'Next to the reference field, a help tip explains what it is and where to find it on the bill, so customers don’t abandon the payment looking for it.',
      },
    },
    {
      title: { es: 'Expectativas claras sobre el pago', en: 'Clear expectations about the payment' },
      text: {
        es: 'Cuando un servicio aplica el pago hasta el siguiente día hábil, la confirmación lo advierte y el resultado se muestra como operación pendiente, con notificación push al completarse.',
        en: 'When a biller posts the payment on the next business day, the confirmation warns about it and the result shows as pending, with a push notification once it completes.',
      },
    },
  ],
  flow: [
    {
      title: { es: 'Elegir el servicio', en: 'Choose the biller' },
      text: {
        es: 'Por categoría o por búsqueda, siempre desde la Cuenta Compartamos.',
        en: 'By category or by search, always from the Compartamos account.',
      },
      screens: [
        s('01-intro', 'Cuenta de origen', 'Source account'),
        s('02-categorias', 'Categorías de servicios', 'Biller categories'),
        s('03-catalogo', 'Catálogo de servicios', 'Biller catalog'),
        s('04-buscar', 'Búsqueda por nombre', 'Search by name'),
      ],
    },
    {
      title: { es: 'Capturar la referencia', en: 'Enter the reference' },
      text: {
        es: 'Escaneo con la cámara o captura manual, con longitud y ayuda según el servicio.',
        en: 'Camera scanning or manual entry, with length and help based on the biller.',
      },
      screens: [
        s('05-cfe', 'CFE: escanear o capturar', 'CFE: scan or type'),
        s('05b-cfe-completo', 'Referencia completa', 'Reference completed'),
        s('06-referencia-manual', 'Captura manual con contador', 'Manual entry with counter'),
        s('07-que-es-referencia', 'Qué es la referencia', 'What the reference is'),
        s('08-lectura', 'Lectura de código', 'Code scanning'),
        s('09-enfoca', 'Enfoca con tu cámara', 'Point your camera'),
        s('10-buscando', 'Buscando código de barras', 'Looking for the barcode'),
      ],
    },
    {
      title: { es: 'Confirmar y pagar', en: 'Confirm and pay' },
      text: {
        es: 'Pago inmediato o pendiente, con comprobante y notificación.',
        en: 'Immediate or pending payment, with receipt and notification.',
      },
      screens: [
        s('11-confirmar', 'Confirmar operación', 'Confirm operation'),
        s('12-exito', 'Pago realizado', 'Payment completed'),
        s('13-confirmar-aviso', 'Aviso: se aplica el siguiente día hábil', 'Notice: posts next business day'),
        s('14-pendiente', 'Operación pendiente', 'Pending operation'),
        s('15-notificacion', 'Notificación push del pago', 'Payment push notification'),
      ],
    },
  ],
  edge: {
    title: { es: 'Errores y estados alternos', en: 'Errors and edge cases' },
    text: {
      es: 'Permisos de cámara, capturas incorrectas, conexión y fallas del sistema, todos con salida clara.',
      en: 'Camera permissions, wrong entries, connectivity and system failures, all with a clear way forward.',
    },
    screens: [
      s('30-permiso-camara', 'Permiso de cámara', 'Camera permission'),
      s('31-sin-camara', 'Sin acceso a la cámara', 'No camera access'),
      s('32-sin-resultados', 'Búsqueda sin resultados', 'No search results'),
      s('33-codigo-incorrecto', 'Código de barras incorrecto', 'Wrong barcode'),
      s('34-error-pago', 'No se pudo completar el pago', 'Payment could not be completed'),
      s('35-sin-conexion', 'Sin conexión a internet', 'No internet connection'),
      s('36-timeout', 'La solicitud tardó demasiado', 'Request took too long'),
      s('37-salir', 'Confirmar salida sin guardar', 'Confirm leaving without saving'),
    ],
  },
  platforms: {
    text: {
      es: 'Cada pantalla existe en iOS y Android, incluido el teclado y el escáner de cada plataforma.',
      en: 'Every screen exists on iOS and Android, including each platform’s keyboard and scanner.',
    },
    pairs: [
      [s('03-catalogo', 'iOS: catálogo', 'iOS: catalog'), s('40-android-catalogo', 'Android: catálogo', 'Android: catalog')],
      [s('08-lectura', 'iOS: lectura de código', 'iOS: code scanning'), s('41-android-lectura', 'Android: lectura de código', 'Android: code scanning')],
    ],
  },
  outcome: [
    G.noMetrics,
    {
      es: 'Dejé el mapeo del catálogo documentado como referencia para diseño y desarrollo, y el flujo quedó listo para desarrollo en ambas plataformas.',
      en: 'I left the catalog map documented as a reference for design and engineering, and the flow was handed off ready for development on both platforms.',
    },
  ],
  learnings: [G.learning],
};
