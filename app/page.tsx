import HomePagePl, { metadata as plMetadata } from './pl/page';
import PlLayout from './pl/layout';

// Adres główny pokazuje polską stronę główną (Kate, 2026-12-29). Canonical
// wskazuje /pl, więc Google traktuje oba adresy jak jedną stronę — dlatego
// bez noindex i bez wybierania języka po przeglądarce (Googlebot trafiałby na /en).
// Wyjątek: kto sam wybrał DE albo EN w przełączniku języka, wraca do swojej wersji.
const SAVED_LANGUAGE = `
(function () {
  try {
    var saved = localStorage.getItem('lang');
    if (saved === 'de' || saved === 'en') location.replace('/' + saved);
  } catch (e) {}
})();
`;

export const metadata = plMetadata;

export default function RootPage() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: SAVED_LANGUAGE }} />
      <PlLayout>
        <HomePagePl />
      </PlLayout>
    </>
  );
}
