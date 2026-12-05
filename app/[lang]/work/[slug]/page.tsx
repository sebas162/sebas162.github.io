import Link from 'next/link';
import { notFound } from 'next/navigation';
import { locales, ui, tr, type Locale } from '@/content/i18n';
import { featured, flowsOf, systemOf } from '@/content/projects';
import Route from '../../Route';
import { chapters } from '@/content/chapters';

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.flatMap((lang) => featured.map((p) => ({ lang, slug: p.slug })));
}

export default async function CasePage({ params }: { params: Promise<{ lang: string; slug: string }> }) {
  const { slug } = await params; const lang = (await params).lang as Locale;
  const p = featured.find((x) => x.slug === slug);
  if (!p) notFound();
  return (
    <article className="case">
      <Link href={`/${lang}/#work`} className="back">
        {tr(ui.case.back, lang)}
      </Link>
      <header className="case-hero">
        <h1>{p.name}</h1>
        <p className="case-lede">{tr(p.title, lang)}</p>
      </header>

      {p.hero && (
        <div className={p.heroWide ? 'hero-shots wide' : 'hero-shots'} aria-hidden="true">
          {p.hero.map((src) => (
            <img key={src} src={src} alt="" />
          ))}
        </div>
      )}

      <dl className="spec">
        <div>
          <dt>{tr(ui.case.client, lang)}</dt>
          <dd>{tr(p.client, lang)}</dd>
        </div>
        <div>
          <dt>{tr(ui.case.period, lang)}</dt>
          <dd>{tr(p.period, lang)}</dd>
        </div>
        <div>
          <dt>{tr(ui.case.platforms, lang)}</dt>
          <dd>{tr(p.platforms, lang)}</dd>
        </div>
        <div>
          <dt>{tr(ui.case.role, lang)}</dt>
          <dd>{tr(p.role, lang)}</dd>
        </div>
      </dl>

      <section className="case-section">
        <h2>{tr(ui.case.summary, lang)}</h2>
        <p>{tr(p.summary, lang)}</p>
      </section>

      {systemOf(p).length > 0 && (
        <section className="case-section">
          <h2>{tr(ui.case.systemTitle, lang)}</h2>
          <p>{tr(p.systemText ?? ui.case.systemText, lang)}</p>
          <div className="system-cards">
            {systemOf(p).map((c) => (
              <Link key={c.slug} href={`/${lang}/work/${p.slug}/${c.slug}/`} className="system-card">
                <h3>{tr(c.title, lang)}</h3>
                <p>{tr(c.line, lang)}</p>
              </Link>
            ))}
          </div>
        </section>
      )}

      {flowsOf(p).length > 0 && (
        <section className="case-section">
          <h2>{tr(ui.case.chaptersTitle, lang)}</h2>
          <Route chapters={flowsOf(p)} lang={lang} />
          <ul className="chapter-list">
            {flowsOf(p).map((c) => (
              <li key={c.slug}>
                <h3>
                  {chapters.some((x) => x.project === p.slug && x.slug === c.slug) ? (
                    <Link href={`/${lang}/work/${p.slug}/${c.slug}/`}>{tr(c.title, lang)}</Link>
                  ) : (
                    tr(c.title, lang)
                  )}
                </h3>
                <p>{tr(c.line, lang)}</p>
              </li>
            ))}
          </ul>
        </section>
      )}

      {!p.ready && (
        <p className="wip">
          {lang === 'es'
            ? 'Este caso está en construcción: pronto con el flujo completo, decisiones y pantallas.'
            : 'This case study is in progress: the full flow, decisions and screens are coming soon.'}
        </p>
      )}
    </article>
  );
}
