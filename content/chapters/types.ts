import type { T } from '../i18n';

export type Screen = { src: string; alt: T; caption?: T; wide?: boolean };
export type ScreenGroup = { title: T; text: T; screens: Screen[] };
export type Decision = { title: T; text: T };

export type ChapterContent = {
  project: string;
  slug: string;
  title: T;
  tldr: T;
  hero: string[];
  /** true: capturas de escritorio (horizontales) en la portada del capítulo. */
  heroWide?: boolean;
  context: T[];
  problem: T;
  role: T[];
  process: T[];
  decisions: Decision[];
  flow: ScreenGroup[];
  edge?: ScreenGroup;
  platforms?: { text: T; pairs: [Screen, Screen][] };
  platformsTitle?: T;
  outcome: T[];
  learnings: T[];
};

/** Crea helpers de imagen para un capítulo: img('nombre') y s('nombre', 'es', 'en'). */
export const helpers = (project: string, chapter: string) => {
  const img = (name: string) => `/work/${project}/${chapter}/${name}.webp`;
  const s = (name: string, es: string, en: string): Screen => ({
    src: img(name),
    alt: { es, en },
    caption: { es, en },
  });
  return { img, s };
};

/** Textos compartidos por todos los capítulos de Gentera (hechos confirmados por Sebastian). */
export const genteraShared = {
  team: {
    es: 'Coordiné el diseño con PO, scrum master, tech lead, desarrollo iOS, Android y backend, QA, y con los equipos de design system y copy, dentro de una operación de 3 equipos de banca con diseñadores en cada uno.',
    en: 'I coordinated design with the PO, scrum master, tech lead, iOS, Android and backend engineering, QA, and the design system and copy teams, inside an organization of 3 banking squads with designers in each.',
  },
  owner: {
    es: 'Fui el único diseñador UX/UI de mi equipo y dueño del flujo de punta a punta: del mapeo de escenarios a la entrega a desarrollo.',
    en: 'I was the only UX/UI designer on my squad and owned the flow end to end, from scenario mapping to developer hand-off.',
  },
  cycles: {
    es: 'Trabajé en ciclos continuos con producto, desarrollo, backend y QA para descubrir y validar cada escenario, y diseñé cada pantalla en paralelo para iOS y Android sobre el design system del banco.',
    en: 'I worked in continuous cycles with product, engineering, backend and QA to uncover and validate every scenario, and designed each screen in parallel for iOS and Android on the bank’s design system.',
  },
  noMetrics: {
    es: 'La nueva Banca Móvil sigue en construcción, así que aún no hay métricas de uso.',
    en: 'The new mobile banking app is still being built, so there are no usage metrics yet.',
  },
  learning: {
    es: 'Validar todas las casuísticas con el equipo completo, de producto a QA, mejora el flujo de trabajo: los escenarios se descubren juntos, en trabajo continuo, y llegan resueltos a desarrollo.',
    en: 'Validating every scenario with the whole team, from product to QA, improves how the team works: scenarios are uncovered together, continuously, and reach development already solved.',
  },
} satisfies Record<string, T>;
