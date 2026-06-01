import { ArrowDown, ExternalLink, Github } from "lucide-react";
import { links, modelFacts } from "../data/modelFacts";
import { NeuralCanvas } from "./NeuralCanvas";

export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[92vh] items-center overflow-hidden border-b border-blue/10 bg-neural-radial pt-24"
    >
      <div className="absolute inset-0 bg-[linear-gradient(rgba(59,130,246,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(59,130,246,0.08)_1px,transparent_1px)] bg-[size:48px_48px] opacity-30" />
      <NeuralCanvas />
      <div className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-deep to-transparent" />

      <div className="relative z-10 mx-auto grid w-full max-w-[1200px] gap-10 px-4 pb-20 pt-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <div className="mb-5 inline-flex rounded-full border border-gold/40 bg-gold/10 px-4 py-2 font-mono text-xs uppercase tracking-[0.18em] text-gold">
            {modelFacts.milestone}
          </div>
          <h1 className="font-display text-5xl font-semibold leading-tight tracking-normal text-ink sm:text-6xl lg:text-7xl">
            SARYCH-LM Neural Observatory
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-muted">
            {modelFacts.summary}
          </p>

          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href={links.modelRepo}
              className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-cyan px-5 py-3 text-sm font-semibold text-[#001f26] shadow-glow transition hover:-translate-y-0.5 hover:bg-[#4cd7f6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan focus-visible:ring-offset-4 focus-visible:ring-offset-deep sm:w-auto"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              View Model Repo
            </a>
            <a
              href="#architecture"
              className="inline-flex w-full items-center justify-center gap-2 rounded-md border border-blue/40 bg-white/5 px-5 py-3 text-sm font-semibold text-ink transition hover:-translate-y-0.5 hover:border-cyan hover:text-cyan focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan focus-visible:ring-offset-4 focus-visible:ring-offset-deep sm:w-auto"
            >
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
              Explore Architecture
            </a>
            <a
              href={links.stitchProject}
              className="inline-flex w-full items-center justify-center gap-2 rounded-md border border-blue/30 bg-transparent px-5 py-3 text-sm font-semibold text-muted transition hover:-translate-y-0.5 hover:border-cyan hover:text-cyan focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan focus-visible:ring-offset-4 focus-visible:ring-offset-deep sm:w-auto"
            >
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
              Open Stitch Prototype
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
