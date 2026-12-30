export const scaledInferenceDive = {
  slug: "tpu-gpu-scaled-inference",
  route: "/deep-dives/tpu-gpu-scaled-inference",
  artifactPath: "/artifacts/deep-dives/tpu-gpu-scaled-inference.md",
  category: "Inference Optimization & Multimodal Serving",
  title: "TPU BF16 Inference Optimization & GKE Multimodal Serving",
  shortTitle: "TPU Inference & GKE Multimodal Serving",
  oneLiner:
    "Two distinct workstreams: BF16 inference throughput optimization on TPU v6e (vLLM JAX, JetStream, SGLang-JAX, Pallas) and multi-engine GPU burst serving on GKE.",
  metadata: {
    employer: "Google (GCP)",
    role: "Customer Engineer, AI Infrastructure",
    period: "June 2025 – April 2026",
    scope: "Two Separate Workstreams • TPU POCs & GKE GPU Serving",
  },
  disclosureNote:
    "Confidentiality & Scope Note: The benchmarks, diagrams, and topologies presented here are sanitized, close equivalents of real inference POC and GKE GPU serving work—not literal customer deployments as-is. Throughput ratios (~1.3 chip-equivalents, ~3.1× perf/$, ~68% lower cost) reflect selected open-weight LLM POC assumptions under GCP on-demand pricing, with client details masked.",
  executiveSummary: [
    "Workstream A (TPU BF16 Inference POCs): Matched H100-equivalent aggregate BF16 inference throughput using ~1.3 TPU v6e (Trillium) chip-equivalents (~75–80% of H100 per-chip throughput).",
    "On selected open-weight LLM POCs under GCP on-demand pricing assumptions, this translated to ~3.1× performance per dollar and ~68% lower cost—two mathematically related views of the same throughput/price comparison.",
    "Workstream B (GKE Multimodal GPU Serving): Architected open-source text, image, video, and diffusion serving stacks (vLLM, SGLang, NVIDIA Triton Inference Server, Ray Serve) on GKE using Kueue, Custom Compute Classes (CCC), and DWS across NVIDIA RTX PRO 6000 Blackwell and L4 GPUs.",
  ],
  toc: [
    { id: "workstream-separation", label: "Workstream Separation Notice" },
    { id: "tpu-inference", label: "Part 1: TPU BF16 Inference Optimization" },
    { id: "tpu-qualifications", label: "Measurement Qualifications & Boundaries" },
    { id: "gke-serving", label: "Part 2: GKE Multimodal GPU Serving" },
    { id: "representative-arch", label: "Representative GKE Capacity Architecture" },
    { id: "references", label: "Official Public References" },
  ],
  separationNotice:
    "The selected TPU inference POCs (Part 1) and the GKE GPU multimodal burst deployments (Part 2) represent distinct architectural engagements and should not be conflated as a single customer workload.",
  tpuInference: {
    headlineMetrics: [
      { label: "Aggregate Throughput Match", value: "~1.3 TPU v6e", detail: "Normalized chip-equivalents matching 1× H100 BF16 throughput" },
      { label: "Per-Chip Relative Throughput", value: "~75–80%", detail: "TPU v6e per-chip throughput relative to H100 on selected POCs" },
      { label: "Price-Performance (GCP On-Demand)", value: "~3.1× perf/$", detail: "Mathematically paired with ~68% lower cost on the same basis" },
    ],
    engineeringWork: [
      "Executed comparative BF16 inference benchmarking across vLLM JAX (TPU backend) and JetStream on Google Cloud TPU v6e (Trillium).",
      "Extended model compatibility and serving support within SGLang-JAX to evaluate continuous batching and prefix-aware execution on TPU.",
      "Authored targeted Pallas kernels for critical inference hot paths to minimize memory-bandwidth stalls during attention and projection execution.",
    ],
    qualifications: [
      "Aggregate throughput equivalence (~1.3 chip-equivalents, a normalized comparison ratio rather than a literal physical 1.3-chip cluster topology) is distinct from per-chip throughput (~75–80% of H100).",
      "The ~3.1× performance-per-dollar improvement and ~68% lower cost are mathematically coupled expressions of the same throughput and GCP on-demand pricing comparison—not two independent savings stacked together.",
      "Measurements reflect selected open-weight LLM POC results under GCP on-demand pricing assumptions, not a universal hardware benchmark across all models or serving regimes.",
      "Metrics strictly describe throughput comparisons—not per-request latency, Time-to-First-Token (TTFT), Time-Per-Output-Token (TPOT), or production SLA guarantees.",
      "Specific customer models, concurrency levels, batch sizes, and prompt/output lengths are withheld per confidentiality scope.",
    ],
  },
  gkeMultimodalServing: {
    overview:
      "Designed and deployed multi-modal GPU serving architectures on Google Kubernetes Engine (GKE) spanning text generation, image synthesis, video processing, and diffusion inference workloads.",
    servingStacks: [
      { name: "vLLM & SGLang", role: "High-throughput LLM text and multimodal token serving with continuous batching." },
      { name: "NVIDIA Triton Inference Server", role: "Unified multi-framework model serving for vision, tensor, and ensemble pipelines." },
      { name: "Ray Serve", role: "Distributed Python/GPU graph composition for complex multimodal and diffusion pipelines." },
    ],
    orchestrationControls: [
      "GKE Kueue for queue-based admission control, quota fairness, and burst job prioritization across shared pools.",
      "GKE Custom Compute Classes (CCC) to express ordered hardware fallback priorities across NVIDIA RTX PRO 6000 Blackwell (G4) and NVIDIA L4 GPU machine profiles.",
      "Dynamic Workload Scheduler (DWS), Flex-start provisioning, Reservations, Committed Use Discounts (CUDs), and Spot capacity tiering paired with right-sized single- and multi-GPU pod topologies.",
    ],
    boundaryNote:
      "Fleet sizing counts, reservation unit quantities, customer cluster identifiers, and historical savings waterfall percentages are intentionally omitted.",
  },
  stack: [
    "Google Cloud TPU v6e (Trillium)",
    "NVIDIA RTX PRO 6000 Blackwell (G4) & L4",
    "vLLM (GPU & JAX TPU Backend)",
    "SGLang / SGLang-JAX",
    "JetStream",
    "NVIDIA Triton Inference Server",
    "Ray Serve",
    "Pallas Custom Kernels",
    "GKE Kueue & Custom Compute Classes",
    "DWS Flex-start, CUDs & Spot",
  ],
  references: [
    { label: "Google Cloud TPU v6e Documentation", url: "https://docs.cloud.google.com/tpu/docs/v6e" },
    { label: "Cloud TPU Pricing", url: "https://cloud.google.com/tpu/pricing" },
    { label: "Accelerator-Optimized Compute Pricing", url: "https://cloud.google.com/products/compute/pricing/accelerator-optimized" },
    { label: "GKE Custom Compute Classes (CCC)", url: "https://docs.cloud.google.com/kubernetes-engine/docs/concepts/about-custom-compute-classes" },
    { label: "GKE Dynamic Workload Scheduler (DWS)", url: "https://docs.cloud.google.com/kubernetes-engine/docs/concepts/dws" },
    { label: "JAX Pallas TPU Details", url: "https://docs.jax.dev/en/latest/pallas/tpu/details.html" },
  ],
};
