import { helpers, genteraShared as G, type ChapterContent } from './types';

const { img, s } = helpers('gentera', 'arquitectura');

export const genteraArquitectura: ChapterContent = {
  project: 'gentera',
  slug: 'arquitectura',
  title: { es: 'Arquitectura de navegación', en: 'Navigation architecture' },
  tldr: {
    es: 'Definí la arquitectura de navegación de la nueva banca móvil: el menú lateral completo del ecosistema y todo lo que vive en él, de seguridad y biométricos a límites, información fiscal y ubicación de sucursales, usado como referencia para los nuevos módulos.',
    en: 'I defined the navigation architecture of the new mobile banking app: the complete side menu for the whole ecosystem and everything inside it, from security and biometrics to limits, tax information and branch locator, used as the reference for new modules.',
  },
  hero: [img('m01-menu'), img('m09-limites'), img('m16-ubicanos')],
  context: [
    {
      es: 'La app concentra cuentas, créditos, inversiones, apartados, pagos, donaciones y beneficios. Todo lo que no es una operación diaria, como configuración, seguridad, ayuda e información legal, necesitaba un lugar claro.',
      en: 'The app brings together accounts, loans, investments, savings goals, payments, donations and benefits. Everything that isn’t a daily operation, such as settings, security, help and legal information, needed a clear home.',
    },
    {
      es: 'No fue una etapa al final: la arquitectura se fue construyendo flujo a flujo, y cada módulo nuevo encontró su lugar en ella.',
      en: 'It wasn’t a final phase: the architecture was built flow by flow, and every new module found its place in it.',
    },
  ],
  problem: {
    es: 'Ordenar decenas de funciones en una estructura que el cliente entienda a la primera y que los equipos de banca puedan seguir al sumar módulos nuevos.',
    en: 'Organizing dozens of features into a structure customers understand at first sight and that the banking squads can follow when adding new modules.',
  },
  role: [G.owner, G.team],
  process: [
    {
      es: 'Exploré la estructura y el lenguaje de diseño por niveles de información de la banca: navegación inferior para lo diario (Inicio, Inversiones, Donaciones, Beneficios) y menú lateral para lo demás.',
      en: 'I explored the banking app’s structure and design language by information level: bottom navigation for daily tasks (Home, Investments, Donations, Benefits) and the side menu for everything else.',
    },
    {
      es: 'Después diseñé de punta a punta cada sección del menú con sus flujos, errores y validaciones, en iOS y Android.',
      en: 'Then I designed every menu section end to end with its flows, errors and validations, on iOS and Android.',
    },
  ],
  decisions: [
    {
      title: { es: 'Dos niveles, dos propósitos', en: 'Two levels, two purposes' },
      text: {
        es: 'La navegación inferior lleva a lo que el cliente usa todos los días; el menú lateral agrupa configuración, ubicación, notificaciones, información legal, preguntas frecuentes, contacto y cierre de sesión.',
        en: 'The bottom navigation leads to what customers use every day; the side menu groups settings, locations, notifications, legal information, FAQ, contact and logout.',
      },
    },
    {
      title: { es: 'Configuración agrupada por intención', en: 'Settings grouped by intent' },
      text: {
        es: 'Configuración se divide en seguridad, límites de operación, información fiscal y asociar celular, y seguridad a su vez en contraseña, biométricos y desactivar la banca móvil.',
        en: 'Settings splits into security, operation limits, tax information and phone linking, and security in turn into password, biometrics and deactivating mobile banking.',
      },
    },
    {
      title: { es: 'Seguridad sin fricción innecesaria', en: 'Security without needless friction' },
      text: {
        es: 'Cambiar un límite pide validar un código por SMS con temporizador; los biométricos se activan con Face ID o huella y aceptación del aviso de privacidad, con límites de intentos que se explican.',
        en: 'Changing a limit requires validating an SMS code with a timer; biometrics activate with Face ID or fingerprint and privacy notice acceptance, with attempt limits that are explained.',
      },
    },
    {
      title: { es: 'Una estructura que escala', en: 'A structure that scales' },
      text: {
        es: 'El menú quedó como referencia para los módulos nuevos del producto, así cada equipo de banca sabe dónde vive cada función.',
        en: 'The menu became the reference for new product modules, so every banking squad knows where each feature lives.',
      },
    },
  ],
  flow: [
    {
      title: { es: 'Exploración de la estructura', en: 'Structure exploration' },
      text: {
        es: 'La navegación inferior y los niveles de información de la banca.',
        en: 'The bottom navigation and the banking app’s information levels.',
      },
      screens: [
        s('e01-inicio', 'Inicio', 'Home'),
        s('e02-inversiones', 'Inversiones', 'Investments'),
        s('e05-cuenta', 'Detalle de cuenta', 'Account detail'),
        s('e06-creditos', 'Créditos', 'Loans'),
        s('e07-movimientos', 'Movimientos', 'Transactions'),
        s('e08-tarjeta', 'Tarjeta de débito', 'Debit card'),
        s('e09-reportar', 'Reportar tarjeta', 'Report card'),
      ],
    },
    {
      title: { es: 'Menú lateral y configuración', en: 'Side menu and settings' },
      text: {
        es: 'Del menú principal a cada sección de configuración.',
        en: 'From the main menu to each settings section.',
      },
      screens: [
        s('m01-menu', 'Menú lateral', 'Side menu'),
        s('m02-configuracion', 'Configuración', 'Settings'),
        s('m03-seguridad', 'Seguridad', 'Security'),
        s('m05-contrasena', 'Cambio de contraseña', 'Change password'),
        s('m06-biometricos', 'Biométricos', 'Biometrics'),
        s('m07-face-id', 'Activar Face ID', 'Enable Face ID'),
        s('m08-face-ok', 'Face ID activado', 'Face ID enabled'),
      ],
    },
    {
      title: { es: 'Límites, datos fiscales y celular', en: 'Limits, tax data and phone' },
      text: {
        es: 'Ajustes sensibles con validación y comprobante.',
        en: 'Sensitive settings with validation and a receipt.',
      },
      screens: [
        s('m09-limites', 'Límites de operación', 'Operation limits'),
        s('m10-editar-limite', 'Editar límite', 'Edit limit'),
        s('m11-codigo', 'Validar código por SMS', 'Validate SMS code'),
        s('m12-limite-ok', 'Límite actualizado', 'Limit updated'),
        s('m13-fiscal', 'Información fiscal', 'Tax information'),
        s('m14-fiscal-ok', 'Datos fiscales actualizados', 'Tax data updated'),
        s('m15-celular', 'Asociar celular a la cuenta', 'Link phone to account'),
      ],
    },
    {
      title: { es: 'Ubicación, ayuda e información legal', en: 'Locations, help and legal' },
      text: {
        es: 'Sucursales, oficinas y puntos Yastás, preguntas frecuentes y contacto.',
        en: 'Branches, offices and Yastás points, FAQ and contact.',
      },
      screens: [
        s('m16-ubicanos', 'Ubícanos: sucursales, oficinas y puntos Yastás', 'Find us: branches, offices and Yastás points'),
        s('m17-faq', 'Preguntas frecuentes', 'FAQ'),
        s('m18-contacto', 'Contacto', 'Contact'),
        s('m04-legal', 'Información legal', 'Legal information'),
      ],
    },
  ],
  edge: {
    title: { es: 'Errores y estados alternos', en: 'Errors and edge cases' },
    text: {
      es: 'Validaciones de seguridad, conexión y búsquedas, cada una con una salida clara.',
      en: 'Security validations, connectivity and searches, each with a clear way forward.',
    },
    screens: [
      s('m33-intentos-face', 'Límite de intentos con Face ID', 'Face ID attempt limit'),
      s('m34-codigo-vencido', 'Código vencido', 'Code expired'),
      s('m35-intentos', 'Intentos agotados', 'Attempts exhausted'),
      s('m30-sin-resultados', 'Búsqueda sin resultados', 'No search results'),
      s('m31-mapa-error', 'No se pudo cargar el mapa', 'Map could not be loaded'),
      s('m32-sin-conexion', 'Sin conexión a internet', 'No internet connection'),
      s('m36-error-sesion', 'No se pudo cerrar sesión', 'Logout failed'),
    ],
  },
  platforms: {
    text: {
      es: 'El menú y todas sus secciones existen en iOS y Android, adaptados a los patrones de cada plataforma.',
      en: 'The menu and all its sections exist on iOS and Android, adapted to each platform’s patterns.',
    },
    pairs: [
      [s('m01-menu', 'iOS: menú lateral', 'iOS: side menu'), s('m40-android-menu', 'Android: menú lateral', 'Android: side menu')],
      [s('m02-configuracion', 'iOS: configuración', 'iOS: settings'), s('m41-android-config', 'Android: configuración', 'Android: settings')],
    ],
  },
  outcome: [
    G.noMetrics,
    {
      es: 'El menú lateral quedó como referencia de navegación para los nuevos módulos del producto, con todas sus secciones listas para desarrollo.',
      en: 'The side menu became the navigation reference for new product modules, with all its sections ready for development.',
    },
  ],
  learnings: [G.learning],
};
