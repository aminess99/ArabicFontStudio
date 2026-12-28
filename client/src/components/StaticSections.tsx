import type { LocalizedStaticSection } from "@/lib/localizedPagesContent";

export function StaticSections({ sections }: { sections: LocalizedStaticSection[] }) {
  return (
    <div className="space-y-10">
      {sections.map((section) => (
        <section key={section.heading}>
          <h2 className="mb-3 text-2xl font-semibold">{section.heading}</h2>
          {(section.paragraphs ?? section.body ?? []).map((paragraph) => (
            <p key={paragraph} className="mb-3 leading-loose text-muted-foreground">{paragraph}</p>
          ))}
          {section.items && (
            <ul className="list-disc space-y-2 ps-6 leading-relaxed text-muted-foreground">
              {section.items.map((item) => <li key={item}>{item}</li>)}
            </ul>
          )}
        </section>
      ))}
    </div>
  );
}
