export const locales = ['es', 'en'] as const;
export type Locale = (typeof locales)[number];

export type T = { es: string; en: string };

export const tr = (value: T, lang: Locale) => value[lang];

export const ui = {
  nav: {
    work: { es: 'Casos', en: 'Work' },
    about: { es: 'Sobre mí', en: 'About' },
    cv: { es: 'Descargar CV', en: 'Download resume' },
    contact: { es: 'Contacto', en: 'Contact' },
  },
  cvFile: { es: '/cv/Sebastian_Hernandez_CV_ES.pdf', en: '/cv/Sebastian_Hernandez_CV_EN.pdf' },
  switchTo: { es: 'English', en: 'Español' },
  hero: {
    name: { es: 'Sebastian Hernández', en: 'Sebastian Hernández' },
    role: {
      es: 'Senior Product Designer',
      en: 'Senior Product Designer',
    },
    statement: {
      es: 'Diseño productos de banca y aviación de punta a punta: del primer mapa de flujo al último estado de error.',
      en: 'I design banking and travel products end to end, from the first flow map to the last error state.',
    },
  },
  facts: [
    { es: '8 años diseñando producto digital', en: '8 years designing digital products' },
    { es: 'Banca, aviación, salud, industria y SaaS', en: 'Banking, aviation, health, industry and SaaS' },
    { es: 'iOS, Android, tablet y web', en: 'iOS, Android, tablet and web' },
    { es: 'Design systems y productos con IA', en: 'Design systems and AI products' },
  ],
  featured: { es: 'Casos principales', en: 'Featured work' },
  more: { es: 'Más proyectos', en: 'More projects' },
  chapters: { es: 'capítulos', en: 'chapters' },
  flows: { es: 'flujos', en: 'flows' },
  plusSystem: { es: 'más arquitectura y design system en todos', en: 'plus architecture and design system across all' },
  readCase: { es: 'Ver el caso', en: 'View case study' },
  inProgress: { es: 'En construcción', en: 'In progress' },
  contactTitle: {
    es: '¿Construimos algo juntos?',
    en: 'Want to build something together?',
  },
  contactBody: {
    es: 'Disponible para roles de producto remotos, en cualquier país.',
    en: 'Open to remote product roles, anywhere.',
  },
  footer: { es: 'Diseñado y construido por Sebastian Hernández.', en: 'Designed and built by Sebastian Hernández.' },
  case: {
    client: { es: 'Cliente', en: 'Client' },
    period: { es: 'Periodo', en: 'Period' },
    platforms: { es: 'Plataformas', en: 'Platforms' },
    role: { es: 'Mi rol', en: 'My role' },
    summary: { es: 'En resumen', en: 'At a glance' },
    chaptersTitle: { es: 'Flujos que diseñé', en: 'Flows I designed' },
    systemTitle: { es: 'En todos los flujos', en: 'Across every flow' },
    systemText: {
      es: 'La arquitectura de navegación y el design system no fueron una etapa al final: los construí flujo a flujo, en cada pantalla que diseñé.',
      en: 'The navigation architecture and the design system weren’t a final phase: I built them flow by flow, in every screen I designed.',
    },
    back: { es: 'Volver a casos', en: 'Back to work' },
    readChapter: { es: 'Ver capítulo', en: 'Read chapter' },
  },
  chapter: {
    context: { es: 'Contexto', en: 'Context' },
    problem: { es: 'El problema', en: 'The problem' },
    role: { es: 'Mi rol', en: 'My role' },
    process: { es: 'Proceso', en: 'Process' },
    decisions: { es: 'Decisiones clave', en: 'Key decisions' },
    flow: { es: 'El flujo completo', en: 'The complete flow' },
    platforms: { es: 'iOS y Android', en: 'iOS and Android' },
    outcome: { es: 'Resultado', en: 'Outcome' },
    learnings: { es: 'Aprendizajes', en: 'What I learned' },
    next: { es: 'Siguiente capítulo', en: 'Next chapter' },
  },
} satisfies Record<string, unknown>;
