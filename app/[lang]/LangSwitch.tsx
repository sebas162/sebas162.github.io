'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function LangSwitch({ lang, label }: { lang: 'es' | 'en'; label: string }) {
  const other = lang === 'es' ? 'en' : 'es';
  const path = usePathname() || `/${lang}/`;
  const target = path.replace(/^\/(es|en)(?=\/|$)/, `/${other}`);
  return (
    <Link href={target} hrefLang={other} className="lang">
      {label}
    </Link>
  );
}
