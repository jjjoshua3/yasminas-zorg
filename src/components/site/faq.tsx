import * as Accordion from "@radix-ui/react-accordion";
import { Plus } from "lucide-react";
import { faq } from "@/data/siteContent";

export function Faq() {
  return (
    <section id="vragen" className="scroll-mt-24 bg-sand" aria-labelledby="vragen-titel">
      <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
        <p className="kicker">{faq.eyebrow}</p>
        <h2 id="vragen-titel" className="mt-3 max-w-xl text-4xl text-ink sm:text-5xl">
          {faq.title}
        </h2>
        <Accordion.Root type="single" collapsible className="mt-10 border-t border-line">
          {faq.items.map((item, index) => (
            <Accordion.Item key={item.q} value={`vraag-${index}`} className="border-b border-line">
              <Accordion.Header>
                <Accordion.Trigger className="group flex min-h-14 w-full items-center justify-between gap-6 py-4 text-left">
                  <span className="font-serif text-xl font-bold text-ink md:text-2xl">{item.q}</span>
                  <Plus
                    strokeWidth={1.5}
                    aria-hidden="true"
                    className="size-5 shrink-0 text-sage transition-transform duration-200 group-data-[state=open]:rotate-45"
                  />
                </Accordion.Trigger>
              </Accordion.Header>
              <Accordion.Content className="overflow-hidden">
                <p className="max-w-2xl pb-6 text-base text-muted">{item.a}</p>
              </Accordion.Content>
            </Accordion.Item>
          ))}
        </Accordion.Root>
      </div>
    </section>
  );
}
