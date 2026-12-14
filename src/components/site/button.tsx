import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { twMerge } from "tailwind-merge";

const tones = {
  sage: "rounded-full border-2 border-orange bg-orange text-black hover:bg-sun",
  clay: "rounded-full border-2 border-orange bg-orange text-black hover:bg-sun",
  line: "rounded-full border-2 border-sage bg-white text-sage hover:bg-blush",
} as const;

const base =
  "inline-flex min-h-12 items-center justify-center rounded px-5 py-3 text-center text-base font-semibold leading-none transition-colors duration-200";

type Tone = keyof typeof tones;

export function Button({
  tone = "clay",
  className = "",
  type = "button",
  ...rest
}: ButtonHTMLAttributes<HTMLButtonElement> & { tone?: Tone }) {
  return <button type={type} className={twMerge(base, tones[tone], className)} {...rest} />;
}

export function ButtonLink({
  tone = "clay",
  className = "",
  children,
  ...rest
}: AnchorHTMLAttributes<HTMLAnchorElement> & { tone?: Tone; children: ReactNode }) {
  return (
    <a className={twMerge(base, tones[tone], className)} {...rest}>
      {children}
    </a>
  );
}
