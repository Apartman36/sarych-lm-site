import { Cpu, Layers, Network } from "lucide-react";
import {
  architectureCards,
  architectureNodes,
  modelFacts,
} from "../data/modelFacts";
import { SectionHeader } from "./SectionHeader";

const icons = [Layers, Network, Cpu];

export function ArchitectureDiagram() {
  return (
    <section
      id="architecture"
      className="relative border-y border-blue/10 bg-surface/70 py-20 sm:py-24"
      aria-labelledby="architecture-title"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Neural Foundations"
          title="Decoder-only Transformer architecture"
          description="SARYCH-LM is built as a compact research cockpit around tokenization, causal attention, gated feed-forward blocks, and tied output embeddings."
        />

        <div className="glass-panel relative overflow-hidden rounded-xl p-5 sm:p-8">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(6,182,212,0.15),transparent_38%)]" />
          <div className="relative grid gap-6 lg:grid-cols-[1fr_1.25fr] lg:items-center">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-cyan">
                {modelFacts.architecture}
              </p>
              <h3 className="mt-3 font-display text-2xl font-semibold text-ink sm:text-3xl">
                Token flow through a compact 30M parameter stack
              </h3>
              <p className="mt-4 text-sm leading-7 text-muted sm:text-base">
                The diagram keeps the model readable: a byte-level BPE tokenizer
                feeds token embeddings, ten transformer blocks apply RMSNorm,
                RoPE causal attention, and SwiGLU MLP layers, then tied
                embeddings project output logits.
              </p>
            </div>

            <div className="pipeline-grid" aria-label="Architecture pipeline">
              {architectureNodes.map((node, index) => (
                <div className="pipeline-step" key={node}>
                  <span className="pipeline-index">
                    {(index + 1).toString().padStart(2, "0")}
                  </span>
                  <span>{node}</span>
                  {index < architectureNodes.length - 1 ? (
                    <span className="pipeline-link" aria-hidden="true" />
                  ) : null}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {architectureCards.map((card, index) => {
            const Icon = icons[index];
            return (
              <article
                key={card.title}
                className="glass-panel rounded-lg p-6 transition hover:-translate-y-1 hover:border-cyan/50 hover:shadow-glow"
              >
                <Icon className="h-6 w-6 text-gold" aria-hidden="true" />
                <h3 className="mt-5 font-display text-lg font-semibold text-ink">
                  {card.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-muted">{card.body}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
