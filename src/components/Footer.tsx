import { Github, Orbit, Workflow } from "lucide-react";
import { links } from "../data/modelFacts";

export function Footer() {
  return (
    <footer className="bg-deep py-10">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-8 px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 border-b border-blue/10 pb-8 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="font-display text-lg font-semibold text-ink">
              SARYCH-LM
            </p>
            <p className="mt-2 max-w-xl text-sm leading-6 text-muted">
              SARYCH-LM is a personal educational model project, not a production assistant.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <FooterLink href={links.modelRepo} icon={Github} label="Model repo" />
            <FooterLink href={links.websiteRepo} icon={Orbit} label="Website repo" />
            <FooterLink href={links.stitchProject} icon={Workflow} label="Stitch project" />
          </div>
        </div>
        <p className="text-sm text-muted">
          © 2026 SARYCH-LM. Built as a public Google Stitch Challenge submission.
        </p>
      </div>
    </footer>
  );
}

type FooterLinkProps = {
  href: string;
  icon: typeof Github;
  label: string;
};

function FooterLink({ href, icon: Icon, label }: FooterLinkProps) {
  return (
    <a
      href={href}
      className="inline-flex items-center gap-2 rounded-md border border-blue/25 bg-white/[0.03] px-3 py-2 text-sm text-muted transition hover:border-cyan hover:text-cyan focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan"
    >
      <Icon className="h-4 w-4" aria-hidden="true" />
      {label}
    </a>
  );
}
