import { story } from "@/data/siteContent";

export function Story() {
  return (
    <section className="bg-sand" aria-label="Kort verhaal">
      <div className="mx-auto max-w-2xl px-5 py-16 md:px-8 md:py-24">
        <p className="font-serif text-3xl font-semibold leading-snug text-heading md:text-4xl">{story.lead}</p>
        <div className="mt-8 space-y-5">
          {story.paragraphs.map((paragraph) => (
            <p key={paragraph} className="text-lg leading-relaxed text-ink">
              {paragraph}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
