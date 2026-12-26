import { Button } from "@/components/ui/button";

import { Wordmark } from "./Brand";

const LINKS = [
  { href: "#benefits", label: "The Drink" },
  { href: "#inside", label: "Inside" },
  { href: "#flavours", label: "Flavours" },
  { href: "#story", label: "Our Story" },
  { href: "#purpose", label: "Purpose" },
];

export function SiteNav() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-5 sm:px-8">
        <a href="#top" aria-label="FORGED, back to top" className="text-2xl">
          <Wordmark />
        </a>
        <nav aria-label="Page sections" className="hidden items-center gap-7 lg:flex">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="eyebrow text-muted-foreground transition-colors hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
        </nav>
        <Button asChild variant="hero" size="default" className="shadow-none">
          <a href="#early-access">Get Early Access</a>
        </Button>
      </div>
    </header>
  );
}
