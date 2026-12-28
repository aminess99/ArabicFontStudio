// Step-by-step box shown above the font list on collections made for one app.
export function CollectionGuide({ guide }: { guide: { heading: string; steps: string[]; note?: string } }) {
  return (
    <section className="mb-4 rounded-lg border p-4 md:p-5">
      <h2 className="text-lg md:text-xl font-bold mb-3">{guide.heading}</h2>
      <ol className="list-decimal space-y-2 ps-5 text-sm md:text-base leading-relaxed">
        {guide.steps.map((step) => <li key={step}>{step}</li>)}
      </ol>
      {guide.note && <p className="mt-3 text-xs md:text-sm text-muted-foreground">{guide.note}</p>}
    </section>
  );
}
