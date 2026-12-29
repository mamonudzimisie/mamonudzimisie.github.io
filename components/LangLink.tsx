'use client';

import Link from 'next/link';
import type { ComponentProps } from 'react';
import type { SiteLang } from '@/lib/catalog-i18n';

// Zapamiętany wybór języka działa na adresie głównym (app/page.tsx):
// kto wybrał DE albo EN, trafia stamtąd od razu do swojej wersji.
export function rememberLang(lang: string) {
  try {
    localStorage.setItem('lang', lang);
  } catch {
    // tryb prywatny / zablokowane dane strony — trudno
  }
}

type Props = Omit<ComponentProps<typeof Link>, 'href' | 'hrefLang' | 'onClick'> & { lang: SiteLang };

// Link do wersji językowej, który zapamiętuje wybór.
export default function LangLink({ lang, ...props }: Props) {
  return <Link {...props} href={`/${lang}`} hrefLang={lang} onClick={() => rememberLang(lang)} />;
}
