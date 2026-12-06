// Blok <script type="application/ld+json">; `<` zamieniamy na <, żeby tekst
// z danych (np. tytuł z „</script>”) nie mógł zamknąć skryptu.
export default function JsonLd({ data }: { data: object | object[] }) {
  const json = JSON.stringify(data).replace(/</g, '\\u003c');
  // eslint-disable-next-line react/no-danger
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
