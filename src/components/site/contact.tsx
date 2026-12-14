import { useState, type FormEvent, type ReactNode } from "react";
import {
  contact,
  phoneHref,
  site,
  whatsappHref,
  type Audience,
} from "@/data/siteContent";
import { Button, ButtonLink } from "@/components/site/button";

type Status = "idle" | "sending" | "sent" | "error";

export function Contact({
  tab,
  onTab,
  onPrivacy,
}: {
  tab: Audience;
  onTab: (tab: Audience) => void;
  onPrivacy: () => void;
}) {
  const tel = phoneHref(site.phone);
  const wa = whatsappHref(site.phone, site.whatsapp);

  return (
    <section id="kennismaken" className="scroll-mt-24 bg-sheet" aria-labelledby="contact-titel">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 md:px-8 md:py-24 lg:grid-cols-[0.85fr_1.15fr]">
        <div>
          <p className="kicker">{contact.eyebrow}</p>
          <h2 id="contact-titel" className="mt-3 text-4xl text-ink sm:text-5xl">
            {contact.title}
          </h2>
          <p className="mt-4 max-w-md text-lg text-muted">{contact.lede}</p>
          <dl className="mt-8 max-w-md border-t border-line">
            <Row label={contact.areaLabel}>{contact.area}</Row>
            <Row label={contact.emailLabel}>
              <a className="break-words text-sage underline decoration-line underline-offset-4" href={`mailto:${site.email}`}>
                {site.email}
              </a>
            </Row>
            <Row label={contact.responseLabel}>
              <span className="tabular-nums">{site.responseTime}</span>
            </Row>
          </dl>
          {tel || wa ? (
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              {tel ? (
                <ButtonLink tone="line" href={tel}>
                  {contact.call}
                </ButtonLink>
              ) : null}
              {wa ? (
                <ButtonLink tone="line" href={wa} target="_blank" rel="noreferrer">
                  {contact.whatsapp}
                </ButtonLink>
              ) : null}
            </div>
          ) : null}
        </div>

        <div className="rounded-[20px] border border-line bg-sand p-5 md:p-8">
          <h3 className="text-2xl text-ink">{contact.formTitle}</h3>
          <div
            role="tablist"
            aria-label="Soort bericht"
            className="mt-5 flex flex-col border-b border-line sm:flex-row sm:gap-6"
            onKeyDown={(event) => {
              if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
                event.preventDefault();
                onTab(tab === "client" ? "org" : "client");
              }
            }}
          >
            <TabButton
              id="form-tab-client"
              controls="form-panel-client"
              selected={tab === "client"}
              onClick={() => onTab("client")}
              short={contact.clientTabShort}
              full={contact.clientTab}
            />
            <TabButton
              id="form-tab-org"
              controls="form-panel-org"
              selected={tab === "org"}
              onClick={() => onTab("org")}
              short={contact.orgTabShort}
              full={contact.orgTab}
            />
          </div>

          <div id="form-panel-client" role="tabpanel" aria-labelledby="form-tab-client" hidden={tab !== "client"}>
            <ClientForm onPrivacy={onPrivacy} />
          </div>
          <div id="form-panel-org" role="tabpanel" aria-labelledby="form-tab-org" hidden={tab !== "org"}>
            <OrgForm onPrivacy={onPrivacy} />
          </div>
        </div>
      </div>
    </section>
  );
}

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="grid gap-1 border-b border-line py-4 sm:grid-cols-[8rem_1fr]">
      <dt className="text-sm text-muted">{label}</dt>
      <dd className="text-base text-ink">{children}</dd>
    </div>
  );
}

function TabButton({
  id,
  controls,
  selected,
  onClick,
  short,
  full,
}: {
  id: string;
  controls: string;
  selected: boolean;
  onClick: () => void;
  short: string;
  full: string;
}) {
  return (
    <button
      type="button"
      role="tab"
      id={id}
      aria-selected={selected}
      aria-controls={controls}
      tabIndex={selected ? 0 : -1}
      onClick={onClick}
      className={`min-h-11 border-b-2 px-1 py-3 text-left text-base transition-colors duration-200 ${
        selected ? "border-sage text-ink" : "border-transparent text-muted hover:text-ink"
      }`}
    >
      <span className="sm:hidden">{short}</span>
      <span className="hidden sm:inline">{full}</span>
    </button>
  );
}

const fieldClass =
  "mt-2 w-full rounded-md border border-line bg-sheet px-3 py-3 text-base text-ink";

function Label({ htmlFor, children }: { htmlFor: string; children: string }) {
  return (
    <label htmlFor={htmlFor} className="block text-sm font-medium text-ink">
      {children}
    </label>
  );
}

function ErrorText({ id, children }: { id: string; children?: string }) {
  if (!children) return null;
  return (
    <p id={id} className="mt-1 text-sm text-clay-deep">
      {children}
    </p>
  );
}

function Consent({
  id,
  checked,
  onChange,
  error,
  onPrivacy,
}: {
  id: string;
  checked: boolean;
  onChange: (value: boolean) => void;
  error?: string;
  onPrivacy: () => void;
}) {
  return (
    <div>
      <label className="flex items-start gap-3 text-sm leading-relaxed text-ink">
        <input
          id={id}
          name="akkoord"
          type="checkbox"
          checked={checked}
          onChange={(event) => onChange(event.target.checked)}
          className="mt-1 size-4 accent-sage"
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-fout` : undefined}
        />
        <span>{contact.consent}</span>
      </label>
      <ErrorText id={`${id}-fout`}>{error}</ErrorText>
      <p className="mt-3 text-sm text-muted">
        {contact.privacyHint}{" "}
        <button type="button" onClick={onPrivacy} className="text-sage underline decoration-line underline-offset-4">
          {contact.privacyLink}
        </button>
      </p>
    </div>
  );
}

function Success({ onAgain }: { onAgain: () => void }) {
  return (
    <div role="status" className="mt-6">
      <h3 className="text-2xl text-ink">{contact.successTitle}</h3>
      <p className="mt-2 text-base text-muted">{contact.successText}</p>
      <Button tone="line" className="mt-6" onClick={onAgain}>
        {contact.again}
      </Button>
    </div>
  );
}

function FailNote({ mailto }: { mailto: string }) {
  return (
    <p role="alert" className="text-sm text-clay-deep">
      {contact.fail}{" "}
      <a className="underline underline-offset-4" href={mailto}>
        {site.email}
      </a>
    </p>
  );
}

async function postForm(form: HTMLFormElement) {
  const body = new URLSearchParams();
  for (const [key, value] of new FormData(form).entries()) {
    body.append(key, String(value));
  }
  const response = await fetch("/", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: body.toString(),
  });
  if (!response.ok) throw new Error("Niet verzonden");
}

function Honeypot() {
  return (
    <p className="hp" aria-hidden="true">
      <label>
        Laat dit veld leeg
        <input name="bot-field" tabIndex={-1} autoComplete="off" />
      </label>
    </p>
  );
}

function ClientForm({ onPrivacy }: { onPrivacy: () => void }) {
  const [naam, setNaam] = useState("");
  const [voorWie, setVoorWie] = useState("");
  const [woonplaats, setWoonplaats] = useState("");
  const [voorkeur, setVoorkeur] = useState<"telefoon" | "email">("email");
  const [telefoon, setTelefoon] = useState("");
  const [email, setEmail] = useState("");
  const [bericht, setBericht] = useState("");
  const [akkoord, setAkkoord] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<Status>("idle");

  function validate() {
    const next: Record<string, string> = {};
    if (!naam.trim()) next.naam = "Vul uw naam in.";
    if (!voorWie) next.voorWie = "Kies voor wie de vraag is.";
    if (!woonplaats.trim()) next.woonplaats = "Vul de woonplaats in.";
    if (voorkeur === "telefoon" && !telefoon.trim()) next.telefoon = "Vul een telefoonnummer in.";
    if (voorkeur === "email" && !email.trim()) next.email = "Vul een e-mailadres in.";
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = "Dit e-mailadres lijkt niet te kloppen.";
    }
    if (!bericht.trim()) next.bericht = "Schrijf kort wat er speelt.";
    if (!akkoord) next.akkoord = "Vink aan dat ik contact mag opnemen.";
    return next;
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (String(new FormData(form).get("bot-field") ?? "")) {
      setStatus("sent");
      return;
    }
    const next = validate();
    setErrors(next);
    if (Object.keys(next).length) return;
    setStatus("sending");
    try {
      await postForm(form);
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <Success
        onAgain={() => {
          setStatus("idle");
          setNaam("");
          setVoorWie("");
          setWoonplaats("");
          setTelefoon("");
          setEmail("");
          setBericht("");
          setAkkoord(false);
        }}
      />
    );
  }

  const mailto = `mailto:${site.email}?subject=${encodeURIComponent("Kennismaking")}&body=${encodeURIComponent(
    `Naam: ${naam}\nVoor wie: ${voorWie}\nWoonplaats: ${woonplaats}\nTelefoon: ${telefoon}\nE-mail: ${email}\n\n${bericht}`,
  )}`;

  return (
    <form
      className="mt-6 space-y-4"
      name="kennismaking"
      method="POST"
      data-netlify="true"
      data-netlify-honeypot="bot-field"
      onSubmit={onSubmit}
      noValidate
    >
      <input type="hidden" name="form-name" value="kennismaking" />
      <Honeypot />
      <div>
        <Label htmlFor="k-naam">{contact.fields.naam}</Label>
        <input
          id="k-naam"
          name="naam"
          autoComplete="name"
          value={naam}
          onChange={(event) => setNaam(event.target.value)}
          className={fieldClass}
          aria-invalid={errors.naam ? true : undefined}
          aria-describedby={errors.naam ? "k-naam-fout" : undefined}
        />
        <ErrorText id="k-naam-fout">{errors.naam}</ErrorText>
      </div>
      <div>
        <Label htmlFor="k-voorwie">{contact.fields.voorWie}</Label>
        <select
          id="k-voorwie"
          name="voor-wie"
          value={voorWie}
          onChange={(event) => setVoorWie(event.target.value)}
          className={fieldClass}
          aria-invalid={errors.voorWie ? true : undefined}
          aria-describedby={errors.voorWie ? "k-voorwie-fout" : undefined}
        >
          <option value="">Maak een keuze</option>
          {contact.voorWie.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <ErrorText id="k-voorwie-fout">{errors.voorWie}</ErrorText>
      </div>
      <div>
        <Label htmlFor="k-woonplaats">{contact.fields.woonplaats}</Label>
        <input
          id="k-woonplaats"
          name="woonplaats"
          autoComplete="address-level2"
          value={woonplaats}
          onChange={(event) => setWoonplaats(event.target.value)}
          className={fieldClass}
          aria-invalid={errors.woonplaats ? true : undefined}
          aria-describedby={errors.woonplaats ? "k-woonplaats-fout" : undefined}
        />
        <ErrorText id="k-woonplaats-fout">{errors.woonplaats}</ErrorText>
      </div>
      <fieldset>
        <legend className="text-sm font-medium text-ink">{contact.fields.voorkeur}</legend>
        <div className="mt-2 flex flex-wrap gap-4">
          {contact.voorkeur.map((option) => (
            <label key={option.value} className="inline-flex min-h-11 items-center gap-2 text-base text-ink">
              <input
                type="radio"
                name="contactvoorkeur"
                value={option.value}
                checked={voorkeur === option.value}
                onChange={() => setVoorkeur(option.value as "telefoon" | "email")}
                className="accent-sage"
              />
              {option.label}
            </label>
          ))}
        </div>
      </fieldset>
      <div>
        <Label htmlFor="k-telefoon">{contact.fields.telefoon}</Label>
        <input
          id="k-telefoon"
          name="telefoon"
          type="tel"
          autoComplete="tel"
          inputMode="tel"
          value={telefoon}
          onChange={(event) => setTelefoon(event.target.value)}
          className={fieldClass}
          aria-invalid={errors.telefoon ? true : undefined}
          aria-describedby={errors.telefoon ? "k-telefoon-fout" : undefined}
        />
        <ErrorText id="k-telefoon-fout">{errors.telefoon}</ErrorText>
      </div>
      <div>
        <Label htmlFor="k-email">{contact.fields.email}</Label>
        <input
          id="k-email"
          name="email"
          type="email"
          autoComplete="email"
          inputMode="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          className={fieldClass}
          aria-invalid={errors.email ? true : undefined}
          aria-describedby={errors.email ? "k-email-fout" : undefined}
        />
        <ErrorText id="k-email-fout">{errors.email}</ErrorText>
      </div>
      <div>
        <Label htmlFor="k-bericht">{contact.fields.bericht}</Label>
        <textarea
          id="k-bericht"
          name="bericht"
          rows={5}
          value={bericht}
          placeholder={contact.placeholders.bericht}
          onChange={(event) => setBericht(event.target.value)}
          className={fieldClass}
          aria-invalid={errors.bericht ? true : undefined}
          aria-describedby={errors.bericht ? "k-bericht-fout" : undefined}
        />
        <ErrorText id="k-bericht-fout">{errors.bericht}</ErrorText>
      </div>
      <Consent
        id="k-akkoord"
        checked={akkoord}
        onChange={setAkkoord}
        error={errors.akkoord}
        onPrivacy={onPrivacy}
      />
      {status === "error" ? <FailNote mailto={mailto} /> : null}
      <Button type="submit" className="w-full sm:w-auto" disabled={status === "sending"}>
        {status === "sending" ? contact.sending : contact.submitClient}
      </Button>
    </form>
  );
}

function OrgForm({ onPrivacy }: { onPrivacy: () => void }) {
  const [organisatie, setOrganisatie] = useState("");
  const [contactpersoon, setContactpersoon] = useState("");
  const [email, setEmail] = useState("");
  const [telefoon, setTelefoon] = useState("");
  const [locatie, setLocatie] = useState("");
  const [periode, setPeriode] = useState("");
  const [bericht, setBericht] = useState("");
  const [akkoord, setAkkoord] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<Status>("idle");

  function validate() {
    const next: Record<string, string> = {};
    if (!organisatie.trim()) next.organisatie = "Vul de naam van de organisatie in.";
    if (!contactpersoon.trim()) next.contactpersoon = "Vul de contactpersoon in.";
    if (!email.trim()) next.email = "Vul een e-mailadres in.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = "Dit e-mailadres lijkt niet te kloppen.";
    }
    if (!locatie.trim()) next.locatie = "Vul de locatie of regio in.";
    if (!periode.trim()) next.periode = "Vul de periode of doelgroep in.";
    if (!bericht.trim()) next.bericht = "Schrijf kort waar het om gaat.";
    if (!akkoord) next.akkoord = "Vink aan dat ik contact mag opnemen.";
    return next;
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (String(new FormData(form).get("bot-field") ?? "")) {
      setStatus("sent");
      return;
    }
    const next = validate();
    setErrors(next);
    if (Object.keys(next).length) return;
    setStatus("sending");
    try {
      await postForm(form);
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <Success
        onAgain={() => {
          setStatus("idle");
          setOrganisatie("");
          setContactpersoon("");
          setEmail("");
          setTelefoon("");
          setLocatie("");
          setPeriode("");
          setBericht("");
          setAkkoord(false);
        }}
      />
    );
  }

  const mailto = `mailto:${site.email}?subject=${encodeURIComponent("ZZP-inzet")}&body=${encodeURIComponent(
    `Organisatie: ${organisatie}\nContactpersoon: ${contactpersoon}\nE-mail: ${email}\nTelefoon: ${telefoon}\nLocatie: ${locatie}\nPeriode: ${periode}\n\n${bericht}`,
  )}`;

  return (
    <form
      className="mt-6 space-y-4"
      name="zzp-inzet"
      method="POST"
      data-netlify="true"
      data-netlify-honeypot="bot-field"
      onSubmit={onSubmit}
      noValidate
    >
      <input type="hidden" name="form-name" value="zzp-inzet" />
      <Honeypot />
      <div>
        <Label htmlFor="z-organisatie">{contact.fields.organisatie}</Label>
        <input
          id="z-organisatie"
          name="organisatie"
          autoComplete="organization"
          value={organisatie}
          onChange={(event) => setOrganisatie(event.target.value)}
          className={fieldClass}
          aria-invalid={errors.organisatie ? true : undefined}
          aria-describedby={errors.organisatie ? "z-organisatie-fout" : undefined}
        />
        <ErrorText id="z-organisatie-fout">{errors.organisatie}</ErrorText>
      </div>
      <div>
        <Label htmlFor="z-contact">{contact.fields.contactpersoon}</Label>
        <input
          id="z-contact"
          name="contactpersoon"
          autoComplete="name"
          value={contactpersoon}
          onChange={(event) => setContactpersoon(event.target.value)}
          className={fieldClass}
          aria-invalid={errors.contactpersoon ? true : undefined}
          aria-describedby={errors.contactpersoon ? "z-contact-fout" : undefined}
        />
        <ErrorText id="z-contact-fout">{errors.contactpersoon}</ErrorText>
      </div>
      <div>
        <Label htmlFor="z-email">{contact.fields.email}</Label>
        <input
          id="z-email"
          name="email"
          type="email"
          autoComplete="email"
          inputMode="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          className={fieldClass}
          aria-invalid={errors.email ? true : undefined}
          aria-describedby={errors.email ? "z-email-fout" : undefined}
        />
        <ErrorText id="z-email-fout">{errors.email}</ErrorText>
      </div>
      <div>
        <Label htmlFor="z-telefoon">{contact.fields.telefoon}</Label>
        <input
          id="z-telefoon"
          name="telefoon"
          type="tel"
          autoComplete="tel"
          inputMode="tel"
          value={telefoon}
          onChange={(event) => setTelefoon(event.target.value)}
          className={fieldClass}
        />
      </div>
      <div>
        <Label htmlFor="z-locatie">{contact.fields.locatie}</Label>
        <input
          id="z-locatie"
          name="locatie"
          value={locatie}
          onChange={(event) => setLocatie(event.target.value)}
          className={fieldClass}
          aria-invalid={errors.locatie ? true : undefined}
          aria-describedby={errors.locatie ? "z-locatie-fout" : undefined}
        />
        <ErrorText id="z-locatie-fout">{errors.locatie}</ErrorText>
      </div>
      <div>
        <Label htmlFor="z-periode">{contact.fields.periode}</Label>
        <input
          id="z-periode"
          name="periode"
          value={periode}
          placeholder={contact.placeholders.periode}
          onChange={(event) => setPeriode(event.target.value)}
          className={fieldClass}
          aria-invalid={errors.periode ? true : undefined}
          aria-describedby={errors.periode ? "z-periode-fout" : undefined}
        />
        <ErrorText id="z-periode-fout">{errors.periode}</ErrorText>
      </div>
      <div>
        <Label htmlFor="z-bericht">{contact.fields.bericht}</Label>
        <textarea
          id="z-bericht"
          name="bericht"
          rows={5}
          value={bericht}
          placeholder={contact.placeholders.orgBericht}
          onChange={(event) => setBericht(event.target.value)}
          className={fieldClass}
          aria-invalid={errors.bericht ? true : undefined}
          aria-describedby={errors.bericht ? "z-bericht-fout" : undefined}
        />
        <ErrorText id="z-bericht-fout">{errors.bericht}</ErrorText>
      </div>
      <Consent
        id="z-akkoord"
        checked={akkoord}
        onChange={setAkkoord}
        error={errors.akkoord}
        onPrivacy={onPrivacy}
      />
      {status === "error" ? <FailNote mailto={mailto} /> : null}
      <Button type="submit" className="w-full sm:w-auto" disabled={status === "sending"}>
        {status === "sending" ? contact.sending : contact.submitOrg}
      </Button>
    </form>
  );
}
