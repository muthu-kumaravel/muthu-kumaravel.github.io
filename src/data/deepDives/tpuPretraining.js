export const tpuPretrainingDive = {
  slug: "tpu-v6e-moe-pretraining",
  route: "/deep-dives/tpu-v6e-moe-pretraining",
  artifactPath: "/artifacts/deep-dives/tpu-v6e-moe-pretraining.md",
  category: "Distributed Training & Kernels",
  title: "Multi-Model Pre-Training & MoE Enablement on TPU v6e (Trillium)",
  shortTitle: "TPU v6e Pre-Training & MoE Enablement",
  oneLiner:
    "MaxText compatibility enablement, custom Gated DeltaNet Pallas kernels, multi-host XProf/Goodput profiling, and tiered Lustre/GCS orchestration at 1,024-chip TPU v6e scale.",
  metadata: {
    employer: "Google (GCP)",
    role: "Customer Engineer, AI Infrastructure",
    period: "June 2025 – April 2026",
    scope: "Open-Weight LLM Pre-Training • Collaborative Enablement",
  },
  disclosureNote:
    "Confidentiality & Scope Note: This case study presents a masked, close architectural reference drawn from real TPU v6e pre-training engagements—not a literal customer workload or raw telemetry as-is. Customer identities, exact cluster partitions, and proprietary configs are omitted, while MFU (35–45%) and estimated training-cost ranges (10–25%) reflect evaluated POC assumptions.",
  executiveSummary: [
    "Architected multi-model pre-training workflows at 1,024-chip scale on Google Cloud TPU v6e (Trillium), orchestrated on GKE through XPK (Kueue/JobSet).",
    "Tuned MaxText recipes across evaluated dense and Mixture-of-Experts (MoE) workloads to achieve 35–45% Model Flops Utilization (MFU).",
    "Collaborated with internal engineering teams in March–April 2026 to add MaxText support for Qwen3.5-35B-A3B (text backbone — Enabled & Trained) and Kimi K2.5 (1T total / 32B active text backbone — Enabled).",
    "Selected workload POCs indicated an estimated 10–25% lower training cost than comparable H100/H200 configurations under GCP on-demand pricing assumptions.",
  ],
  toc: [
    { id: "problem-ownership", label: "Problem & Ownership Boundaries" },
    { id: "scale-platform", label: "Scale & Platform Context" },
    { id: "qwen-enablement", label: "Qwen3.5-35B-A3B & Pallas Kernel" },
    { id: "kimi-enablement", label: "Kimi K2.5 Text-Backbone Enablement" },
    { id: "cluster-xla", label: "Cluster Tuning, Parallelism & XLA" },
    { id: "orchestration-storage", label: "Orchestration, Observability & Storage" },
    { id: "tco-calculator", label: "Synthetic Training-Time & TCO Model" },
    { id: "references", label: "Official Public References" },
  ],
  problemStatement:
    "Supported an enterprise AI team working to pre-train custom dense and Mixture-of-Experts language models from scratch, using open-weight architectures as design references and adapting model layers and tokenization for a large-scale corpus. The goal was to evaluate TPU v6e suitability and improve accelerator utilization. Partnered with internal engineering teams to tune native MaxText workloads and add compatibility for selected dense and MoE language backbones.",
  ownershipBoundaries: {
    ownedOrCoDeveloped: [
      "MaxText recipe tuning, compatibility enablement, and reusable training configuration packaging.",
      "Custom chunked Gated DeltaNet Pallas kernel with custom forward/backward paths (jax.custom_vjp), plus Flax/Optax integrations.",
      "Multi-host XProf profiling, Goodput instrumentation, Python trace analysis tooling, and repeatable small-dataset sweep methodology.",
      "XPK/GKE orchestration, coordinator VM profiling setup, Cluster Toolkit Slurm post-handoff workflows, and Managed Lustre-to-GCS checkpoint tiering.",
      "Greenfield costing and a synthetic Training-Time & Overhead Calculator supporting enterprise TPU onboarding.",
    ],
    explicitlyNotClaimed: [
      "Does not claim sole ownership of client data curation, tokenizer design, model research, full model architectures, or customer production execution.",
      "Upstream MaxText, JAX, Flax, Optax, Megablox, XPK, and GCP platform capabilities are collaborative/open-source/vendor ecosystems rather than solo-authored tools.",
      "Customer identity, geography, private configuration bundles, internal commits, and exact historical cluster partitions are intentionally omitted.",
    ],
  },
  scaleAndPlatform: {
    summary:
      "Pre-training workflows were executed across multi-pod/multi-slice TPU v6e (Trillium) infrastructure reaching 1,024-chip scale—distinct from a single physical TPU v6e pod topology.",
    notes: [
      "Per-workload chip allocations, host VM counts, HBM capacity splits, and internal cluster partitions are omitted to avoid exposing customer-specific deployment fingerprints.",
      "Tuned MaxText recipes achieved 35–45% MFU across evaluated dense and MoE training workloads; endpoints of this range are not attributed to individual named models.",
    ],
  },
  qwenEnablement: {
    status: "Enabled & Trained (Text Backbone)",
    publicArchitecture: [
      "40 layers featuring a 3:1 hybrid interleaving of Gated DeltaNet linear-recurrence blocks and Gated Attention blocks.",
      "256 routed experts with 8 routed experts and 1 shared expert active per token.",
    ],
    ownerImplementation: [
      "Added MaxText compatibility for the hybrid recurrent/attention stack in collaboration with internal engineering teams (March–April 2026).",
      "Implemented a chunked Gated DeltaNet Pallas kernel with custom forward and backward differentiation (jax.custom_vjp) to avoid scalar-step recurrence stalls.",
      "Applied two-level segment-of-chunks tiling and explicit per-kernel VMEM management to keep intermediate recurrence states inside fast on-chip SRAM/VMEM.",
      "Built Flax components for causal depthwise Conv1D and L2-normalized Query/Key projections.",
      "Integrated dropless Megablox MoE execution (megablox / sparse_matmul) to mitigate scatter-gather memory-bandwidth bottlenecks.",
    ],
    illustrativePseudocodeTitle: "Illustrative pseudocode — Chunked Gated DeltaNet Pallas Tiling Concept",
    illustrativePseudocode: `# Illustrative pseudocode (independently written; not customer or internal source)
import jax
import jax.numpy as jnp

@jax.custom_vjp
def chunked_gated_deltanet(q, k, v, gate, beta, chunk_size=64):
    """Conceptual two-level chunked recurrence with explicit state staging."""
    batch, seq_len, heads, dim = q.shape
    num_chunks = seq_len // chunk_size
    state = jnp.zeros((batch, heads, dim, dim), dtype=jnp.float32)

    def step_chunk(carry_state, chunk_idx):
        # Stage chunk tile in local VMEM/SRAM inside Pallas kernel body
        q_c = jax.lax.dynamic_slice_in_dim(q, chunk_idx * chunk_size, chunk_size, axis=1)
        k_c = jax.lax.dynamic_slice_in_dim(k, chunk_idx * chunk_size, chunk_size, axis=1)
        v_c = jax.lax.dynamic_slice_in_dim(v, chunk_idx * chunk_size, chunk_size, axis=1)
        # Compute intra-chunk parallel matrix form + inter-chunk recurrent update
        out_c, next_state = intra_and_inter_chunk_kernel(q_c, k_c, v_c, carry_state, gate, beta)
        return next_state, out_c

    _, out_chunks = jax.lax.scan(step_chunk, state, jnp.arange(num_chunks))
    return out_chunks.reshape(batch, seq_len, heads, dim)

# Custom VJP registers a matching chunked backward pass to bound activation VMEM.`,
  },
  kimiEnablement: {
    status: "Enabled (Text Backbone Compatibility & Validation)",
    publicArchitecture: [
      "Kimi K2.5 text backbone: 1T total parameters / 32B active parameters per token.",
      "61 layers utilizing Multi-head Latent Attention (MLA) and 384 routed experts (8 routed and 1 shared expert active).",
    ],
    ownerImplementation: [
      "Explicitly scoped to the text backbone compatibility and validation milestone (vision encoder and multimodal training execution are outside this scope).",
      "Integrated reusable MaxText modules for DeepSeek-V3 style MLA, Splash Attention, and dropless Megablox MoE routing.",
      "Adapted Muon with QK-Clip (MuonClip) optimization through Flax/Optax integrations.",
      "Built text-only Hugging Face to Orbax checkpoint conversion utilities.",
      "Validated expert-parallel and FSDP sharding across a multi-slice TPU mesh, distributing expert weights across ranks to balance per-device memory.",
    ],
  },
  clusterTuning: {
    methodology: [
      "Executed repeatable small-dataset profiling sweeps prior to long runs to identify stable operating points for sharding, rematerialization, compiler/runtime flags, and collective overlap.",
      "Evaluated documented TPU v6e Continuation Fusion controls alongside SparseCore-offload options while balancing intra-slice ICI traffic against cross-slice DCN communication.",
      "Instrumented MaxText Goodput alongside multi-host XProf traces (.xplane.pb) and custom Python trace parsers to separate MXU/VPU stalls, host-infeed delays, host-sync overhead, and ICI-vs-Megascale DCN skew.",
    ],
    workloadPatterns: [
      {
        workload: "Gemma 3-27B @ 64k Context",
        highlights:
          "Combined intra-slice context parallelism and FSDP over ICI with data parallelism across DCN. Applied documented controls such as remat_policy=full, scan_layers=true, and num_vocab_tiling to bound 62-layer activation memory and avoid materializing full FP32 logits, alongside asynchronous all-reduce overlap and checkpoint scheduling.",
      },
      {
        workload: "Qwen3.5-35B-A3B (Text Backbone)",
        highlights:
          "Applied ICI FSDP and expert parallelism so primary MoE weight and token communication remained within high-bandwidth intra-slice ICI fabric. Paired remat_policy=minimal and scan_layers=true with scoped VMEM management and Continuation Fusion tuning to mitigate HBM pressure and improve collective overlap.",
      },
      {
        workload: "Qwen3-8B",
        highlights:
          "Used ICI FSDP across the accelerator mesh without cross-slice DCN data parallelism for the evaluated run, pairing minimal rematerialization, layer scanning, and Continuation Fusion tuning for memory efficiency and collective overlap.",
      },
    ],
    performanceResult:
      "Tuned MaxText recipes achieved 35–45% MFU across evaluated dense and MoE training workloads. Selected workload POCs indicated an estimated 10–25% lower training cost than comparable H100/H200 configurations under GCP on-demand pricing assumptions.",
  },
  orchestrationAndStorage: {
    orchestration: [
      "Orchestrated pre-training jobs on Google Kubernetes Engine (GKE) via XPK (Kueue + JobSet) and prepared post-handoff Slurm workflows using Google Cloud Cluster Toolkit.",
      "Provisioned a dedicated CPU coordinator VM to manage job state, host TensorBoard/XProf UIs, and trigger selective remote profiling captures across TPU workers via jax.profiler.start_server.",
    ],
    storage: [
      "Mounted Google Cloud Managed Lustre for active training runs (via XPK Lustre storage integration, VPC peering, and GKE PV/PVC manifests) to serve high-throughput synchronous reads and writes.",
      "Coupled active Lustre storage with Orbax asynchronous checkpointing so training steps resumed quickly while checkpoint persistence overlapped in background host threads.",
      "Automated archival offload of older checkpoints from Managed Lustre to Google Cloud Storage (GCS) alongside lifecycle-based Lustre cleanup to keep active storage capacity bounded.",
    ],
    commercialOutcome:
      "Contributed to winning and onboarding a major enterprise TPU engagement through greenfield costing and a synthetic Training-Time & Overhead Calculator modeling checkpoint I/O, storage tiering, intra-pod ICI, and cross-slice ICI+DCN overheads.",
  },
  stack: [
    "Google Cloud TPU v6e (Trillium)",
    "GKE / XPK (Kueue, JobSet)",
    "Cluster Toolkit / Slurm",
    "JAX / Pallas / XLA",
    "Flax / Optax (MuonClip)",
    "MaxText / Megablox / Splash Attention",
    "Orbax Async Checkpointing",
    "Managed Lustre & GCS",
    "XProf & ML Goodput",
    "Cloud Monitoring & TensorBoard",
  ],
  references: [
    { label: "Google Cloud TPU v6e (Trillium) Architecture", url: "https://docs.cloud.google.com/tpu/docs/v6e" },
    { label: "TPU Machine Types & Topologies", url: "https://docs.cloud.google.com/compute/docs/tpus/tpu-machines" },
    { label: "Google Cloud Managed Lustre", url: "https://cloud.google.com/products/managed-lustre" },
    { label: "XPK (Accelerated Processing Kit)", url: "https://github.com/AI-Hypercomputer/xpk" },
    { label: "Cluster Toolkit Slurm on TPU Overview", url: "https://docs.cloud.google.com/cluster-toolkit/docs/deploy/slurm/slurm-tpu-overview" },
    { label: "JAX Pallas TPU Hardware & Details", url: "https://docs.jax.dev/en/latest/pallas/tpu/hardware.html" },
    { label: "MaxText MoE Configuration Concepts", url: "https://github.com/AI-Hypercomputer/maxtext/blob/main/docs/reference/core_concepts/moe_configuration.md" },
    { label: "MaxText Base Configuration (remat_policy, scan_layers, num_vocab_tiling)", url: "https://github.com/AI-Hypercomputer/maxtext/blob/main/src/maxtext/configs/base.yml" },
    { label: "OpenXLA XProf Profiler", url: "https://openxla.org/xprof" },
    { label: "Orbax Checkpointing", url: "https://orbax.readthedocs.io/en/latest/" },
    { label: "Qwen/Qwen3.5-35B-A3B Model Card", url: "https://huggingface.co/Qwen/Qwen3.5-35B-A3B" },
    { label: "moonshotai/Kimi-K2.5 Model Card", url: "https://huggingface.co/moonshotai/Kimi-K2.5" },
    { label: "google/gemma-3-27b-pt Model Card", url: "https://huggingface.co/google/gemma-3-27b-pt" },
  ],
};
