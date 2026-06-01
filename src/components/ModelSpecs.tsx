import { specs } from "../data/modelFacts";
import { SectionHeader } from "./SectionHeader";

export function ModelSpecs() {
  return (
    <section className="relative border-y border-blue/10 bg-surface/80 py-20 sm:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="Model Specifications"
          description="A compact technical reference for the completed v0.3 base model and current training context."
        />

        <div className="grid gap-5 lg:grid-cols-2">
          {Object.entries(specs).map(([group, rows]) => (
            <article key={group} className="glass-panel rounded-xl p-6">
              <h3 className="font-display text-xl font-semibold text-ink">
                {group}
              </h3>
              <dl className="mt-5 divide-y divide-white/10">
                {rows.map(([label, value]) => (
                  <div
                    key={label}
                    className="grid gap-2 py-3 sm:grid-cols-[180px_1fr]"
                  >
                    <dt className="font-mono text-xs uppercase tracking-[0.14em] text-muted">
                      {label}
                    </dt>
                    <dd className="text-sm leading-6 text-ink">{value}</dd>
                  </div>
                ))}
              </dl>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
