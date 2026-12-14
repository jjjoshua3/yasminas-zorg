import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { nav, site, type Audience } from "@/data/siteContent";
import { Button } from "@/components/site/button";
import { TextSizeToggle } from "@/components/site/text-size";

export type GoTarget = {
  id: string;
  audience?: Audience;
  contact?: Audience;
};

export function Header({ onGo }: { onGo: (target: GoTarget) => void }) {
  const [compact, setCompact] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setCompact(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  function go(target: GoTarget) {
    setOpen(false);
    onGo(target);
  }

  return (
    <header
      className={`sticky top-0 z-40 border-b border-line bg-sheet transition-[padding] duration-200 ${
        compact ? "py-1" : "py-2"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center gap-3 px-5 md:px-8">
        <a
          href="#inhoud"
          onClick={(event) => {
            event.preventDefault();
            go({ id: "inhoud" });
          }}
          className="min-w-0 flex-1 py-1 xl:w-52 xl:flex-none"
        >
          <span className="block truncate font-serif text-lg font-bold leading-tight text-berry">{site.name}</span>
          <span className="mt-0.5 block text-xs leading-snug text-muted">{site.subtitle}</span>
        </a>

        <nav className="hidden items-center justify-center gap-x-3 xl:flex" aria-label="Hoofdmenu">
          {nav.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(event) => {
                event.preventDefault();
                go(item);
              }}
              className="inline-flex min-h-11 items-center whitespace-nowrap text-sm text-ink hover:text-sage"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="ml-auto flex shrink-0 items-center gap-2 xl:ml-0">
          <TextSizeToggle />
          <Button
            tone="clay"
            className="hidden whitespace-nowrap px-4 sm:inline-flex"
            onClick={() => go({ id: "kennismaken", contact: "client" })}
          >
            Kennismaken
          </Button>
          <button
            type="button"
            className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-md text-ink xl:hidden"
            aria-expanded={open}
            aria-controls="mobiel-menu"
            onClick={() => setOpen(true)}
          >
            <span className="sr-only">Menu openen</span>
            <Menu strokeWidth={1.5} aria-hidden="true" />
          </button>
        </div>
      </div>

      {open ? (
        <div
          id="mobiel-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className="fixed inset-0 z-50 flex flex-col bg-paper xl:hidden"
        >
          <div className="flex items-center justify-between border-b border-line px-5 py-3">
            <p className="font-serif text-lg font-bold text-berry">{site.name}</p>
            <button
              type="button"
              className="inline-flex min-h-11 min-w-11 items-center justify-center"
              onClick={() => setOpen(false)}
            >
              <span className="sr-only">Menu sluiten</span>
              <X strokeWidth={1.5} aria-hidden="true" />
            </button>
          </div>
          <nav className="flex flex-1 flex-col px-5 py-4" aria-label="Mobiel menu">
            {nav.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(event) => {
                  event.preventDefault();
                  go(item);
                }}
                className="border-b border-line py-4 font-serif text-2xl text-ink"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="space-y-4 px-5 pb-6">
            <TextSizeToggle />
            <Button
              tone="clay"
              className="w-full"
              onClick={() => go({ id: "kennismaken", contact: "client" })}
            >
              Kennismaken
            </Button>
          </div>
        </div>
      ) : null}
    </header>
  );
}
