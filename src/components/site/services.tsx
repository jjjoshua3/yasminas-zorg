import { services } from "@/data/siteContent";

export function Services() {
  return (
    <section id="zorgaanbod" className="scroll-mt-24 bg-blush" aria-labelledby="zorgaanbod-titel">
      <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
        <p className="kicker">{services.eyebrow}</p>
        <h2 id="zorgaanbod-titel" className="mt-3 max-w-xl text-4xl text-ink sm:text-5xl">
          {services.title}
        </h2>
        <p className="mt-4 max-w-2xl text-lg text-muted">{services.lede}</p>
        <ol className="mt-12 border-t border-white/70">
          {services.items.map((item, index) => (
            <li
              key={item.number}
              className="grid gap-3 border-b border-white/70 py-8 md:grid-cols-[4.5rem_1fr] md:gap-8 md:py-10"
            >
              <span
                className={`flex size-12 items-center justify-center rounded-full font-sans text-lg font-bold text-ink ${
                  ["bg-leaf", "bg-sun", "bg-orange", "bg-sand"][index] ?? "bg-sand"
                }`}
              >
                {item.number}
              </span>
              <div>
                <h3 className="text-2xl text-ink md:text-3xl">{item.title}</h3>
                <p className="mt-3 max-w-2xl text-base text-muted">{item.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
