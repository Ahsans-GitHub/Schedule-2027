import { useId } from "react";
import clsx from "clsx";

export function NightPattern() {
  const id = `girih-${useId().replace(/:/g, "")}`;
  return (
    <svg
      className="pointer-events-none absolute inset-0 h-full w-full text-gold/25"
      aria-hidden="true"
    >
      <defs>
        <pattern id={id} width="72" height="72" patternUnits="userSpaceOnUse">
          <path
            d="M36 6 L42 30 L66 36 L42 42 L36 66 L30 42 L6 36 L30 30 Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.7"
          />
          <path
            d="M36 18 L46 36 L36 54 L26 36 Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.45"
          />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}

export function CoachMark() {
  return (
    <span
      className="pointer-events-none absolute top-1/2 left-1/2 size-12 -translate-x-1/2 -translate-y-1/2"
      aria-hidden="true"
    >
      <span className="coach-hold" />
      <span className="coach-ring" />
      <span className="coach-ring-b" />
    </span>
  );
}

export function Rule({ className, light = false }: { className?: string; light?: boolean }) {
  return (
    <div className={clsx("flex items-center gap-3", light ? "text-gold-soft" : "text-gold", className)} aria-hidden="true">
      <span className="h-px flex-1 bg-current opacity-70" />
      <svg viewBox="0 0 12 12" className="size-2.5">
        <path d="M6 0 L8 6 L6 12 L4 6 Z" fill="currentColor" />
      </svg>
      <span className="h-px flex-1 bg-current opacity-70" />
    </div>
  );
}

export function GoldSeal({
  label,
  className,
  pressed = false,
}: {
  label: string;
  className?: string;
  pressed?: boolean;
}) {
  const numeric = /^\d+$/.test(label);
  return (
    <div className={clsx("gold-seal", pressed && "seal-press", className)}>
      <svg viewBox="0 0 100 100" className="absolute inset-4 text-ink" aria-hidden="true">
        <path
          d="M50 8 L58 38 L92 50 L58 62 L50 92 L42 62 L8 50 L42 38 Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
        />
        <circle cx="50" cy="50" r="16" fill="none" stroke="currentColor" strokeWidth="1" />
      </svg>
      <span
        className={clsx(
          "relative font-display font-semibold text-ink",
          numeric ? "text-lg" : "kicker",
        )}
      >
        {label}
      </span>
    </div>
  );
}
