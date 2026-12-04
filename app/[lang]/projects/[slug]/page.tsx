import Link from 'next/link';
import { notFound } from 'next/navigation';
import { locales, ui, tr, type Locale } from '@/content/i18n';
import { shortProjects } from '@/content/short';

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.flatMap((lang) => shortProjects.map((p) => ({ lang, slug: p.slug })));
}

export default async function ShortProjectPage({ params }: { params: Promise<{ lang: string; slug: string }> }) {
  const { slug } = await params;
  const lang = (await params).lang as Locale;
  const p = shortProjects.find((x) => x.slug === slug);
  if (!p) notFound();
  const idx = shortProjects.indexOf(p);
  const next = shortProjects[(idx + 1) % shortProjects.length];
  const es = lang === 'es';
  return (
    <article className="case short">
      <Link href={`/${lang}/#work`} className="back">
        {tr(ui.case.back, lang)}
      </Link>
      <header className="case-hero">
        <h1>{p.name}</h1>
        <p className="case-lede">{tr(p.title, lang)}</p>
      </header>

      <dl className="spec">
        <div>
          <dt>{es ? 'Tipo' : 'Type'}</dt>
          <dd>{tr(p.kind, lang)}</dd>
        </div>
        <div>
          <dt>{es ? 'Año' : 'Year'}</dt>
          <dd>{p.year}</dd>
        </div>
        <div>
          <dt>{tr(ui.case.platforms, lang)}</dt>
          <dd>{tr(p.platforms, lang)}</dd>
        </div>
        <div>
          <dt>{es ? 'Herramientas' : 'Tools'}</dt>
          <dd>{p.tools}</dd>
        </div>
      </dl>

      <div className="prose-grid">
        <section>
          <h2>{tr(ui.case.summary, lang)}</h2>
          {p.summary.map((t, i) => (
            <p key={i}>{tr(t, lang)}</p>
          ))}
        </section>
        <section>
          <h2>{es ? 'Lo más destacado' : 'Highlights'}</h2>
          <ul className="highlights">
            {p.highlights.map((h, i) => (
              <li key={i}>{tr(h, lang)}</li>
            ))}
          </ul>
        </section>
      </div>

      <section className="boards" aria-label={es ? 'Presentación del proyecto' : 'Project presentation'}>
        {p.boards.flatMap((b) =>
          Array.from({ length: b.count }, (_, i) => {
            const src = `/work/behance/${b.folder}/${String(i + 1).padStart(2, '0')}.webp`;
            return <img key={src} src={src} alt={`${p.name} ${i + 1}`} loading="lazy" />;
          })
        )}
        {!es && <p className="boards-note">Presentation boards are in Spanish.</p>}
      </section>

      <nav className="next" aria-label={es ? 'Siguiente proyecto' : 'Next project'}>
        <span>{es ? 'Siguiente proyecto' : 'Next project'}</span>
        <Link href={`/${lang}/projects/${next.slug}/`}>
          <strong>{next.name}</strong>
        </Link>
      </nav>
    </article>
  );
}
