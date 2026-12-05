import Link from 'next/link';
import { notFound } from 'next/navigation';
import { locales, ui, tr, type Locale } from '@/content/i18n';
import { featured, flowsOf } from '@/content/projects';
import { chapters, type Screen, type ScreenGroup } from '@/content/chapters';

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.flatMap((lang) => chapters.map((c) => ({ lang, slug: c.project, chapter: c.slug })));
}

function Shot({ s, lang }: { s: Screen; lang: Locale }) {
  return (
    <figure className={s.wide ? 'shot wide' : 'shot'}>
      <img src={s.src} alt={tr(s.alt, lang)} loading="lazy" />
      {s.caption && <figcaption>{tr(s.caption, lang)}</figcaption>}
    </figure>
  );
}

function Group({ g, lang }: { g: ScreenGroup; lang: Locale }) {
  return (
    <div className="flow-group">
      <h3>{tr(g.title, lang)}</h3>
      <p>{tr(g.text, lang)}</p>
      <div className="strip" tabIndex={0} aria-label={tr(g.title, lang)}>
        {g.screens.map((s) => (
          <Shot key={s.src} s={s} lang={lang} />
        ))}
      </div>
    </div>
  );
}

export default async function ChapterPage({
  params,
}: {
  params: Promise<{ lang: string; slug: string; chapter: string }>;
}) {
  const { slug, chapter } = await params;
  const lang = (await params).lang as Locale;
  const c = chapters.find((x) => x.project === slug && x.slug === chapter);
  const p = featured.find((x) => x.slug === slug);
  if (!c || !p) notFound();
  const idx = p.chapters.findIndex((x) => x.slug === c.slug);
  const next = p.chapters[idx + 1];
  const flows = flowsOf(p);
  const fIdx = flows.findIndex((x) => x.slug === c.slug);
  const label =
    fIdx >= 0
      ? lang === 'es'
        ? `Flujo ${fIdx + 1} de ${flows.length}`
        : `Flow ${fIdx + 1} of ${flows.length}`
      : tr(ui.case.systemTitle, lang);
  const L = ui.chapter;

  return (
    <article className="chapter">
      <Link href={`/${lang}/work/${p.slug}/`} className="back">
        {p.name}
      </Link>

      <header className="chapter-hero">
        <p className="chapter-count">
          {label}
        </p>
        <h1>{tr(c.title, lang)}</h1>
        <p className="tldr">{tr(c.tldr, lang)}</p>
      </header>

      <div className={c.heroWide ? 'hero-shots wide' : 'hero-shots'} aria-hidden="true">
        {c.hero.map((src) => (
          <img key={src} src={src} alt="" />
        ))}
      </div>

      <dl className="spec">
        <div>
          <dt>{tr(ui.case.client, lang)}</dt>
          <dd>{tr(p.client, lang)}</dd>
        </div>
        <div>
          <dt>{tr(ui.case.platforms, lang)}</dt>
          <dd>{tr(p.platforms, lang)}</dd>
        </div>
        <div>
          <dt>{tr(ui.case.role, lang)}</dt>
          <dd>{tr(p.role, lang)}</dd>
        </div>
        <div>
          <dt>{tr(ui.case.period, lang)}</dt>
          <dd>{tr(p.period, lang)}</dd>
        </div>
      </dl>

      <div className="prose-grid">
        <section>
          <h2>{tr(L.context, lang)}</h2>
          {c.context.map((t, i) => (
            <p key={i}>{tr(t, lang)}</p>
          ))}
        </section>
        <section>
          <h2>{tr(L.problem, lang)}</h2>
          <p className="problem">{tr(c.problem, lang)}</p>
        </section>
        <section>
          <h2>{tr(L.role, lang)}</h2>
          {c.role.map((t, i) => (
            <p key={i}>{tr(t, lang)}</p>
          ))}
        </section>
        <section>
          <h2>{tr(L.process, lang)}</h2>
          {c.process.map((t, i) => (
            <p key={i}>{tr(t, lang)}</p>
          ))}
        </section>
      </div>

      <section className="decisions">
        <h2>{tr(L.decisions, lang)}</h2>
        <div className="decision-grid">
          {c.decisions.map((d) => (
            <div key={d.title.en} className="decision">
              <h3>{tr(d.title, lang)}</h3>
              <p>{tr(d.text, lang)}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="flow">
        <h2>{tr(L.flow, lang)}</h2>
        {c.flow.map((g) => (
          <Group key={g.title.en} g={g} lang={lang} />
        ))}
        {c.edge && <Group g={c.edge} lang={lang} />}
      </section>

      {c.platforms && (
      <section className="platforms">
        <h2>{tr(c.platformsTitle ?? L.platforms, lang)}</h2>
        <p>{tr(c.platforms.text, lang)}</p>
        <div className="pairs">
          {c.platforms.pairs.map(([a, b]) => (
            <div key={a.src} className="pair">
              <Shot s={a} lang={lang} />
              <Shot s={b} lang={lang} />
            </div>
          ))}
        </div>
      </section>
      )}

      <div className="prose-grid">
        <section>
          <h2>{tr(L.outcome, lang)}</h2>
          {c.outcome.map((t, i) => (
            <p key={i}>{tr(t, lang)}</p>
          ))}
        </section>
        <section>
          <h2>{tr(L.learnings, lang)}</h2>
          {c.learnings.map((t, i) => (
            <p key={i}>{tr(t, lang)}</p>
          ))}
        </section>
      </div>

      {next && (
        <nav className="next" aria-label={tr(L.next, lang)}>
          <span>{tr(L.next, lang)}</span>
          <Link href={`/${lang}/work/${p.slug}/${next.slug}/`}>
            <strong>{tr(next.title, lang)}</strong>
          </Link>
        </nav>
      )}
    </article>
  );
}
