import { Tagline, Wordmark } from "./Brand";

export function SiteFooter() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-5">
            <Wordmark className="block text-5xl" />
            <Tagline className="mt-3 text-xl" />
          </div>
          <p className="max-w-xl text-lg leading-relaxed text-muted-foreground lg:col-span-7 lg:justify-self-end">
            The energy, focus and performance you want. The essential daily nutrition your body
            needs.
          </p>
        </div>
        <div className="mt-14 flex flex-col gap-3 border-t border-border pt-8 text-sm text-muted-foreground sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} FORGED. All rights reserved.</p>
          <p>FORGED is a product in development. Packaging and specifications are concepts.</p>
        </div>
      </div>
    </footer>
  );
}
