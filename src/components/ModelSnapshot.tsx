import { snapshotStats } from "../data/modelFacts";

export function ModelSnapshot() {
  return (
    <section className="relative bg-deep py-12 sm:py-16" aria-labelledby="snapshot-title">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <h2 id="snapshot-title" className="sr-only">
          Model Snapshot
        </h2>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6">
          {snapshotStats.map((stat) => (
            <div
              key={stat.label}
              className="glass-panel rounded-lg px-4 py-6 text-center transition hover:-translate-y-1 hover:border-cyan/50 hover:shadow-glow"
            >
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-gold">
                {stat.label}
              </p>
              <p className="mt-2 font-display text-2xl font-semibold text-ink">
                {stat.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
