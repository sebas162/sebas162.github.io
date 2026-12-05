import Link from 'next/link';
import { ui, tr, type Locale } from '@/content/i18n';
import { featured, flowsOf, systemOf } from '@/content/projects';
import { shortProjects } from '@/content/short';
import Route from './Route';

export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const lang = (await params).lang as Locale;
  return (
    <>
      <section className="hero">
        <p className="hero-role">{tr(ui.hero.role, lang)}</p>
        <h1>{tr(ui.hero.statement, lang)}</h1>
        <ul className="facts">
          {ui.facts.map((f) => (
            <li key={f.en}>{tr(f, lang)}</li>
          ))}
        </ul>
      </section>

      <section id="work" className="work" aria-labelledby="work-title">
        <h2 id="work-title">{tr(ui.featured, lang)}</h2>
        <div className="cases">
          {featured.map((p) => (
            <article key={p.slug} className="case-card">
              <div className="case-head">
                <h3>
                  <Link href={`/${lang}/work/${p.slug}/`}>{p.name}</Link>
                </h3>
                <p className="case-meta">
                  {tr(p.period, lang)}, {tr(p.platforms, lang)}
                </p>
              </div>
              <p className="case-title">{tr(p.title, lang)}</p>
              <p className="case-summary">{tr(p.summary, lang)}</p>
              <Route chapters={flowsOf(p)} lang={lang} />
              <p className="case-foot">
                {flowsOf(p).length > 0 && (
                  <span>
                    {flowsOf(p).length} {tr(ui.flows, lang)}
                    {systemOf(p).length > 0 &&
                      `, ${lang === 'es' ? 'más' : 'plus'} ${systemOf(p)
                        .map((c) => tr(c.title, lang).toLowerCase())
                        .join(', ')} ${lang === 'es' ? 'en todos' : 'across all'}`}
                  </span>
                )}
                {!p.ready && <span className="badge">{tr(ui.inProgress, lang)}</span>}
              </p>
            </article>
          ))}
        </div>

        <h2 className="more-title">{tr(ui.more, lang)}</h2>
        <ul className="more">
          {shortProjects.map((m) => (
            <li key={m.slug}>
              <Link href={`/${lang}/projects/${m.slug}/`} className="more-name">
                {m.name}
              </Link>
              <span className="more-line">
                {tr(m.title, lang)}, {m.year}
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section id="about" className="about" aria-labelledby="about-title">
        <h2 id="about-title">{tr(ui.nav.about, lang)}</h2>
        <div className="about-body">
          {lang === 'es' ? (
            <>
              <p>
                Soy Senior Product Designer con 8 años de experiencia. Diseño productos digitales complejos de punta a
                punta en banca, aviación, industria y salud: desde el primer mapa de flujo hasta el último estado de
                error, en iOS, Android y web.
              </p>
              <p>
                Trabajo de cerca con producto, desarrollo, QA y negocio. Construyo la arquitectura y el design system
                dentro de cada flujo, no al final. Hoy diseño para la banca móvil de Compartamos y para Aeroméxico, con
                equipos remotos en México y Estados Unidos.
              </p>
            </>
          ) : (
            <>
              <p>
                I’m a Senior Product Designer with 8 years of experience. I design complex digital products end to end
                in banking, aviation, industry and health: from the first flow map to the last error state, across iOS,
                Android and web.
              </p>
              <p>
                I work closely with product, engineering, QA and business. I build the architecture and the design
                system inside every flow, not at the end. Today I design for Compartamos’ mobile banking app and for
                Aeroméxico, with remote teams in Mexico and the United States.
              </p>
            </>
          )}
        </div>
      </section>

      <section id="contact" className="contact" aria-labelledby="contact-title">
        <h2 id="contact-title">{tr(ui.contactTitle, lang)}</h2>
        <p>{tr(ui.contactBody, lang)}</p>
        <a className="cv-button" href={tr(ui.cvFile, lang)} download>
          {tr(ui.nav.cv, lang)} (PDF)
        </a>
        <ul className="contact-links">
          <li>
            <a href="mailto:Juan.h.s@hotmail.com">Juan.h.s@hotmail.com</a>
          </li>
          <li>
            <a href="https://www.linkedin.com/in/juan-sebasti%C3%A1n-hern%C3%A1ndez-serna/">LinkedIn</a>
          </li>
        </ul>
      </section>
    </>
  );
}
