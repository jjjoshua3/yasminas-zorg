import { hero } from "@/data/siteContent";
import { media } from "@/data/media";
import { Button } from "@/components/site/button";
import type { GoTarget } from "@/components/site/header";

export function Hero({ onGo }: { onGo: (target: GoTarget) => void }) {
  return (
    <section className="bg-sky" aria-labelledby="hero-titel">
      <div className="mx-auto grid max-w-6xl items-start gap-10 px-5 py-14 md:px-8 md:py-20 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-7">
          <p className="kicker">{hero.eyebrow}</p>
          <h1 id="hero-titel" className="mt-4 max-w-xl text-4xl text-ink sm:text-5xl">
            {hero.title}
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink">{hero.intro}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Button onClick={() => onGo({ id: "kennismaken", contact: "client" })}>
              {hero.primary}
            </Button>
            <Button tone="line" onClick={() => onGo({ id: "instellingen", audience: "org" })}>
              {hero.secondary}
            </Button>
          </div>
          <p className="mt-8 max-w-md text-base leading-relaxed text-muted">{hero.aside}</p>
        </div>
        <figure className="relative mb-3 lg:col-span-5 lg:mt-8">
          <div className="absolute -bottom-3 -left-3 h-full w-full rounded-[20px] bg-sand" aria-hidden="true" />
          <img
            src={media.hero.src}
            alt={media.hero.alt}
            width={media.hero.width}
            height={media.hero.height}
            fetchPriority="high"
            decoding="async"
            className="relative h-auto w-full rounded-[20px] border border-line object-cover"
          />
          <figcaption className="relative mt-4 text-base text-muted">{media.hero.caption}</figcaption>
        </figure>
      </div>
    </section>
  );
}
