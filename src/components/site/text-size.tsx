import { useEffect, useState } from "react";

export const TEXT_SIZE_KEY = "yz-text";

type Size = "normal" | "large";

function applySize(size: Size) {
  if (size === "large") document.documentElement.dataset.text = "large";
  else delete document.documentElement.dataset.text;
  try {
    localStorage.setItem(TEXT_SIZE_KEY, size);
  } catch {
    /* voorkeur blijft alleen voor deze paginabezoek gelden */
  }
}

export function TextSizeToggle({ className = "" }: { className?: string }) {
  const [size, setSize] = useState<Size>("normal");

  useEffect(() => {
    setSize(document.documentElement.dataset.text === "large" ? "large" : "normal");
  }, []);

  function choose(next: Size) {
    setSize(next);
    applySize(next);
  }

  return (
    <div
      role="group"
      aria-label="Tekstgrootte"
      className={`flex overflow-hidden rounded-md border border-line ${className}`}
    >
      <SizeButton current={size} value="normal" onChoose={choose}>
        A
      </SizeButton>
      <SizeButton current={size} value="large" onChoose={choose}>
        A+
      </SizeButton>
    </div>
  );
}

function SizeButton({
  current,
  value,
  onChoose,
  children,
}: {
  current: Size;
  value: Size;
  onChoose: (size: Size) => void;
  children: string;
}) {
  const active = current === value;
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={() => onChoose(value)}
      className={`min-h-11 min-w-11 px-3 font-serif text-base transition-colors duration-200 ${
        value === "large" ? "text-lg" : ""
      } ${active ? "bg-sand text-ink" : "bg-paper text-muted hover:text-ink"}`}
    >
      <span className="sr-only">{value === "large" ? "Grotere tekst" : "Normale tekst"}</span>
      <span aria-hidden="true">{children}</span>
    </button>
  );
}
