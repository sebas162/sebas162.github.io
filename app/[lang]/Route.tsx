import type { Chapter } from '@/content/projects';
import { tr, type Locale } from '@/content/i18n';

/** Línea de ruta: cada capítulo de un caso es una estación sobre una misma línea. */
export default function Route({ chapters, lang }: { chapters: Chapter[]; lang: Locale }) {
  if (!chapters.length) return null;
  return (
    <ol className="route" aria-label={lang === 'es' ? 'Capítulos del caso' : 'Case chapters'}>
      {chapters.map((c) => (
        <li key={c.slug}>
          <span className="stop" aria-hidden="true" />
          <span className="stop-name">{tr(c.title, lang)}</span>
        </li>
      ))}
    </ol>
  );
}
