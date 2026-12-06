import type { Metadata } from 'next';

// Google ucina tytuł w wynikach po ok. 60 znakach. Szablon z layoutu dokleja
// „ | ZALKA BOOKS” (15 znaków), więc dodajemy go tylko wtedy, gdy całość się
// zmieści; dłuższy tytuł idzie bez nazwy wydawnictwa, żeby ucięta nie została
// najważniejsza fraza. Sam tytuł powinien i tak mieścić się w 60 znakach —
// pilnuje tego scripts/check-titles.js po zbudowaniu.
const SUFFIX_LENGTH = ' | ZALKA BOOKS'.length;
export const TITLE_LIMIT = 60;

export function pageTitle(title: string): Metadata['title'] {
  return title.length + SUFFIX_LENGTH <= TITLE_LIMIT ? title : { absolute: title };
}
