import { Github, Menu, X } from "lucide-react";
import { useState } from "react";
import { links } from "../data/modelFacts";

const navItems = [
  { label: "Architecture", href: "#architecture" },
  { label: "Training", href: "#training" },
  { label: "Playground", href: "#playground" },
  { label: "Built with Stitch", href: "#stitch" },
];

export function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-blue/15 bg-deep/78 backdrop-blur-xl">
      <nav
        className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-4 sm:px-6 lg:px-8"
        aria-label="Primary navigation"
      >
        <a
          href="#top"
          className="font-display text-sm font-semibold uppercase tracking-[0.18em] text-cyan outline-none transition hover:text-ink focus-visible:ring-2 focus-visible:ring-cyan focus-visible:ring-offset-4 focus-visible:ring-offset-deep"
        >
          SARYCH-LM
        </a>

        <div className="hidden items-center gap-7 md:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm text-muted transition hover:text-cyan focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan focus-visible:ring-offset-4 focus-visible:ring-offset-deep"
            >
              {item.label}
            </a>
          ))}
          <a
            href={links.modelRepo}
            className="inline-flex items-center gap-2 rounded-md border border-cyan/40 bg-cyan/10 px-4 py-2 text-sm font-semibold text-cyan transition hover:-translate-y-0.5 hover:border-cyan hover:bg-cyan/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan focus-visible:ring-offset-4 focus-visible:ring-offset-deep"
          >
            <Github className="h-4 w-4" aria-hidden="true" />
            GitHub
          </a>
        </div>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-blue/30 text-ink transition hover:border-cyan hover:text-cyan focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan focus-visible:ring-offset-4 focus-visible:ring-offset-deep md:hidden"
          aria-expanded={isOpen}
          aria-controls="mobile-nav"
          aria-label={isOpen ? "Close navigation" : "Open navigation"}
          onClick={() => setIsOpen((value) => !value)}
        >
          {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {isOpen ? (
        <div
          id="mobile-nav"
          className="border-t border-blue/15 bg-deep/95 px-4 py-4 backdrop-blur-xl md:hidden"
        >
          <div className="mx-auto flex max-w-[1200px] flex-col gap-2">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="rounded-md px-3 py-3 text-sm text-muted transition hover:bg-white/5 hover:text-cyan focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan"
              >
                {item.label}
              </a>
            ))}
            <a
              href={links.modelRepo}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-md border border-cyan/40 bg-cyan/10 px-4 py-3 text-sm font-semibold text-cyan focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              GitHub
            </a>
          </div>
        </div>
      ) : null}
    </header>
  );
}
