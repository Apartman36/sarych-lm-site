import { Activity, Database, Gauge } from "lucide-react";
import { modelFacts, timeline } from "../data/modelFacts";
import { SectionHeader } from "./SectionHeader";

export function TrainingJourney() {
  return (
    <section id="training" className="relative bg-deep py-20 sm:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Training Journey"
          title="From sanity checks to TinyStories base training"
          description="The project records incremental milestones without inventing benchmarks or unsupported capability claims."
        />

        <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="timeline-track">
            {timeline.map((item) => (
              <article key={item.version} className="timeline-item">
                <div className="timeline-dot" aria-hidden="true" />
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-gold">
                  {item.version}
                </p>
                <h3 className="mt-2 font-display text-lg font-semibold text-ink">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-muted">
                  {item.description}
                </p>
              </article>
            ))}
          </div>

          <div className="glass-panel rounded-xl p-6 sm:p-8">
            <div className="mb-7 flex flex-wrap gap-3">
              <Metric icon={Gauge} label="Best validation loss" value={modelFacts.bestValidationLoss} />
              <Metric icon={Database} label="Tokens processed" value={modelFacts.tokensProcessed} />
              <Metric icon={Activity} label="Training steps" value={modelFacts.trainingSteps} />
            </div>
            <svg
              viewBox="0 0 620 280"
              className="loss-chart"
              role="img"
              aria-labelledby="loss-chart-title loss-chart-desc"
            >
              <title id="loss-chart-title">Training loss visualization</title>
              <desc id="loss-chart-desc">
                Stylized line chart ending at best validation loss 1.4933 after
                10,000 training steps.
              </desc>
              <defs>
                <linearGradient id="lossLine" x1="0" x2="1" y1="0" y2="0">
                  <stop stopColor="#3b82f6" />
                  <stop offset="1" stopColor="#06b6d4" />
                </linearGradient>
              </defs>
              {[0, 1, 2, 3].map((line) => (
                <line
                  key={line}
                  x1="48"
                  x2="584"
                  y1={58 + line * 52}
                  y2={58 + line * 52}
                  stroke="rgba(194, 198, 214, 0.14)"
                />
              ))}
              <path
                d="M48 222 C105 190 128 182 174 168 C226 150 242 126 294 126 C345 126 366 104 410 93 C462 80 508 74 584 63"
                fill="none"
                stroke="url(#lossLine)"
                strokeLinecap="round"
                strokeWidth="5"
                className="loss-path"
              />
              <circle cx="584" cy="63" r="7" fill="#06b6d4" />
              <text x="428" y="45" fill="#e4e1e9" fontSize="18" fontFamily="Geist Mono, monospace">
                val loss 1.4933
              </text>
              <text x="48" y="262" fill="#c2c6d6" fontSize="13" fontFamily="Geist Mono, monospace">
                step 0
              </text>
              <text x="486" y="262" fill="#c2c6d6" fontSize="13" fontFamily="Geist Mono, monospace">
                step 10,000
              </text>
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}

type MetricProps = {
  icon: typeof Gauge;
  label: string;
  value: string;
};

function Metric({ icon: Icon, label, value }: MetricProps) {
  return (
    <div className="min-w-[150px] flex-1 rounded-lg border border-blue/20 bg-white/[0.03] p-4">
      <Icon className="h-5 w-5 text-cyan" aria-hidden="true" />
      <p className="mt-3 font-mono text-xs uppercase tracking-[0.14em] text-muted">
        {label}
      </p>
      <p className="mt-1 font-display text-xl font-semibold text-ink">{value}</p>
    </div>
  );
}
