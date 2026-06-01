import { useEffect, useMemo, useState } from "react";
import { SectionHeader } from "./SectionHeader";

const commands = [
  '>>> import sarych_lm',
  '>>> model = sarych_lm.load_checkpoint("sarych-30m-tinystories-base")',
  "Loading checkpoint... [████████████████████] 100%",
  '>>> model.generate("Once upon a time")',
  "",
  "Once upon a time, a small bird found a blue button under the old tree. It carried the button home and showed it to a friend. They made a tiny flag, shared warm bread, and decided the button was a treasure because it helped them make a new story together.",
];

export function NeuralPlayground() {
  const [visibleLength, setVisibleLength] = useState(0);
  const terminalText = useMemo(() => commands.join("\n"), []);

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (reducedMotion) {
      setVisibleLength(terminalText.length);
      return;
    }

    setVisibleLength(0);
    const interval = window.setInterval(() => {
      setVisibleLength((length) => {
        if (length >= terminalText.length) {
          window.clearInterval(interval);
          return length;
        }
        return Math.min(length + 3, terminalText.length);
      });
    }, 24);

    return () => window.clearInterval(interval);
  }, [terminalText]);

  return (
    <section
      id="playground"
      className="relative border-y border-blue/10 bg-surface-high/60 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="SIMULATION / UI MOCKUP"
          title="Neural Playground"
          description="UI simulation only, with no backend inference. The terminal demonstrates the intended experience using a TinyStories-style generated sample."
        />

        <div className="mx-auto max-w-4xl">
          <div className="mb-3 flex items-center justify-between gap-4">
            <span className="rounded-full border border-gold/40 bg-gold/10 px-3 py-1 font-mono text-xs uppercase tracking-[0.16em] text-gold">
              SIMULATION / UI MOCKUP
            </span>
            <span className="font-mono text-xs text-muted">
              sarych-v0.3-demo.py
            </span>
          </div>

          <div
            className="overflow-hidden rounded-lg border border-blue/25 bg-terminal shadow-blue-glow"
            aria-label="SARYCH-LM terminal simulation"
          >
            <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
              <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
              <span className="h-3 w-3 rounded-full bg-[#ffbd2e]" />
              <span className="h-3 w-3 rounded-full bg-[#28c840]" />
              <span className="ml-3 font-mono text-xs text-muted">
                sarych-v0.3-demo.py
              </span>
            </div>
            <pre
              className="min-h-[360px] whitespace-pre-wrap px-4 py-5 font-mono text-sm leading-7 text-[#dbeafe] sm:px-6"
              aria-hidden="true"
            >
              {terminalText.slice(0, visibleLength)}
              <span className="terminal-cursor" aria-hidden="true" />
            </pre>
            <p className="sr-only">{terminalText}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
