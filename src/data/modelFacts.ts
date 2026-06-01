export const links = {
  modelRepo: "https://github.com/Apartman36/sarych-lm",
  websiteRepo: "https://github.com/Apartman36/sarych-lm-site",
  stitchProject: "https://stitch.withgoogle.com/projects/7641294863595848179",
  stitchConcept:
    "https://stitch.withgoogle.com/projects/7641294863595848179?node-id=d351adb592dc4a19aa1652993b9f19f2",
};

export const modelFacts = {
  projectName: "SARYCH-LM",
  siteName: "SARYCH-LM Neural Observatory",
  summary:
    "A living interface for a from-scratch 29.77M parameter language model.",
  milestone: "v0.3 complete · v0.4 in progress",
  currentMilestone: "v0.3 sarych-30m-tinystories-base",
  nextMilestone:
    "v0.4 instruction-tuning and synthetic-data infrastructure in progress",
  architecture: "decoder-only Transformer",
  components: [
    "RMSNorm",
    "RoPE",
    "SwiGLU",
    "causal self-attention",
    "tied token embeddings",
  ],
  paramsExact: "29.77M",
  paramsApprox: "approximately 30M",
  layers: "10",
  heads: "8",
  width: "448",
  swigluWidth: "1344",
  tokenizer: "byte-level BPE",
  vocabSize: "8192",
  contextLength: "512",
  trainingSteps: "10,000",
  tokensProcessed: "327,680,000",
  bestValidationLoss: "1.4933",
  peakCudaMemory: "about 3.53 GB",
  hardware:
    "Windows 11 Pro + WSL2 Ubuntu + single NVIDIA RTX 5060 Ti 16GB",
};

export const snapshotStats = [
  { label: "Parameters", value: modelFacts.paramsExact },
  { label: "Layers", value: modelFacts.layers },
  { label: "Heads", value: modelFacts.heads },
  { label: "Context", value: modelFacts.contextLength },
  { label: "Vocab", value: modelFacts.vocabSize },
  { label: "Val Loss", value: modelFacts.bestValidationLoss },
];

export const timeline = [
  {
    version: "v0.1",
    title: "sarych-5m-sanity",
    description: "Synthetic-token sanity training.",
  },
  {
    version: "v0.2",
    title: "sarych-5m-tinystories-smoke",
    description: "Byte-level BPE plus TinyStories smoke training.",
  },
  {
    version: "v0.3",
    title: "sarych-30m-tinystories-base",
    description: "Completed TinyStories base model.",
  },
  {
    version: "v0.4",
    title: "sarych-30m-instruct-xiaomi",
    description: "Synthetic instruction-tuning infrastructure in progress.",
  },
];

export const architectureNodes = [
  "Byte-level BPE Tokenizer",
  "Token Embeddings",
  "10 Transformer Blocks",
  "RMSNorm",
  "RoPE Attention",
  "SwiGLU MLP",
  "Output Logits",
  "Tied Token Embeddings",
];

export const architectureCards = [
  {
    title: "RMSNorm",
    body: "Reduces normalization overhead while maintaining gradient stability across 10 layers.",
  },
  {
    title: "RoPE",
    body: "Rotary positional embeddings for relative position awareness within a 512-token context.",
  },
  {
    title: "SwiGLU",
    body: "Gated feed-forward activation; width 1344.",
  },
];

export const specs = {
  Architecture: [
    ["Model type", "decoder-only Transformer"],
    ["Layers", "10"],
    ["Heads", "8"],
    ["Width", "448"],
    ["SwiGLU width", "1344"],
    ["Context", "512"],
    ["Vocab", "8192"],
    ["Tokenizer", "byte-level BPE"],
  ],
  Training: [
    ["Dataset role", "TinyStories base model"],
    ["Steps", "10,000"],
    ["Tokens processed", "327,680,000"],
    ["Best validation loss", "1.4933"],
    ["Framework", "PyTorch"],
    ["Hardware context", "WSL2 / CUDA on RTX 5060 Ti 16GB"],
  ],
};
