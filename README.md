# SARYCH-LM Neural Observatory

A polished static website for the Google Stitch Challenge theme, "Build interfaces that feel alive."

Live site: https://apartman36.github.io/sarych-lm-site/

Model repo: https://github.com/Apartman36/sarych-lm  
Stitch project: https://stitch.withgoogle.com/projects/7641294863595848179

## What Was Built

This repo contains a GitHub Pages-ready Vite, React, TypeScript, and Tailwind CSS website for the SARYCH-LM project. It presents the v0.3 `sarych-30m-tinystories-base` milestone, a readable architecture diagram, training timeline, UI-only Neural Playground simulation, Stitch workflow section, and compact technical specification tables.

## How Google Stitch Was Used

Google Stitch was used as the core creative interface-building workflow. OpenCode and the Stitch MCP connection drove the early iteration, multiple generated screens were reviewed, and the selected concept was exported as HTML/ZIP. The final site rebuilds that concept as clean production frontend code while preserving the neural observatory visual language.

The exported Stitch preview image is included locally at `public/assets/stitch/screen.png` as a process artifact.

## Tech Stack

- Vite
- React
- TypeScript
- Tailwind CSS
- lucide-react icons
- GitHub Pages deployment via `gh-pages`

## Run Locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Deploy to GitHub Pages

The Vite base path is configured as `/sarych-lm-site/`.

```bash
npm run deploy
```

This builds the site and publishes the `dist` folder through `gh-pages`.

## Accuracy and Simulation Disclaimer

SARYCH-LM is a personal educational model project, not a production assistant. The Neural Playground is a simulation and UI mockup only. It does not run backend inference.

## Challenge Submission Notes

The website keeps the Stitch concept direction while correcting factual details for the model:

- v0.3 completed model: `sarych-30m-tinystories-base`
- v0.4 instruction-tuning and synthetic-data infrastructure in progress
- decoder-only Transformer
- 29.77M parameters
- 10 layers
- 8 heads
- width 448
- SwiGLU width 1344
- byte-level BPE tokenizer
- vocab size 8192
- context length 512
- 10,000 training steps
- 327,680,000 tokens processed
- best validation loss 1.4933

## License

Released under the [MIT License](LICENSE).
