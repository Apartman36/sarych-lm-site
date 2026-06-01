import { ExternalLink } from "lucide-react";
import { links } from "../data/modelFacts";
import { workflowSteps } from "../data/workflow";
import { SectionHeader } from "./SectionHeader";

export function StitchWorkflow() {
  return (
    <section id="stitch" className="relative bg-deep py-20 sm:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Built with Google Stitch"
          title="From generated concept to production frontend"
          description="Stitch was used as the core creative interface-building workflow. OpenCode plus Stitch MCP drove iteration, then final engineering polish was completed in code from the exported concept."
        />

        <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {workflowSteps.map((step, index) => (
              <div key={step} className="glass-panel rounded-lg p-4">
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-cyan">
                  Step {(index + 1).toString().padStart(2, "0")}
                </p>
                <p className="mt-2 font-display text-base font-semibold text-ink">
                  {step}
                </p>
              </div>
            ))}
          </div>

          <figure className="glass-panel rounded-xl p-4">
            <img
              src="/sarych-lm-site/assets/stitch/screen.png"
              alt="Google Stitch concept preview for the SARYCH-LM Neural Observatory interface."
              className="aspect-[9/16] w-full rounded-lg border border-blue/20 object-cover object-top sm:aspect-[16/10]"
            />
            <figcaption className="mt-4 flex flex-col gap-3 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
              <span>Local process artifact from the selected Stitch concept.</span>
              <a
                href={links.stitchConcept}
                className="inline-flex items-center gap-2 text-cyan transition hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan"
              >
                Open selected concept
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
