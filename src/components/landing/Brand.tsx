import { cn } from "@/lib/utils";

/** FORGED wordmark with the red script tagline, as on the packaging. */
export function Wordmark({ className }: { className?: string }) {
  return <span className={cn("wordmark", className)}>FORGED</span>;
}

export function Tagline({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex flex-col items-start leading-none", className)}>
      <span className="inline-flex items-baseline gap-[0.35em]">
        <span className="font-display text-[0.6em] font-bold uppercase tracking-[0.2em]">
          For the
        </span>
        <span className="font-script uppercase text-primary">Ambitious.</span>
      </span>
      <svg
        aria-hidden="true"
        viewBox="0 0 200 12"
        preserveAspectRatio="none"
        className="mt-[0.12em] h-[0.22em] w-full text-primary"
      >
        <path d="M2 9C60 3 130 1 198 4c-60 0-125 2-190 8z" fill="currentColor" />
      </svg>
    </span>
  );
}

export function Eyebrow({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={cn("eyebrow flex items-center gap-3 text-primary", className)}>
      <span aria-hidden="true" className="h-px w-10 bg-primary" />
      {children}
    </p>
  );
}
