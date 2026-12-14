import { footer, nav, site } from "@/data/siteContent";
import type { GoTarget } from "@/components/site/header";

export function Footer({
  onGo,
  onPrivacy,
}: {
  onGo: (target: GoTarget) => void;
  onPrivacy: () => void;
}) {
  return (
    <footer className="bg-sage-deep text-paper">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:px-8 md:py-16 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="font-serif text-2xl">{site.name}</p>
          <p className="mt-3 text-sm leading-relaxed text-sand">{footer.summary}</p>
        </div>
        <div>
          <h2 className="font-sans text-sm font-medium tracking-wide text-paper">{footer.navTitle}</h2>
          <ul className="mt-3 space-y-1">
            {nav.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={(event) => {
                    event.preventDefault();
                    onGo(item);
                  }}
                  className="inline-flex min-h-11 items-center text-sm text-sand hover:text-paper"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="font-sans text-sm font-medium tracking-wide text-paper">{footer.businessTitle}</h2>
          <ul className="mt-3 space-y-2 text-sm text-sand">
            <li>{site.name}</li>
            <li className="tabular-nums">KvK: {site.kvk}</li>
            <li>{site.city}</li>
            <li>
              <a className="break-words underline decoration-line underline-offset-4 hover:text-paper" href={`mailto:${site.email}`}>
                {site.email}
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h2 className="font-sans text-sm font-medium tracking-wide text-paper">{footer.privacyTitle}</h2>
          <p className="mt-3 text-sm leading-relaxed text-sand">{footer.noCookies}</p>
          <p className="mt-2 text-sm leading-relaxed text-sand">{footer.textSize}</p>
          <button
            type="button"
            onClick={onPrivacy}
            className="mt-3 inline-flex min-h-11 items-center text-sm text-paper underline decoration-line underline-offset-4"
          >
            {footer.privacyCta}
          </button>
        </div>
      </div>
      <div className="border-t border-sand">
        <div className="mx-auto flex max-w-6xl flex-col gap-1 px-5 py-4 text-sm text-sand md:px-8">
          <p>
            © {new Date().getFullYear()} {site.name}. {site.regionLong}.
          </p>
          <p>
            {footer.credit}{" "}
            <a
              href={footer.creditUrl}
              className="underline decoration-line underline-offset-4 hover:text-paper"
            >
              {footer.creditName}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
