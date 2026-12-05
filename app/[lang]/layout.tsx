import type { Metadata } from 'next';
import Link from 'next/link';
import { locales, ui, tr, type Locale } from '@/content/i18n';
import LangSwitch from './LangSwitch';
import '../globals.css';

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const lang = (await params).lang as Locale;
  return {
    title: `Sebastian Hernández · ${lang === 'es' ? 'Senior Product Designer' : 'Senior Product Designer'}`,
    description: tr(ui.hero.statement, lang),
    metadataBase: new URL('https://sebas162.github.io'),
    alternates: { canonical: `/${lang}/`, languages: { es: '/es/', en: '/en/' } },
    openGraph: {
      type: 'website',
      url: `/${lang}/`,
      siteName: 'Sebastian Hernández',
      title: 'Sebastian Hernández · Senior Product Designer',
      description: tr(ui.hero.statement, lang),
      locale: lang === 'es' ? 'es_MX' : 'en_US',
      images: [{ url: `/og-${lang}.png`, width: 1200, height: 630, alt: 'Sebastian Hernández · Senior Product Designer' }],
    },
    twitter: { card: 'summary_large_image', images: [`/og-${lang}.png`] },
  };
}

export default async function LangLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const lang = (await params).lang as Locale;
  return (
    <html lang={lang}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Schibsted+Grotesk:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <a className="skip" href="#main">
          {lang === 'es' ? 'Saltar al contenido' : 'Skip to content'}
        </a>
        <header className="site-header">
          <Link href={`/${lang}/`} className="wordmark">
            Sebastian Hernández
          </Link>
          <nav aria-label={lang === 'es' ? 'Principal' : 'Main'}>
            <Link href={`/${lang}/#work`}>{tr(ui.nav.work, lang)}</Link>
            <Link href={`/${lang}/#about`}>{tr(ui.nav.about, lang)}</Link>
            <Link href={`/${lang}/#contact`}>{tr(ui.nav.contact, lang)}</Link>
            <a className="cv-link" href={tr(ui.cvFile, lang)} download>
              {tr(ui.nav.cv, lang)}
            </a>
            <LangSwitch lang={lang} label={tr(ui.switchTo, lang)} />
          </nav>
        </header>
        <main id="main">{children}</main>
        <footer className="site-footer">
          <p>{tr(ui.footer, lang)}</p>
        </footer>
      </body>
    </html>
  );
}
