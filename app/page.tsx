import HomePagePl, { metadata as plMetadata } from './pl/page';
import PlLayout from './pl/layout';
import LangHint from '@/components/LangHint';

// Adres główny pokazuje polską stronę główną (Kate, 2026-12-29). Canonical
// wskazuje /pl, więc Google traktuje oba adresy jak jedną stronę — dlatego
// bez noindex i bez wybierania języka po przeglądarce (Googlebot trafiałby na /en).
// Wyjątek: kto sam wybrał DE albo EN, wraca do swojej wersji. Kto nic nie wybrał,
// a w przeglądarce nie ma polskiego, widzi pasek z linkiem do /de albo /en.
const LANGUAGE_SCRIPT = `
(function () {
  var saved = null;
  try { saved = localStorage.getItem('lang'); } catch (e) {}
  if (saved === 'de' || saved === 'en') { location.replace('/' + saved); return; }
  if (saved === 'pl') return;
  var prefs = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || 'pl'];
  var codes = Array.prototype.map.call(prefs, function (p) { return String(p).toLowerCase().slice(0, 2); });
  if (codes.indexOf('pl') !== -1) return;
  var hint = codes.filter(function (c) { return c === 'de' || c === 'en'; })[0] || 'en';
  document.documentElement.setAttribute('data-lang-hint', hint);
})();
`;

export const metadata = plMetadata;

export default function RootPage() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: LANGUAGE_SCRIPT }} />
      <LangHint />
      <PlLayout>
        <HomePagePl />
      </PlLayout>
    </>
  );
}
