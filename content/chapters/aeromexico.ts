import { helpers, type ChapterContent, type Screen } from './types';
import type { T } from '../i18n';

/** Hechos confirmados por Sebastian y por su CV. Sin métricas por flujo inventadas. */
const am = {
  product: {
    es: 'Trade Site es el portal B2B de Aeroméxico para agencias de viaje: ahí consultan información comercial, políticas y noticias, y usan las herramientas para gestionar las reservas de sus clientes.',
    en: 'Trade Site is Aeroméxico’s B2B portal for travel agencies: they use it to check commercial information, policies and news, and to run the tools that manage their clients’ bookings.',
  },
  owner: {
    es: 'Diseñé esta herramienta desde cero y de punta a punta, del análisis del proceso a la entrega a desarrollo. Todas las herramientas del portal se crearon desde cero; el rebrand solo aplicó al sitio.',
    en: 'I designed this tool from scratch, end to end, from process analysis to developer hand-off. Every tool in the portal was built from scratch; the rebrand only applied to the site.',
  },
  team: {
    es: 'Coordiné revisiones de diseño con producto y desarrollo para asegurar consistencia visual y el cumplimiento de los estándares de la marca.',
    en: 'I ran design reviews with product and engineering to keep visual consistency and meet the brand’s standards.',
  },
  breakpoints: {
    es: 'Es una plataforma web: cada pantalla se diseñó primero para escritorio (1280 px) y después responsive en tablet (768 px) y móvil (320 px).',
    en: 'It’s a web platform: every screen was designed first for desktop (1280 px) and then responsive for tablet (768 px) and mobile (320 px).',
  },
  testing: {
    es: 'Validé los flujos en pruebas de usabilidad con usuarios reales e iteré con base en métricas de uso y retroalimentación.',
    en: 'I validated the flows in usability tests with real users and iterated based on usage metrics and feedback.',
  },
  impact: {
    es: 'El conjunto de herramientas para agencias redujo 30% el tiempo de consulta y aumentó 37% la adopción mensual de las herramientas internas, con más de 2,400 usuarios activos.',
    en: 'The agency tool set cut lookup time by 30% and raised monthly adoption of the internal tools by 37%, with more than 2,400 active users.',
  },
  learning: {
    es: 'Repetir el mismo patrón de consulta (PNR, boleto y apellido) en todas las herramientas hace que una agencia que aprende una ya sepa usar las demás.',
    en: 'Repeating the same lookup pattern (PNR, ticket and last name) across every tool means an agency that learns one already knows how to use the rest.',
  },
} satisfies Record<string, T>;

const PT: T = { es: 'Responsive: tablet y móvil', en: 'Responsive: tablet and mobile' };
const rt: T = {
  es: 'Es una plataforma web pensada para escritorio, pero cada pantalla también se diseñó responsive en tablet (768 px) y móvil (320 px).',
  en: 'It’s a web platform designed for desktop, but every screen was also designed responsive for tablet (768 px) and mobile (320 px).',
};

/** s(): pantalla de escritorio (principal). m(): móvil. t(): tablet. */
const mk = (slug: string) => {
  const { img, s: base } = helpers('aeromexico', slug);
  const s = (name: string, es: string, en: string): Screen => ({ ...base(`${name}-d`, es, en), wide: true });
  const m = (name: string, es: string, en: string): Screen => base(name, es, en);
  const t = (name: string, es: string, en: string): Screen => base(`${name}-t`, es, en);
  const w = (name: string, es: string, en: string): Screen => ({ ...base(name, es, en), wide: true });
  const hero = (...names: string[]) => names.map((n) => img(`${n}-d`));
  return { img, s, m, t, w, hero };
};

/* 1. Sitio para agencias (rebrand) */
const sitio = (() => {
  const { s, m, t, hero } = mk('sitio-agencias');
  const c: ChapterContent = {
    project: 'aeromexico',
    slug: 'sitio-agencias',
    title: { es: 'Rebrand del sitio para agencias', en: 'Rebranding the agency site' },
    tldr: {
      es: 'Lideré de punta a punta el rebrand completo del sitio de Trade Site: home, navegación, buscador, noticias, políticas, NDC y correos, en escritorio, tablet y móvil.',
      en: 'I led the full rebrand of the Trade Site website end to end: home, navigation, search, news, policies, NDC and emails, on desktop, tablet and mobile.',
    },
    hero: hero('01-home', '02-menu', '05-ndc'),
    heroWide: true,
    context: [
      am.product,
      {
        es: 'Aeroméxico renovó su identidad de marca y el sitio para agencias tenía que reflejarla sin perder el contenido que las agencias consultan todos los días.',
        en: 'Aeroméxico refreshed its brand identity, and the agency site had to reflect it without losing the content agencies check every day.',
      },
    ],
    problem: {
      es: '¿Cómo llevar la nueva marca a un sitio lleno de contenido operativo, sin que las agencias pierdan lo que ya sabían encontrar?',
      en: 'How do you bring the new brand to a site full of operational content without agencies losing what they already knew how to find?',
    },
    role: [
      {
        es: 'Lideré todo el rebrand: definí la nueva estructura del home, la navegación y cada sección interna, y su versión en tres tamaños.',
        en: 'I led the entire rebrand: I defined the new home structure, the navigation and every internal section, in three sizes.',
      },
      am.team,
    ],
    process: [
      {
        es: 'Partí de una auditoría del sitio anterior y de un card sorting para ordenar la navegación en cinco secciones: Noticias, Productos, Políticas, Herramientas y NDC.',
        en: 'I started with an audit of the previous site and a card sort to organize the navigation into five sections: News, Products, Policies, Tools and NDC.',
      },
      am.testing,
    ],
    decisions: [
      {
        title: { es: 'Cinco secciones, siempre visibles', en: 'Five sections, always visible' },
        text: {
          es: 'La navegación se redujo a cinco entradas claras. En móvil viven en un menú de pantalla completa que también incluye el cambio de idioma.',
          en: 'Navigation was reduced to five clear entries. On mobile they live in a full-screen menu that also holds the language switch.',
        },
      },
      {
        title: { es: 'Avisos importantes arriba de todo', en: 'Important notices on top' },
        text: {
          es: 'Las agencias necesitan enterarse de requisitos migratorios o contingencias antes que de cualquier promoción, así que los avisos van en una barra fija en la parte superior.',
          en: 'Agencies need to learn about travel requirements or contingencies before any promotion, so notices sit in a fixed bar at the very top.',
        },
      },
      {
        title: { es: 'Tres idiomas y regiones', en: 'Three languages and regions' },
        text: {
          es: 'México en español, Estados Unidos en español y Estados Unidos en inglés, elegibles desde el encabezado o el menú.',
          en: 'Mexico in Spanish, the United States in Spanish and the United States in English, selectable from the header or the menu.',
        },
      },
      {
        title: { es: 'Correos con la misma marca', en: 'Emails with the same brand' },
        text: {
          es: 'Bienvenida, código de verificación y recuperación de contraseña siguen la misma identidad que el sitio.',
          en: 'Welcome, verification code and password recovery emails follow the same identity as the site.',
        },
      },
    ],
    flow: [
      {
        title: { es: 'Home y navegación', en: 'Home and navigation' },
        text: { es: 'La entrada al portal y el menú en móvil.', en: 'The portal entry and the mobile menu.' },
        screens: [
          s('01-home', 'Home con noticias destacadas', 'Home with featured news'),
          s('03-idioma', 'Cambio de idioma y región', 'Language and region switch'),
          s('04-buscador', 'Buscador', 'Search'),
        ],
      },
      {
        title: { es: 'Secciones internas', en: 'Internal sections' },
        text: { es: 'Contenido comercial y operativo para las agencias.', en: 'Commercial and operational content for agencies.' },
        screens: [
          s('05-ndc', 'NDC', 'NDC'),
          s('06-blog', 'Blog con avisos', 'Blog with notices'),
          s('07-politicas', 'Biblioteca de políticas', 'Policy library'),
          s('08-noticias', 'Noticias', 'News'),
          s('09-experiencia', 'Experiencia Aeroméxico', 'Aeroméxico experience'),
        ],
      },
    ],
    platforms: {
      text: rt,
      pairs: [
        [t('01-home', 'Home en tablet', 'Home on tablet'), m('01-home', 'Home en móvil', 'Home on mobile')],
        [t('05-ndc', 'NDC en tablet', 'NDC on tablet'), m('05-ndc', 'NDC en móvil', 'NDC on mobile')],
      ],
    },
    platformsTitle: PT,
    outcome: [
      {
        es: 'El sitio quedó alineado con la nueva identidad de Aeroméxico en escritorio, tablet y móvil, con una navegación más corta y el contenido operativo al frente.',
        en: 'The site was aligned with Aeroméxico’s new identity on desktop, tablet and mobile, with shorter navigation and operational content up front.',
      },
    ],
    learnings: [
      {
        es: 'En un rebrand, lo visual es la parte fácil. Lo difícil es reordenar el contenido para que la gente siga encontrando lo que busca.',
        en: 'In a rebrand, the visuals are the easy part. The hard part is reorganizing content so people still find what they’re looking for.',
      },
    ],
  };
  return c;
})();

/* 2. Acceso */
const acceso = (() => {
  const { s, m, t, hero } = mk('acceso');
  const c: ChapterContent = {
    project: 'aeromexico',
    slug: 'acceso',
    title: { es: 'Inicio de sesión y recuperación', en: 'Sign-in and recovery' },
    tldr: {
      es: 'El acceso al portal: inicio de sesión, recuperación de contraseña con código y ayuda, con todos sus estados de validación.',
      en: 'Portal access: sign-in, password recovery with a code and help, with every validation state.',
    },
    hero: hero('01-login', '06-codigo', '08-nueva'),
    heroWide: true,
    context: [
      am.product,
      {
        es: 'Las herramientas manejan información de reservas, así que cada agente entra con su cuenta.',
        en: 'The tools handle booking information, so every agent signs in with their own account.',
      },
    ],
    problem: {
      es: '¿Cómo hacer que entrar, o recuperar el acceso, no sea un obstáculo para un agente que necesita resolver algo rápido?',
      en: 'How do you make signing in, or getting access back, stay out of the way for an agent who needs to solve something fast?',
    },
    role: [
      {
        es: 'Diseñé el flujo completo de acceso en tres tamaños, con cada estado del formulario.',
        en: 'I designed the complete access flow in three sizes, with every form state.',
      },
      am.team,
    ],
    process: [
      {
        es: 'Mapeé cada camino: datos correctos, datos incorrectos, contraseña olvidada, código de verificación y ayuda. Después diseñé cada estado del formulario.',
        en: 'I mapped every path: correct details, wrong details, forgotten password, verification code and help. Then I designed each form state.',
      },
      am.testing,
    ],
    decisions: [
      {
        title: { es: 'El acceso no saca del sitio', en: 'Access doesn’t leave the site' },
        text: {
          es: 'El inicio de sesión y la recuperación viven en un modal sobre el home, así el agente no pierde dónde estaba.',
          en: 'Sign-in and recovery live in a modal over the home, so the agent never loses their place.',
        },
      },
      {
        title: { es: 'Validación campo por campo', en: 'Field-by-field validation' },
        text: {
          es: 'Cada campo confirma con un check cuando es válido y el botón solo se activa con todo correcto.',
          en: 'Each field confirms with a check when valid, and the button only turns on when everything is right.',
        },
      },
      {
        title: { es: 'Código de un dígito por casilla', en: 'One digit per box' },
        text: {
          es: 'La recuperación usa un código enviado al correo, con una casilla por dígito y opción de reenviarlo.',
          en: 'Recovery uses a code sent by email, with one box per digit and an option to resend it.',
        },
      },
    ],
    flow: [
      {
        title: { es: 'Iniciar sesión', en: 'Sign in' },
        text: { es: 'Del formulario vacío al acceso.', en: 'From the empty form to access.' },
        screens: [
          s('01-login', 'Formulario vacío', 'Empty form'),
          s('02-login-captura', 'Captura de datos', 'Entering details'),
          s('03-login-valido', 'Datos válidos', 'Valid details'),
        ],
      },
      {
        title: { es: 'Recuperar contraseña', en: 'Recover password' },
        text: { es: 'Correo, código y nueva contraseña.', en: 'Email, code and new password.' },
        screens: [
          s('05-olvide', 'Ingresar correo', 'Enter email'),
          s('06-codigo', 'Código de verificación', 'Verification code'),
          s('07-codigo-captura', 'Captura del código', 'Entering the code'),
          s('08-nueva', 'Nueva contraseña', 'New password'),
        ],
      },
    ],
    edge: {
      title: { es: 'Errores y ayuda', en: 'Errors and help' },
      text: { es: 'Datos incorrectos y opciones de ayuda.', en: 'Wrong details and help options.' },
      screens: [
        s('04-login-error', 'Datos incorrectos', 'Wrong details'),
        s('09-ayuda', 'Necesitas ayuda', 'Need help'),
        s('10-ayuda-2', 'Reporte enviado', 'Report sent'),
      ],
    },
    platforms: {
      text: rt,
      pairs: [
        [t('01-login', 'Inicio de sesión en tablet', 'Sign-in on tablet'), m('01-login', 'Inicio de sesión en móvil', 'Sign-in on mobile')],
        [t('04-login-error', 'Error en tablet', 'Error on tablet'), m('04-login-error', 'Error en móvil', 'Error on mobile')],
      ],
    },
    platformsTitle: PT,
    outcome: [
      {
        es: 'Un acceso claro y consistente en los tres tamaños, con mensajes de error que dicen qué corregir.',
        en: 'Clear, consistent access across all three sizes, with error messages that say what to fix.',
      },
    ],
    learnings: [
      {
        es: 'Los flujos de acceso parecen simples, pero son donde más casos alternos aparecen. Mapearlos todos antes de diseñar ahorra rehacer pantallas.',
        en: 'Access flows look simple, but they’re where the most alternate cases show up. Mapping them all before designing saves redoing screens.',
      },
    ],
  };
  return c;
})();

/* 3. Herramientas */
const herramientas = (() => {
  const { s, m, t, hero } = mk('herramientas');
  const c: ChapterContent = {
    project: 'aeromexico',
    slug: 'herramientas',
    title: { es: 'Herramientas para agencias', en: 'Tools for agencies' },
    tldr: {
      es: 'Diseñé desde cero el catálogo de herramientas y cada herramienta operativa: corrección de nombre, equipaje, cancelación de check-in, estatus de boleto y solicitud de cotización errónea.',
      en: 'I designed the tool catalog and each operational tool from scratch: name correction, baggage, check-in cancellation, ticket status and incorrect quote requests.',
    },
    hero: hero('01-catalogo', '06-correccion-encontrado', '11-equipaje-boletos'),
    heroWide: true,
    context: [
      am.product,
      {
        es: 'Antes, muchas de estas gestiones requerían contactar a Aeroméxico. Las herramientas permiten que la agencia las resuelva sola.',
        en: 'Many of these requests used to require contacting Aeroméxico. The tools let agencies solve them on their own.',
      },
    ],
    problem: {
      es: '¿Cómo diseñar muchas herramientas distintas para que una agencia las use sin ayuda y en menos tiempo?',
      en: 'How do you design many different tools so an agency can use them unassisted, and faster?',
    },
    role: [am.owner, am.team],
    process: [
      {
        es: 'Analicé cada proceso con producto para entender qué datos pide, qué reglas tiene y qué puede fallar. Con eso definí un patrón común y lo apliqué a cada herramienta.',
        en: 'I analyzed each process with product to understand what data it needs, what rules apply and what can fail. From that I defined a shared pattern and applied it to every tool.',
      },
      am.testing,
    ],
    decisions: [
      {
        title: { es: 'Un catálogo para encontrar rápido', en: 'A catalog to find things fast' },
        text: {
          es: 'Todas las herramientas viven en un catálogo con búsqueda, filtros por categoría (consultar, reserva, reporte) y orden alfabético o por novedad.',
          en: 'Every tool lives in a catalog with search, category filters (lookup, booking, report) and alphabetical or newest-first sorting.',
        },
      },
      {
        title: { es: 'El mismo patrón de consulta', en: 'The same lookup pattern' },
        text: {
          es: 'Casi todas empiezan igual: PNR, boleto y apellido. La agencia aprende una vez y lo repite en todas.',
          en: 'Almost all start the same way: PNR, ticket and last name. The agency learns it once and repeats it everywhere.',
        },
      },
      {
        title: { es: '“Hazlo tú mismo” antes de empezar', en: '“Do it yourself” before starting' },
        text: {
          es: 'Cada herramienta abre con las condiciones del proceso, para que la agencia sepa si aplica antes de capturar datos.',
          en: 'Each tool opens with the process conditions, so the agency knows whether it applies before entering data.',
        },
      },
      {
        title: { es: 'Reglas visibles en el formulario', en: 'Rules visible in the form' },
        text: {
          es: 'Las restricciones del negocio aparecen donde se necesitan, como “solo es posible modificar hasta 3 caracteres” en la corrección de nombre.',
          en: 'Business rules appear where they’re needed, like “only up to 3 characters can be changed” in name correction.',
        },
      },
    ],
    flow: [
      {
        title: { es: 'Catálogo de herramientas', en: 'Tool catalog' },
        text: { es: 'Búsqueda, filtros y orden.', en: 'Search, filters and sorting.' },
        screens: [
          s('01-catalogo', 'Catálogo', 'Catalog'),
          s('02-filtro', 'Filtro por categoría', 'Category filter'),
          s('03-orden', 'Ordenar', 'Sort'),
        ],
      },
      {
        title: { es: 'Corrección de nombre', en: 'Name correction' },
        text: { es: 'Corregir hasta 3 caracteres del nombre en un boleto.', en: 'Correct up to 3 characters of the name on a ticket.' },
        screens: [
          s('04-correccion-intro', 'Condiciones del proceso', 'Process conditions'),
          s('05-correccion-form', 'Consulta', 'Lookup'),
          s('06-correccion-encontrado', 'Pasajero encontrado', 'Passenger found'),
          s('07-correccion-nuevo', 'Nuevo nombre', 'New name'),
          s('08-correccion-valido', 'Datos confirmados', 'Details confirmed'),
        ],
      },
      {
        title: { es: 'Equipaje', en: 'Baggage' },
        text: { es: 'Solicitar la asignación de equipaje en los segmentos.', en: 'Request baggage allowance on the segments.' },
        screens: [
          s('10-equipaje-intro', 'Condiciones', 'Conditions'),
          s('11-equipaje-boletos', 'Boletos de la reservación', 'Tickets in the booking'),
          s('12-equipaje-confirmar', 'Confirmar con costo del waiver', 'Confirm with the waiver cost'),
        ],
      },
      {
        title: { es: 'Check-in, boletos y cotizaciones', en: 'Check-in, tickets and quotes' },
        text: { es: 'Otras herramientas con el mismo patrón.', en: 'Other tools with the same pattern.' },
        screens: [
          s('15-checkin', 'Cancelación de check-in', 'Check-in cancellation'),
          s('16-checkin-confirmar', 'Confirmar cancelación', 'Confirm cancellation'),
          s('17-boleto-aviso', 'Estatus de boleto con aviso', 'Ticket status with a notice'),
          s('19-cotizacion-lista', 'Solicitudes de cotización', 'Quote requests'),
          s('20-cotizacion-detalle', 'Detalle de solicitud', 'Request detail'),
          s('21-cotizacion-ayuda', 'Ayuda contextual', 'Contextual help'),
        ],
      },
    ],
    edge: {
      title: { es: 'Errores y estados alternos', en: 'Errors and alternate states' },
      text: { es: 'Qué ve la agencia cuando algo no procede.', en: 'What the agency sees when something can’t go through.' },
      screens: [
        s('09-correccion-error', 'Información inválida', 'Invalid information'),
        s('13-equipaje-error', 'Reservación no válida', 'Invalid booking'),
        s('14-equipaje-perfil', 'Perfil sin permiso', 'Profile without permission'),
        s('18-boleto-error', 'Boleto no encontrado', 'Ticket not found'),
        s('22-cotizacion-vacio', 'Sin solicitudes', 'No requests'),
        s('23-cotizacion-cancelar', 'Cancelar solicitud', 'Cancel request'),
      ],
    },
    platforms: {
      text: rt,
      pairs: [
        [t('01-catalogo', 'Catálogo en tablet', 'Catalog on tablet'), m('01-catalogo', 'Catálogo en móvil', 'Catalog on mobile')],
        [t('06-correccion-encontrado', 'Corrección de nombre en tablet', 'Name correction on tablet'), m('06-correccion-encontrado', 'Corrección de nombre en móvil', 'Name correction on mobile')],
      ],
    },
    platformsTitle: PT,
    outcome: [am.impact],
    learnings: [am.learning],
  };
  return c;
})();

/* 4. Waivers */
const waivers = (() => {
  const { s, m, t, hero } = mk('waivers');
  const c: ChapterContent = {
    project: 'aeromexico',
    slug: 'waivers',
    title: { es: 'Waivers y cambio de nombre', en: 'Waivers and name changes' },
    tldr: {
      es: 'El reporte de waivers y favores de la agencia, y el cambio de nombre que se autoriza con el NIP de waivers.',
      en: 'The agency’s waivers and favors report, and the name change authorized with the waiver PIN.',
    },
    hero: hero('03-favors', '08-nip', '11-costo-waiver'),
    heroWide: true,
    context: [
      am.product,
      {
        es: 'Un waiver es un beneficio que Aeroméxico otorga a la agencia y se descuenta de su presupuesto. Varias herramientas lo usan para autorizar cambios.',
        en: 'A waiver is a benefit Aeroméxico grants the agency, deducted from its budget. Several tools use it to authorize changes.',
      },
    ],
    problem: {
      es: '¿Cómo hacer que la agencia entienda cuánto presupuesto usa y autorice un cargo sin dudas?',
      en: 'How do you help an agency understand how much budget it uses, and authorize a charge without doubt?',
    },
    role: [am.owner, am.team],
    process: [
      {
        es: 'Definí con producto qué datos necesita ver la agencia (año, trimestre, tipo de reporte y presupuesto) y en qué momento pedir el NIP.',
        en: 'With product I defined what the agency needs to see (year, quarter, report type and budget) and when to ask for the PIN.',
      },
      am.testing,
    ],
    decisions: [
      {
        title: { es: 'Reporte con gráficas', en: 'A report with charts' },
        text: {
          es: 'Los waivers y favores se muestran en gráficas por usuario y por detalle, en MXN o USD.',
          en: 'Waivers and favors are shown in charts by user and by detail, in MXN or USD.',
        },
      },
      {
        title: { es: 'NIP de cuatro caracteres', en: 'A four-character PIN' },
        text: {
          es: 'Antes de cobrar un waiver, la agencia confirma con su NIP. El error dice cuántos intentos le quedan.',
          en: 'Before a waiver is charged, the agency confirms with its PIN. The error says how many attempts are left.',
        },
      },
      {
        title: { es: 'El costo antes de confirmar', en: 'The cost before confirming' },
        text: {
          es: 'El modal muestra cuánto cuesta el waiver y que se descontará del presupuesto, antes de que la agencia acepte.',
          en: 'The modal shows how much the waiver costs and that it comes out of the budget, before the agency accepts.',
        },
      },
    ],
    flow: [
      {
        title: { es: 'Reporte de waivers y favores', en: 'Waivers and favors report' },
        text: { es: 'Filtros y resultados.', en: 'Filters and results.' },
        screens: [
          s('01-reporte', 'Filtros', 'Filters'),
          s('02-anio', 'Selección de año', 'Year selection'),
          s('03-favors', 'Reporte de favores', 'Favors report'),
          s('04-waivers', 'Reporte de waivers', 'Waivers report'),
        ],
      },
      {
        title: { es: 'Cambio de nombre con NIP', en: 'Name change with PIN' },
        text: { es: 'Varios pasajeros, una autorización.', en: 'Several passengers, one authorization.' },
        screens: [
          s('06-cambio-intro', 'Condiciones', 'Conditions'),
          s('07-cambio-boletos', 'Boletos', 'Tickets'),
          s('08-nip', 'NIP de waivers', 'Waiver PIN'),
          s('09-nip-valido', 'NIP completo', 'PIN complete'),
          s('11-costo-waiver', 'Costo del waiver', 'Waiver cost'),
          s('12-pasajeros', 'Nombres por pasajero', 'Names per passenger'),
        ],
      },
    ],
    edge: {
      title: { es: 'Errores', en: 'Errors' },
      text: { es: 'NIP incorrecto, clave inválida y sin conexión.', en: 'Wrong PIN, invalid key and no connection.' },
      screens: [
        s('10-nip-error', 'NIP incorrecto', 'Wrong PIN'),
        s('13-clave-invalida', 'Clave inválida', 'Invalid key'),
        s('05-conexion', 'Problemas de conexión', 'Connection problems'),
      ],
    },
    platforms: {
      text: rt,
      pairs: [
        [t('03-favors', 'Reporte en tablet', 'Report on tablet'), m('03-favors', 'Reporte en móvil', 'Report on mobile')],
        [t('08-nip', 'NIP de waivers en tablet', 'Waiver PIN on tablet'), m('08-nip', 'NIP de waivers en móvil', 'Waiver PIN on mobile')],
      ],
    },
    platformsTitle: PT,
    outcome: [am.impact],
    learnings: [
      {
        es: 'Cuando hay dinero de por medio, mostrar el costo antes de pedir la confirmación reduce dudas y llamadas de soporte.',
        en: 'When money is involved, showing the cost before asking for confirmation reduces doubt and support calls.',
      },
    ],
  };
  return c;
})();

/* 5. Asientos */
const asientos = (() => {
  const { s, m, t, hero } = mk('asientos');
  const c: ChapterContent = {
    project: 'aeromexico',
    slug: 'asientos',
    title: { es: 'Asientos y Corporate Priority', en: 'Seats and Corporate Priority' },
    tldr: {
      es: 'La asignación de asientos con mapa por cabina, varios pasajeros y segmentos, cobro con waiver, y Corporate Priority para asientos preferentes de clientes corporativos.',
      en: 'Seat assignment with a cabin map, several passengers and segments, waiver charges, and Corporate Priority for corporate clients’ preferred seats.',
    },
    hero: hero('05-seleccion', '06-pasajeros', '09-confirmado'),
    heroWide: true,
    context: [
      am.product,
      {
        es: 'Es una de las herramientas más complejas: cada vuelo tiene cabinas, filas de salida de emergencia, asientos preferentes y reglas por tipo de tarifa.',
        en: 'It’s one of the most complex tools: each flight has cabins, emergency exit rows, preferred seats and rules by fare type.',
      },
    ],
    problem: {
      es: '¿Cómo asignar asientos a varios pasajeros y segmentos, con reglas y costos distintos, desde un celular?',
      en: 'How do you assign seats to several passengers and segments, with different rules and costs, from a phone?',
    },
    role: [am.owner, am.team],
    process: [
      {
        es: 'Construí el mapa completo del flujo con todos los caminos: asiento disponible, ya asignado, pendiente de pago, salida de emergencia, eliminar segmento y errores del sistema. Después lo validé con producto para ajustar los textos.',
        en: 'I built the full flow map with every path: available seat, already assigned, pending payment, emergency exit, removing a segment and system errors. Then I reviewed it with product to refine the copy.',
      },
      am.testing,
    ],
    decisions: [
      {
        title: { es: 'Mapa por cabina con leyendas', en: 'Cabin map with labels' },
        text: {
          es: 'El mapa separa AM Plus, Preferente, salida de emergencia y Cabina Turista, con el precio de cada zona.',
          en: 'The map separates AM Plus, Preferred, emergency exit and Economy, with each zone’s price.',
        },
      },
      {
        title: { es: 'Pasajero activo siempre visible', en: 'Active passenger always visible' },
        text: {
          es: 'Una barra inferior indica a qué pasajero y segmento se le está eligiendo asiento, y el total acumulado arriba.',
          en: 'A bottom bar shows which passenger and segment you’re choosing for, with the running total on top.',
        },
      },
      {
        title: { es: 'Reglas antes del error', en: 'Rules before errors' },
        text: {
          es: 'La salida de emergencia avisa que no se puede asignar a menores de 16 años antes de que la agencia lo intente.',
          en: 'The emergency exit warns that it can’t be assigned to anyone under 16 before the agency tries.',
        },
      },
      {
        title: { es: 'Corporate Priority', en: 'Corporate Priority' },
        text: {
          es: 'Para clientes corporativos con asientos preferentes, el flujo permite condonar el costo y aceptar términos antes del cambio.',
          en: 'For corporate clients with preferred seats, the flow lets the agency waive the cost and accept terms before the change.',
        },
      },
    ],
    flow: [
      {
        title: { es: 'Asignar asientos', en: 'Assign seats' },
        text: { es: 'De la consulta a la confirmación.', en: 'From lookup to confirmation.' },
        screens: [
          s('01-info', 'Información del servicio', 'Service information'),
          s('02-boletos', 'Boletos de la reservación', 'Tickets in the booking'),
          s('03-mapa', 'Mapa por cabina', 'Cabin map'),
          s('04-emergencia', 'Salida de emergencia', 'Emergency exit'),
          s('05-seleccion', 'Asiento seleccionado', 'Seat selected'),
          s('06-pasajeros', 'Varios pasajeros', 'Several passengers'),
          s('07-resumen', 'Resumen y total', 'Summary and total'),
          s('08-nip', 'NIP de waivers', 'Waiver PIN'),
          s('09-confirmado', 'Asiento confirmado', 'Seat confirmed'),
        ],
      },
      {
        title: { es: 'Corporate Priority', en: 'Corporate Priority' },
        text: { es: 'Asientos preferentes para clientes corporativos.', en: 'Preferred seats for corporate clients.' },
        screens: [
          s('15-cp-info', 'Información general', 'General information'),
          s('16-cp-mapa', 'Zona preferente', 'Preferred zone'),
          s('17-cp-condonar', 'Condonar asiento', 'Waive seat'),
          s('18-cp-terminos', 'Aceptar términos', 'Accept terms'),
          s('19-cp-exito', 'Cambio exitoso', 'Change successful'),
        ],
      },
    ],
    edge: {
      title: { es: 'Errores y estados alternos', en: 'Errors and alternate states' },
      text: { es: 'Los casos que el mapa del flujo dejó resueltos.', en: 'The cases the flow map resolved upfront.' },
      screens: [
        s('10-ya-asignado', 'Asiento ya asignado', 'Seat already assigned'),
        s('11-nip-error', 'NIP incorrecto', 'Wrong PIN'),
        s('12-eliminar', 'Eliminar segmento', 'Remove segment'),
        s('13-no-continuar', 'Error del proceso', 'Process error'),
        s('14-no-cumple', 'No cumple requisitos', 'Doesn’t meet requirements'),
        s('20-cp-error', 'Segmentos sin asiento', 'Segments without seats'),
      ],
    },
    platforms: {
      text: rt,
      pairs: [
        [t('05-seleccion', 'Mapa de asientos en tablet', 'Seat map on tablet'), m('05-seleccion', 'Mapa de asientos en móvil', 'Seat map on mobile')],
        [t('09-confirmado', 'Confirmación en tablet', 'Confirmation on tablet'), m('09-confirmado', 'Confirmación en móvil', 'Confirmation on mobile')],
      ],
    },
    platformsTitle: PT,
    outcome: [am.impact],
    learnings: [
      {
        es: 'En un flujo con tantas reglas, el mapa completo de casos fue la herramienta más útil para alinear a producto y desarrollo antes de diseñar pantallas.',
        en: 'In a flow with so many rules, the full case map was the most useful tool to align product and engineering before designing screens.',
      },
    ],
  };
  return c;
})();

/* 6. Estatus de vuelo */
const estatus = (() => {
  const { s, m, t, hero } = mk('estatus-de-vuelo');
  const c: ChapterContent = {
    project: 'aeromexico',
    slug: 'estatus-de-vuelo',
    title: { es: 'Estatus de vuelo', en: 'Flight status' },
    tldr: {
      es: 'Consultar el estatus de un vuelo por número y fecha, con y sin sesión iniciada.',
      en: 'Check a flight’s status by number and date, signed in or not.',
    },
    hero: hero('02-captura', '04-resultado', '05-error'),
    heroWide: true,
    context: [
      am.product,
      {
        es: 'Las agencias consultan el estatus para informar a sus clientes de horarios, terminales y puertas.',
        en: 'Agencies check status to tell their clients about times, terminals and gates.',
      },
    ],
    problem: {
      es: '¿Cómo dar en una sola vista toda la información de un vuelo que una agencia necesita para su cliente?',
      en: 'How do you give, in a single view, all the flight information an agency needs for its client?',
    },
    role: [am.owner, am.team],
    process: [
      {
        es: 'Diseñé dos versiones: una pública y otra con sesión iniciada, que además permite enviar el resultado por correo.',
        en: 'I designed two versions: a public one and a signed-in one that also lets the agency send the result by email.',
      },
      am.testing,
    ],
    decisions: [
      {
        title: { es: 'Solo dos datos', en: 'Only two inputs' },
        text: { es: 'Número de vuelo y fecha. Nada más.', en: 'Flight number and date. Nothing else.' },
      },
      {
        title: { es: 'Resultado completo', en: 'A complete result' },
        text: {
          es: 'Origen, destino, terminal, puerta, salida y llegada programadas y reales en una sola tarjeta.',
          en: 'Origin, destination, terminal, gate, scheduled and actual departure and arrival in a single card.',
        },
      },
      {
        title: { es: 'Errores que explican', en: 'Errors that explain' },
        text: {
          es: 'Si el vuelo no existe, el mensaje aclara que no coincide con un vuelo operado por Aeroméxico o en código compartido.',
          en: 'If the flight doesn’t exist, the message explains it doesn’t match a flight operated by Aeroméxico or codeshare.',
        },
      },
    ],
    flow: [
      {
        title: { es: 'Consultar un vuelo', en: 'Check a flight' },
        text: { es: 'De la búsqueda al resultado.', en: 'From search to result.' },
        screens: [
          s('01-vacio', 'Sin vuelos consultados', 'No flights yet'),
          s('02-captura', 'Número de vuelo', 'Flight number'),
          s('03-valido', 'Datos completos', 'Details complete'),
          s('04-resultado', 'Resultado', 'Result'),
        ],
      },
      {
        title: { es: 'Con sesión iniciada', en: 'Signed in' },
        text: { es: 'El resultado se puede enviar por correo.', en: 'The result can be sent by email.' },
        screens: [s('07-login-resultado', 'Envío por correo', 'Send by email')],
      },
    ],
    edge: {
      title: { es: 'Errores', en: 'Errors' },
      text: { es: 'Vuelo no encontrado.', en: 'Flight not found.' },
      screens: [s('05-error', 'Información inválida', 'Invalid information'), s('06-login', 'Error con sesión iniciada', 'Error when signed in')],
    },
    platforms: {
      text: rt,
      pairs: [
        [t('04-resultado', 'Resultado en tablet', 'Result on tablet'), m('04-resultado', 'Resultado en móvil', 'Result on mobile')],
        [t('05-error', 'Error en tablet', 'Error on tablet'), m('05-error', 'Error en móvil', 'Error on mobile')],
      ],
    },
    platformsTitle: PT,
    outcome: [am.impact],
    learnings: [am.learning],
  };
  return c;
})();

/* 7. AeroFlow Trip */
const aeroflow = (() => {
  const { s, m, t, hero } = mk('aeroflow-trip');
  const c: ChapterContent = {
    project: 'aeromexico',
    slug: 'aeroflow-trip',
    title: { es: 'AeroFlow Trip: envío de itinerarios', en: 'AeroFlow Trip: itinerary delivery' },
    tldr: {
      es: 'Una herramienta para que la agencia solicite el envío del itinerario de vuelo a sus pasajeros, con correos adicionales e idioma por pasajero.',
      en: 'A tool for agencies to request sending the flight itinerary to their passengers, with extra emails and a language per passenger.',
    },
    hero: hero('04-boletos', '05-correo', '07-misma-config'),
    heroWide: true,
    context: [
      am.product,
      {
        es: 'La agencia necesita que cada pasajero reciba su itinerario, a veces en otro idioma o con copia a otro correo.',
        en: 'The agency needs each passenger to receive their itinerary, sometimes in another language or copied to another email.',
      },
    ],
    problem: {
      es: '¿Cómo configurar el envío para varios pasajeros sin repetir el mismo trabajo para cada uno?',
      en: 'How do you set up delivery for several passengers without repeating the same work for each one?',
    },
    role: [am.owner, am.team],
    process: [
      {
        es: 'Mapeé el proceso con producto, incluidos los casos en que el itinerario no se puede enviar, y diseñé cada estado en tres tamaños.',
        en: 'I mapped the process with product, including the cases where the itinerary can’t be sent, and designed every state in three sizes.',
      },
      am.testing,
    ],
    decisions: [
      {
        title: { es: 'Aplicar a todos', en: 'Apply to all' },
        text: {
          es: 'Una casilla aplica la misma configuración a todos los pasajeros, para no capturarla una por una.',
          en: 'One checkbox applies the same setup to every passenger, so it isn’t entered one by one.',
        },
      },
      {
        title: { es: 'Correo principal y adicional', en: 'Main and extra email' },
        text: {
          es: 'El correo principal viene de la reservación; la agencia puede agregar uno opcional y elegir el idioma.',
          en: 'The main email comes from the booking; the agency can add an optional one and choose the language.',
        },
      },
      {
        title: { es: 'Bloqueos con salida', en: 'Blocks with a way out' },
        text: {
          es: 'Si el itinerario no está confirmado o hay una inconsistencia, el modal explica por qué y ofrece contactar a soporte o reintentar.',
          en: 'If the itinerary isn’t confirmed or there’s an inconsistency, the modal explains why and offers support or a retry.',
        },
      },
    ],
    flow: [
      {
        title: { es: 'Solicitar el envío', en: 'Request delivery' },
        text: { es: 'De la consulta a la configuración por pasajero.', en: 'From lookup to per-passenger setup.' },
        screens: [
          s('01-catalogo', 'Desde el catálogo', 'From the catalog'),
          s('02-form', 'Consulta', 'Lookup'),
          s('03-consultar', 'Datos completos', 'Details complete'),
          s('04-boletos', 'Boletos', 'Tickets'),
          s('05-correo', 'Correo principal', 'Main email'),
          s('06-idioma', 'Idioma de envío', 'Delivery language'),
          s('07-misma-config', 'Aplicar a todos', 'Apply to all'),
        ],
      },
    ],
    edge: {
      title: { es: 'Errores y estados alternos', en: 'Errors and alternate states' },
      text: { es: 'Cuándo no se puede enviar y qué hacer.', en: 'When it can’t be sent and what to do.' },
      screens: [
        s('08-error', 'Datos obligatorios', 'Required details'),
        s('09-no-confirmado', 'Itinerario no confirmado', 'Itinerary not confirmed'),
        s('10-atencion', 'Requiere atención', 'Needs attention'),
        s('11-idioma-requerido', 'Idioma requerido', 'Language required'),
        s('12-inconsistencia', 'Inconsistencia', 'Inconsistency'),
      ],
    },
    platforms: {
      text: rt,
      pairs: [
        [t('04-boletos', 'Boletos en tablet', 'Tickets on tablet'), m('04-boletos', 'Boletos en móvil', 'Tickets on mobile')],
        [t('05-correo', 'Configuración de envío en tablet', 'Delivery setup on tablet'), m('05-correo', 'Configuración de envío en móvil', 'Delivery setup on mobile')],
      ],
    },
    platformsTitle: PT,
    outcome: [am.impact],
    learnings: [
      {
        es: 'Pensar en el caso de varios pasajeros desde el inicio cambia el diseño: una sola opción de “aplicar a todos” ahorra la mayor parte del trabajo.',
        en: 'Designing for several passengers from the start changes the design: a single “apply to all” option saves most of the work.',
      },
    ],
  };
  return c;
})();

/* 8. Usuarios y grupos */
const usuarios = (() => {
  const { s, m, t, hero } = mk('usuarios');
  const c: ChapterContent = {
    project: 'aeromexico',
    slug: 'usuarios',
    title: { es: 'Administración de usuarios y grupos', en: 'User and group administration' },
    tldr: {
      es: 'El panel donde la agencia administra a sus usuarios: altas individuales o masivas por archivo, edición, estatus, grupos con permisos y reporte de uso.',
      en: 'The panel where agencies manage their users: individual or bulk sign-ups by file, editing, status, permission groups and a usage report.',
    },
    hero: hero('01-lista', '08-resultado', '14-nuevo-grupo'),
    heroWide: true,
    context: [
      am.product,
      {
        es: 'Cada agencia tiene varios agentes con distintos accesos. El administrador necesita darlos de alta, cambiarlos de grupo y controlar qué puede hacer cada uno.',
        en: 'Each agency has several agents with different access. The admin needs to add them, move them between groups and control what each can do.',
      },
    ],
    problem: {
      es: '¿Cómo administrar decenas de usuarios sin hacerlo uno por uno?',
      en: 'How do you manage dozens of users without doing it one by one?',
    },
    role: [am.owner, am.team],
    process: [
      {
        es: 'Diseñé cada acción por separado (detalle, editar, eliminar, cambio de estatus, cambio de grupo, reenviar bienvenida) y después las uní en una lista con acciones masivas.',
        en: 'I designed each action separately (detail, edit, delete, status change, group change, resend welcome) and then brought them together in a list with bulk actions.',
      },
      am.testing,
    ],
    decisions: [
      {
        title: { es: 'Carga masiva por plantilla', en: 'Bulk upload by template' },
        text: {
          es: 'La agencia descarga una plantilla, la llena y la sube. El resultado separa registros aceptados y rechazados, y ambos se pueden descargar.',
          en: 'The agency downloads a template, fills it in and uploads it. The result separates accepted and rejected records, and both can be downloaded.',
        },
      },
      {
        title: { es: 'Acciones sobre varios usuarios', en: 'Actions on several users' },
        text: {
          es: 'Al seleccionar usuarios aparece un menú para modificar o eliminar, cambiar estatus, cambiar grupo o reenviar la bienvenida.',
          en: 'Selecting users brings up a menu to modify or delete, change status, change group or resend the welcome.',
        },
      },
      {
        title: { es: 'Grupos con permisos', en: 'Groups with permissions' },
        text: {
          es: 'Cada grupo define accesos, como restablecer contraseña o ver el reporte de waivers.',
          en: 'Each group defines access, like resetting passwords or viewing the waivers report.',
        },
      },
    ],
    flow: [
      {
        title: { es: 'Usuarios', en: 'Users' },
        text: { es: 'Lista, detalle y edición.', en: 'List, detail and editing.' },
        screens: [
          s('01-lista', 'Lista de usuarios', 'User list'),
          s('02-detalle', 'Detalle', 'Detail'),
          s('03-editar', 'Editar', 'Edit'),
          s('11-nuevo', 'Nuevo usuario', 'New user'),
          s('12-nuevo-2', 'Alta individual', 'Single sign-up'),
          s('15-estatus', 'Acciones masivas', 'Bulk actions'),
          s('16-reporte', 'Modificar', 'Modify'),
        ],
      },
      {
        title: { es: 'Carga masiva', en: 'Bulk upload' },
        text: { es: 'De la plantilla al resultado.', en: 'From template to result.' },
        screens: [
          s('06-carga', 'Plantilla y archivo', 'Template and file'),
          s('07-archivo', 'Archivo listo', 'File ready'),
          s('08-resultado', 'Aceptados y rechazados', 'Accepted and rejected'),
          s('10-carga-ok', 'Usuarios guardados', 'Users saved'),
        ],
      },
      {
        title: { es: 'Grupos', en: 'Groups' },
        text: { es: 'Grupos y sus permisos.', en: 'Groups and their permissions.' },
        screens: [s('13-grupos', 'Lista de grupos', 'Group list'), s('14-nuevo-grupo', 'Nuevo grupo y accesos', 'New group and access')],
      },
    ],
    edge: {
      title: { es: 'Errores y confirmaciones', en: 'Errors and confirmations' },
      text: { es: 'Datos incorrectos, archivo con error y confirmaciones.', en: 'Wrong details, file errors and confirmations.' },
      screens: [
        s('05-editar-error', 'Datos incorrectos', 'Wrong details'),
        s('09-carga-error', 'Error de carga', 'Upload error'),
        s('04-eliminado', 'Usuario eliminado', 'User deleted'),
      ],
    },
    platforms: {
      text: rt,
      pairs: [
        [t('01-lista', 'Lista de usuarios en tablet', 'User list on tablet'), m('01-lista', 'Lista de usuarios en móvil', 'User list on mobile')],
        [t('08-resultado', 'Carga masiva en tablet', 'Bulk upload on tablet'), m('08-resultado', 'Carga masiva en móvil', 'Bulk upload on mobile')],
      ],
    },
    platformsTitle: PT,
    outcome: [am.impact],
    learnings: [
      {
        es: 'En herramientas administrativas, las acciones masivas y la carga por archivo pesan más que cualquier detalle visual.',
        en: 'In admin tools, bulk actions and file uploads matter more than any visual detail.',
      },
    ],
  };
  return c;
})();

/* 9. Chat y atención */
const chat = (() => {
  const { s, m, t, hero } = mk('chat-y-atencion');
  const c: ChapterContent = {
    project: 'aeromexico',
    slug: 'chat-y-atencion',
    title: { es: 'Chat, encuestas y comunicados', en: 'Chat, surveys and announcements' },
    tldr: {
      es: 'El chat con Global Sales Support, la encuesta dentro de cada herramienta y los comunicados a las agencias.',
      en: 'The chat with Global Sales Support, the in-tool survey and announcements to agencies.',
    },
    hero: hero('04-gss', '07-conversacion', '10-util'),
    heroWide: true,
    context: [
      am.product,
      {
        es: 'Cuando una herramienta no resuelve el caso, la agencia necesita hablar con Global Sales Support. Y Aeroméxico necesita saber si las herramientas sirven.',
        en: 'When a tool doesn’t solve the case, the agency needs to talk to Global Sales Support. And Aeroméxico needs to know whether the tools help.',
      },
    ],
    problem: {
      es: '¿Cómo dar ayuda humana sin salir del portal, y medir si las herramientas resuelven?',
      en: 'How do you offer human help without leaving the portal, and measure whether the tools work?',
    },
    role: [
      {
        es: 'Diseñé el chat, la encuesta de satisfacción y los comunicados, en tres tamaños.',
        en: 'I designed the chat, the satisfaction survey and the announcements, in three sizes.',
      },
      am.team,
    ],
    process: [
      {
        es: 'Definí con producto cómo identificar a la agencia (IATA o ARC), qué temas ofrecer y en qué momento preguntar si la herramienta fue útil.',
        en: 'With product I defined how to identify the agency (IATA or ARC), which topics to offer and when to ask whether the tool helped.',
      },
      am.testing,
    ],
    decisions: [
      {
        title: { es: 'Identificar antes de chatear', en: 'Identify before chatting' },
        text: {
          es: 'El chat pide el IATA o ARC de la agencia y el tema (waivers, información general, protecciones), así el ejecutivo llega con contexto.',
          en: 'The chat asks for the agency’s IATA or ARC and the topic (waivers, general information, protections), so the agent arrives with context.',
        },
      },
      {
        title: { es: 'Encuesta dentro de la herramienta', en: 'A survey inside the tool' },
        text: {
          es: 'Al terminar, una pregunta corta: “¿Te resultó útil esta herramienta?”. Si la respuesta es negativa, se pregunta qué falló.',
          en: 'When done, a short question: “Was this tool useful?”. If not, it asks what went wrong.',
        },
      },
      {
        title: { es: 'Calificar la atención', en: 'Rating the support' },
        text: {
          es: 'Al cerrar el chat, la agencia califica al ejecutivo en una escala de cinco caras.',
          en: 'When the chat ends, the agency rates the agent on a five-face scale.',
        },
      },
    ],
    flow: [
      {
        title: { es: 'Chat con Global Sales Support', en: 'Chat with Global Sales Support' },
        text: { es: 'Del ingreso a la encuesta.', en: 'From entry to survey.' },
        screens: [
          s('01-bienvenida', 'Bienvenida', 'Welcome'),
          s('03-iata-valido', 'IATA válido', 'Valid IATA'),
          s('04-gss', 'Datos de contacto', 'Contact details'),
          s('05-tema', 'Tema', 'Topic'),
          s('07-conversacion', 'Conversación', 'Conversation'),
          s('08-encuesta', 'Encuesta', 'Survey'),
          s('09-excelente', 'Calificación', 'Rating'),
        ],
      },
      {
        title: { es: '¿Te resultó útil?', en: 'Was it useful?' },
        text: { es: 'La encuesta al terminar una herramienta.', en: 'The survey after finishing a tool.' },
        screens: [
          s('10-util', '¿Te resultó útil?', 'Was it useful?'),
          s('11-mejorar', '¿Cómo podemos mejorar?', 'How can we improve?'),
          s('12-comentario', 'Comentario', 'Comment'),
          s('13-gracias', 'Gracias', 'Thank you'),
        ],
      },
    ],
    edge: {
      title: { es: 'Errores', en: 'Errors' },
      text: { es: 'Agencia no encontrada y datos incompletos.', en: 'Agency not found and incomplete details.' },
      screens: [s('02-iata-error', 'IATA no encontrado', 'IATA not found'), s('06-gss-error', 'Datos incompletos', 'Incomplete details')],
    },
    platforms: {
      text: rt,
      pairs: [
        [t('04-gss', 'Chat en tablet', 'Chat on tablet'), m('04-gss', 'Chat en móvil', 'Chat on mobile')],
      ],
    },
    platformsTitle: PT,
    outcome: [
      {
        es: 'La encuesta dentro de cada herramienta da retroalimentación directa para seguir mejorándolas.',
        en: 'The in-tool survey gives direct feedback to keep improving the tools.',
      },
    ],
    learnings: [
      {
        es: 'Preguntar en el momento justo, al terminar la tarea, da respuestas más útiles que una encuesta general.',
        en: 'Asking at the right moment, right after the task, gets more useful answers than a general survey.',
      },
    ],
  };
  return c;
})();

/* 10. B2B Rifas */
const rifas = (() => {
  const { s, m, t, hero } = mk('b2b-rifas');
  const c: ChapterContent = {
    project: 'aeromexico',
    slug: 'b2b-rifas',
    title: { es: 'Registro a rifas en eventos B2B', en: 'B2B event raffle sign-up' },
    tldr: {
      es: 'Un registro rápido para que los asistentes a eventos comerciales de Aeroméxico participen en una rifa con un código de evento.',
      en: 'A quick sign-up so attendees of Aeroméxico’s sales events can enter a raffle with an event code.',
    },
    hero: hero('01-codigo', '04-formulario', '06-registro'),
    heroWide: true,
    context: [
      {
        es: 'En sus eventos comerciales, Aeroméxico rifa premios entre los asistentes de las agencias.',
        en: 'At its sales events, Aeroméxico raffles prizes among agency attendees.',
      },
    ],
    problem: {
      es: '¿Cómo registrar a muchas personas en minutos, desde su celular, durante un evento?',
      en: 'How do you sign up many people in minutes, from their phones, during an event?',
    },
    role: [am.owner],
    process: [
      {
        es: 'Diseñé un flujo de dos pasos: validar el código del evento y llenar un formulario corto, con sus errores.',
        en: 'I designed a two-step flow: validate the event code and fill in a short form, with its errors.',
      },
    ],
    decisions: [
      {
        title: { es: 'Código de evento primero', en: 'Event code first' },
        text: {
          es: 'Solo quien está en el evento puede registrarse, y el formulario ya muestra a qué evento pertenece.',
          en: 'Only people at the event can sign up, and the form already shows which event it belongs to.',
        },
      },
      {
        title: { es: 'Confirmación con folio', en: 'Confirmation with an ID' },
        text: {
          es: 'Al terminar, el asistente ve su número de registro para reclamar el premio.',
          en: 'When done, the attendee sees their registration number to claim the prize.',
        },
      },
    ],
    flow: [
      {
        title: { es: 'Registro', en: 'Sign-up' },
        text: { es: 'Del código al folio.', en: 'From code to ID.' },
        screens: [
          s('01-codigo', 'Código del evento', 'Event code'),
          s('02-captura', 'Captura', 'Entering it'),
          s('03-valido', 'Código válido', 'Valid code'),
          s('04-formulario', 'Formulario', 'Form'),
          s('05-completo', 'Datos completos', 'Details complete'),
          s('06-registro', 'Registro con folio', 'Sign-up with ID'),
        ],
      },
    ],
    edge: {
      title: { es: 'Errores', en: 'Errors' },
      text: { es: 'Código y datos inválidos.', en: 'Invalid code and details.' },
      screens: [s('07-codigo-error', 'Código inválido', 'Invalid code'), s('08-correo-error', 'Correo inválido', 'Invalid email')],
    },
    platforms: {
      text: rt,
      pairs: [
        [t('01-codigo', 'Código en tablet', 'Code on tablet'), m('01-codigo', 'Código en móvil', 'Code on mobile')],
        [t('04-formulario', 'Formulario en tablet', 'Form on tablet'), m('04-formulario', 'Formulario en móvil', 'Form on mobile')],
      ],
    },
    platformsTitle: PT,
    outcome: [
      {
        es: 'Un registro de dos pasos que se completa en segundos desde el celular.',
        en: 'A two-step sign-up that takes seconds on a phone.',
      },
    ],
    learnings: [
      {
        es: 'En un evento, cada campo de más es gente que deja de registrarse. Pedir solo lo indispensable es la decisión más importante.',
        en: 'At an event, every extra field is people who stop signing up. Asking only for the essentials is the most important decision.',
      },
    ],
  };
  return c;
})();

/* 11. Errores (transversal) */
const errores = (() => {
  const { s, m, t, hero } = mk('errores');
  const c: ChapterContent = {
    project: 'aeromexico',
    slug: 'errores',
    title: { es: 'Errores y estados alternos', en: 'Errors and alternate states' },
    tldr: {
      es: 'Mantenimiento, sin conexión, perfiles sin permiso, inconsistencias y validaciones: los estados que diseñé en todas las herramientas.',
      en: 'Maintenance, no connection, profiles without permission, inconsistencies and validation: the states I designed across every tool.',
    },
    hero: hero('01-mantenimiento-sitio', '07-inconsistencia', '05-perfil-invalido'),
    heroWide: true,
    context: [
      {
        es: 'En herramientas operativas, los errores no son la excepción: reservas inválidas, perfiles sin permiso o servicios caídos pasan todos los días.',
        en: 'In operational tools, errors aren’t the exception: invalid bookings, profiles without permission or services down happen every day.',
      },
    ],
    problem: {
      es: '¿Qué ve la agencia cuando algo falla, y cómo sigue adelante?',
      en: 'What does the agency see when something fails, and how does it move on?',
    },
    role: [
      {
        es: 'Diseñé los estados de error y alternos de cada flujo, y un lenguaje común para todos.',
        en: 'I designed the error and alternate states for every flow, and a shared language for all of them.',
      },
    ],
    process: [
      {
        es: 'En cada herramienta mapeé qué puede fallar antes de diseñar el camino feliz. Así los errores llegaron resueltos a desarrollo.',
        en: 'In each tool I mapped what can fail before designing the happy path. That way errors reached engineering already solved.',
      },
    ],
    decisions: [
      {
        title: { es: 'Siempre una salida', en: 'Always a way out' },
        text: {
          es: 'Cada error ofrece algo: reintentar, contactar a soporte, abrir el chat o regresar.',
          en: 'Every error offers something: retry, contact support, open the chat or go back.',
        },
      },
      {
        title: { es: 'Tres niveles', en: 'Three levels' },
        text: {
          es: 'Error de campo en línea, aviso dentro de la página y modal cuando el proceso no puede continuar.',
          en: 'Inline field errors, an in-page notice, and a modal when the process can’t continue.',
        },
      },
      {
        title: { es: 'Mantenimiento con alternativa', en: 'Maintenance with an alternative' },
        text: {
          es: 'Si el sitio o una herramienta está en mantenimiento, se sugiere llamar a Global Sales Support o escribir por el chat.',
          en: 'If the site or a tool is under maintenance, it suggests calling Global Sales Support or using the chat.',
        },
      },
    ],
    flow: [
      {
        title: { es: 'Sitio y herramientas no disponibles', en: 'Site and tools unavailable' },
        text: { es: 'Mantenimiento y conexión.', en: 'Maintenance and connection.' },
        screens: [
          s('01-mantenimiento-sitio', 'Sitio en mantenimiento', 'Site under maintenance'),
          s('02-pagina-mantenimiento', 'Página en mantenimiento', 'Page under maintenance'),
          s('03-herramienta', 'Herramienta en mejora', 'Tool being improved'),
          s('04-conexion', 'Problemas de conexión', 'Connection problems'),
          s('09-cargando', 'Cargando', 'Loading'),
        ],
      },
      {
        title: { es: 'El proceso no puede continuar', en: 'The process can’t continue' },
        text: { es: 'Modales con explicación y salida.', en: 'Modals with an explanation and a way out.' },
        screens: [
          s('05-perfil-invalido', 'Perfil sin permiso', 'Profile without permission'),
          s('06-no-continuar', 'Error del proceso', 'Process error'),
          s('07-inconsistencia', 'Inconsistencia', 'Inconsistency'),
          s('08-invalido', 'Información inválida', 'Invalid information'),
        ],
      },
    ],
    platforms: {
      text: rt,
      pairs: [
        [t('01-mantenimiento-sitio', 'Mantenimiento en tablet', 'Maintenance on tablet'), m('01-mantenimiento-sitio', 'Mantenimiento en móvil', 'Maintenance on mobile')],
        [t('07-inconsistencia', 'Inconsistencia en tablet', 'Inconsistency on tablet'), m('07-inconsistencia', 'Inconsistencia en móvil', 'Inconsistency on mobile')],
      ],
    },
    platformsTitle: PT,
    outcome: [
      {
        es: 'Un mismo lenguaje de errores en todo el portal: la agencia siempre sabe qué pasó y qué hacer.',
        en: 'One error language across the portal: the agency always knows what happened and what to do.',
      },
    ],
    learnings: [
      {
        es: 'Diseñar los errores al principio, no al final, es lo que más tiempo ahorra en desarrollo.',
        en: 'Designing errors first, not last, is what saves the most engineering time.',
      },
    ],
  };
  return c;
})();

/* 12. Design system (transversal) */
const ds = (() => {
  const { img, m: s, w: f } = mk('design-system');
  const c: ChapterContent = {
    project: 'aeromexico',
    slug: 'design-system',
    title: { es: 'Design system del área', en: 'The area’s design system' },
    tldr: {
      es: 'Creé desde cero el design system de mi área sobre el sistema global de la marca: color, tipografía, tokens de texto y precios, y componentes.',
      en: 'I built my area’s design system from scratch on top of the brand’s global system: color, typography, text and price tokens, and components.',
    },
    hero: [img('01-color'), img('02-tipografia'), img('04-precios')],
    heroWide: true,
    context: [
      {
        es: 'Con muchas herramientas nuevas y un rebrand en curso, el área necesitaba una base común para diseñar rápido y entregar a desarrollo sin ambigüedades.',
        en: 'With many new tools and a rebrand underway, the area needed a shared foundation to design fast and hand off to engineering without ambiguity.',
      },
    ],
    problem: {
      es: '¿Cómo mantener la consistencia entre decenas de herramientas y tres tamaños de pantalla?',
      en: 'How do you keep consistency across dozens of tools and three screen sizes?',
    },
    role: [
      {
        es: 'Creé el design system del área desde cero, basado en el sistema global de Aeroméxico, y lo apliqué en cada flujo mientras lo diseñaba.',
        en: 'I built the area’s design system from scratch, based on Aeroméxico’s global system, and applied it in every flow as I designed it.',
      },
    ],
    process: [
      {
        es: 'Definí primero color y tipografía, después tokens de texto y de precios, y finalmente los componentes que se repetían en todas las herramientas.',
        en: 'I defined color and typography first, then text and price tokens, and finally the components repeated across every tool.',
      },
    ],
    decisions: [
      {
        title: { es: 'Tokens de texto', en: 'Text tokens' },
        text: {
          es: 'Títulos, subtítulos, párrafos y enlaces con tamaños, interlineado y peso definidos para cada tamaño de pantalla.',
          en: 'Titles, subtitles, paragraphs and links with defined size, line height and weight for each screen size.',
        },
      },
      {
        title: { es: 'Precios como componente', en: 'Prices as a component' },
        text: {
          es: 'En una aerolínea los precios aparecen en todos lados, así que tienen sus propios tokens: precio simple, promocional y en distintos tamaños.',
          en: 'At an airline, prices show up everywhere, so they have their own tokens: simple, promotional and in different sizes.',
        },
      },
      {
        title: { es: 'Componentes de las herramientas', en: 'Tool components' },
        text: {
          es: 'Modales, formularios de consulta, tablas y estados se reutilizan en cada herramienta, lo que agiliza el diseño y la entrega a desarrollo.',
          en: 'Modals, lookup forms, tables and states are reused in every tool, which speeds up design and developer hand-off.',
        },
      },
    ],
    flow: [
      {
        title: { es: 'Fundamentos', en: 'Foundations' },
        text: { es: 'Color, tipografía y tokens.', en: 'Color, typography and tokens.' },
        screens: [
          f('01-color', 'Gama cromática', 'Color palette'),
          f('02-tipografia', 'Tipografía', 'Typography'),
          f('03-tokens', 'Tokens de texto', 'Text tokens'),
          f('04-precios', 'Tokens de precios', 'Price tokens'),
        ],
      },
      {
        title: { es: 'Componentes', en: 'Components' },
        text: { es: 'Piezas reutilizadas en las herramientas.', en: 'Pieces reused across the tools.' },
        screens: [
          s('06-comp-2', 'Modal de herramienta', 'Tool modal'),
          s('07-comp-3', 'Modal con formulario', 'Modal with a form'),
          f('08-comp-4', 'Tabla de solicitudes', 'Request table'),
        ],
      },
    ],
    outcome: [
      {
        es: 'Una base común que agilizó el diseño y la entrega a desarrollo de todas las herramientas del área.',
        en: 'A shared foundation that sped up design and developer hand-off for every tool in the area.',
      },
    ],
    learnings: [
      {
        es: 'Un design system se construye flujo a flujo: los componentes que valen la pena son los que ya se repitieron en el trabajo real.',
        en: 'A design system is built flow by flow: the components worth having are the ones that already repeated in real work.',
      },
    ],
  };
  return c;
})();

export const aeromexicoChapters: ChapterContent[] = [
  sitio,
  acceso,
  herramientas,
  waivers,
  asientos,
  estatus,
  aeroflow,
  usuarios,
  chat,
  rifas,
  errores,
  ds,
];
