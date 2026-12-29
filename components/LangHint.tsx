import LangLink from './LangLink';

// Pasek na adresie głównym dla osób z przeglądarką w innym języku niż polski:
// w książkach DE i EN wydrukowany jest sam adres zalkabooks.com. Oba teksty są
// w HTML-u ukryte, a skrypt z app/page.tsx ustawia data-lang-hint na <html>,
// zanim przeglądarka cokolwiek narysuje, więc strona nie „przeskakuje”.
// Widoczność: reguły .lang-hint-* w globals.css.
const HINTS = [
  { lang: 'de', text: 'Diese Seite gibt es auch auf Deutsch' },
  { lang: 'en', text: 'This site is also available in English' },
] as const;

export default function LangHint() {
  return (
    <>
      {HINTS.map(({ lang, text }) => (
        <div key={lang} lang={lang} className={`lang-hint-${lang} bg-navy text-center`}>
          <LangLink lang={lang} className="block px-4 py-3 text-base font-semibold text-white underline underline-offset-4">
            {text} <span aria-hidden="true">→</span>
          </LangLink>
        </div>
      ))}
    </>
  );
}
