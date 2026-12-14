import type { KeyboardEvent } from "react";
import { approach, business, type Audience } from "@/data/siteContent";
import { Button } from "@/components/site/button";
import type { GoTarget } from "@/components/site/header";

export function Approach({
  audience,
  onAudience,
  onGo,
}: {
  audience: Audience;
  onAudience: (audience: Audience) => void;
  onGo: (target: GoTarget) => void;
}) {
  return (
    <section id="werkwijze" className="scroll-mt-24 bg-sky" aria-labelledby="werkwijze-titel">
      <div id="instellingen" className="scroll-mt-24" />
      <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
        <p className="kicker">{approach.eyebrow}</p>
        <h2 id="werkwijze-titel" className="mt-3 max-w-2xl text-4xl text-ink sm:text-5xl">
          {approach.title}
        </h2>
        <p className="mt-4 max-w-2xl text-lg text-muted">{approach.lede}</p>

        <TabList audience={audience} onAudience={onAudience} />

        <div
          role="tabpanel"
          id="panel-client"
          aria-labelledby="tab-client"
          hidden={audience !== "client"}
          className="mt-10"
        >
          <ClientPanel />
        </div>
        <div
          role="tabpanel"
          id="panel-org"
          aria-labelledby="tab-org"
          hidden={audience !== "org"}
          className="mt-10"
        >
          <OrgPanel onGo={onGo} />
        </div>
      </div>
    </section>
  );
}

function TabList({
  audience,
  onAudience,
}: {
  audience: Audience;
  onAudience: (audience: Audience) => void;
}) {
  const tabs: { id: Audience; label: string }[] = [
    { id: "client", label: approach.clientTab },
    { id: "org", label: approach.orgTab },
  ];

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    onAudience(audience === "client" ? "org" : "client");
  }

  return (
    <div
      role="tablist"
      aria-label="Voor wie is deze uitleg"
      onKeyDown={onKeyDown}
      className="mt-10 flex flex-col border-b border-line sm:flex-row sm:gap-8"
    >
      {tabs.map((tab) => {
        const selected = audience === tab.id;
        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            id={`tab-${tab.id}`}
            aria-selected={selected}
            aria-controls={`panel-${tab.id}`}
            tabIndex={selected ? 0 : -1}
            onClick={() => onAudience(tab.id)}
            className={`min-h-11 border-b-2 px-1 py-3 text-left text-base transition-colors duration-200 ${
              selected ? "border-sage text-ink" : "border-transparent text-muted hover:text-ink"
            }`}
          >
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}

function ClientPanel() {
  return (
    <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
      <ol>
        {approach.steps.map((step, index) => (
          <li key={step.n} className="grid grid-cols-[3rem_1fr] gap-4">
            <div className="flex flex-col items-center">
              <span
                className={`flex size-10 items-center justify-center rounded-full text-base font-bold text-black ${
                  ["bg-leaf", "bg-sun", "bg-orange"][index]
                }`}
              >
                {step.n}
              </span>
              {index < approach.steps.length - 1 ? (
                <span className="mt-3 w-px flex-1 bg-line" aria-hidden="true" />
              ) : null}
            </div>
            <div className={index < approach.steps.length - 1 ? "pb-8" : ""}>
              <h3 className="text-2xl text-ink">{step.title}</h3>
              <p className="mt-2 max-w-xl text-base text-muted">{step.text}</p>
            </div>
          </li>
        ))}
      </ol>
      <aside className="rounded-[20px] bg-sand p-6 md:p-8">
        <h3 className="text-2xl text-ink">{approach.funding.title}</h3>
        <p className="mt-3 text-base text-muted">{approach.funding.text}</p>
        <dl className="mt-6 border-t border-line">
          {approach.funding.routes.map((route) => (
            <div key={route.title} className="border-b border-line py-4">
              <dt className="font-medium text-ink">{route.title}</dt>
              <dd className="mt-1 text-base text-muted">{route.text}</dd>
            </div>
          ))}
        </dl>
      </aside>
    </div>
  );
}

function OrgPanel({ onGo }: { onGo: (target: GoTarget) => void }) {
  const visible = business.credentials.filter((item) => item.visible);

  return (
    <div className="grid gap-12 lg:grid-cols-2 lg:items-start">
      <div>
        <p className="max-w-xl text-base text-ink">{approach.org.intro}</p>
        <h3 className="mt-8 text-2xl text-ink">{approach.org.regionLabel}</h3>
        <p className="mt-2 text-base text-muted">{approach.org.region}</p>
        <h3 className="mt-8 text-2xl text-ink">{approach.org.servicesLabel}</h3>
        <ul className="mt-3 border-t border-line">
          {approach.org.services.map((item) => (
            <li key={item} className="border-b border-line py-3 text-base text-ink">
              {item}
            </li>
          ))}
        </ul>
        <Button className="mt-8" onClick={() => onGo({ id: "kennismaken", contact: "org" })}>
          {approach.org.cta}
        </Button>
        <p className="mt-3 text-sm text-muted">{approach.org.note}</p>
      </div>
      <aside className="rounded-[20px] bg-sand p-6 md:p-8">
        <h3 className="text-2xl text-ink">{business.title}</h3>
        <dl className="mt-4">
          {business.rows.map((row) => (
            <div key={row.label} className="grid gap-1 border-b border-line py-3 sm:grid-cols-[9rem_1fr]">
              <dt className="text-sm text-muted">{row.label}</dt>
              <dd className="text-base text-ink tabular-nums">{row.value}</dd>
            </div>
          ))}
          {visible.map((item) => (
            <div key={item.id} className="grid gap-1 border-b border-line py-3 sm:grid-cols-[9rem_1fr]">
              <dt className="text-sm text-muted">{item.label}</dt>
              <dd className="text-base text-ink">{item.detail || "Aanwezig"}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-4 text-base text-muted">{business.principle}</p>
      </aside>
    </div>
  );
}
