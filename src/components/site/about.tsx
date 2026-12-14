import { about } from "@/data/siteContent";
import { media } from "@/data/media";

export function About() {
  return (
    <section id="over" className="scroll-mt-24 bg-paper" aria-labelledby="over-titel">
      <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-16">
          <figure className="relative mb-3 lg:col-span-5">
            <div className="absolute -bottom-3 -right-3 h-full w-full rounded-[20px] bg-blush" aria-hidden="true" />
            <img
              src={media.portrait.src}
              alt={media.portrait.alt}
              width={media.portrait.width}
              height={media.portrait.height}
              loading="lazy"
              decoding="async"
              className="relative aspect-[4/5] w-full rounded-[20px] border border-line object-cover"
            />
            <figcaption className="relative mt-4 text-base text-muted">{media.portrait.caption}</figcaption>
          </figure>
          <div className="lg:col-span-7">
            <p className="kicker">{about.eyebrow}</p>
            <h2 id="over-titel" className="mt-3 text-4xl text-ink sm:text-5xl">
              {about.name}
            </h2>
            <p className="mt-3 text-base text-muted">{about.role}</p>
            <div className="mt-6 space-y-4">
              {about.paragraphs.map((paragraph) => (
                <p key={paragraph} className="max-w-xl text-base text-ink">
                  {paragraph}
                </p>
              ))}
            </div>
            <blockquote className="mt-8 border-l-4 border-berry pl-5">
              <p className="max-w-xl font-serif text-2xl font-bold leading-snug text-berry">
                {about.quote}
              </p>
              <footer className="mt-3 text-sm text-muted">{about.name}</footer>
            </blockquote>
            <p className="mt-8 max-w-xl border-t border-line pt-6 font-serif text-xl leading-snug text-ink">
              {about.close}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
