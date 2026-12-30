# Multi-Model Pre-Training & MoE Enablement on TPU v6e (Trillium)

- **Employer Context:** Google (GCP) — Customer Engineer, AI Infrastructure (June 2025 – April 2026)
- **Scope:** Open-Weight LLM Pre-Training • Collaborative Enablement

> **Confidentiality & Scope Note:** This case study presents a masked, close architectural reference drawn from real TPU v6e pre-training engagements—not a literal customer workload or raw telemetry as-is. Customer identities, exact cluster partitions, and proprietary configs are omitted, while MFU (35–45%) and estimated training-cost ranges (10–25%) reflect evaluated POC assumptions.

## Executive Summary
- Architected multi-model pre-training workflows at **1,024-chip scale** on Google Cloud TPU v6e (Trillium), orchestrated on GKE through XPK (Kueue/JobSet).
- Tuned MaxText recipes across evaluated dense and Mixture-of-Experts (MoE) workloads to achieve **35–45% MFU**.
- Collaborated with internal engineering teams in March–April 2026 to add MaxText support for **Qwen3.5-35B-A3B** (text backbone — *Enabled & Trained*) and **Kimi K2.5** (1T total / 32B active text backbone — *Enabled*).
- Selected workload POCs indicated an **estimated 10–25% lower training cost** than comparable H100/H200 configurations under GCP on-demand pricing assumptions.

## Problem Statement & Ownership Scope
Supported an enterprise AI team working to pre-train custom dense and MoE language models from scratch, using open-weight architectures as design references and adapting model layers and tokenization for a large-scale corpus. Partnered with internal engineering teams to tune native MaxText workloads and add compatibility for selected dense and MoE language backbones.

- **Owner Contribution:** MaxText recipe tuning, compatibility enablement, chunked Gated DeltaNet Pallas kernel (`jax.custom_vjp`), Flax/Optax integrations (MuonClip), multi-host XProf/Goodput instrumentation, XPK/GKE & Cluster Toolkit Slurm workflows, Managed Lustre-to-GCS checkpoint tiering, and synthetic Training-Time & Overhead TCO modeling.
- **Explicit Boundaries:** Does not claim sole ownership of client data curation, tokenizer design, model research, full model architectures, customer production execution, or upstream open-source frameworks.

## Qwen3.5-35B-A3B Compatibility & Pallas Kernel
- **Public Model Architecture:** 40 layers featuring 3:1 hybrid interleaving of Gated DeltaNet and Gated Attention, 256 routed experts (8 routed + 1 shared expert active per token).
- **Owner Implementation:** Added MaxText compatibility for the hybrid recurrent/attention stack via a chunked Gated DeltaNet Pallas kernel with custom forward/backward differentiation (`jax.custom_vjp`), two-level segment-of-chunks tiling, per-kernel VMEM management, Flax causal depthwise Conv1D, L2-normalized Q/K projections, and dropless Megablox MoE (`megablox`, `sparse_matmul`).

## Kimi K2.5 Text-Backbone Compatibility
- **Public Text-Backbone Architecture:** 1T total / 32B active parameters, 61 layers, Multi-head Latent Attention (MLA), 384 routed experts (8 routed + 1 shared active).
- **Owner Implementation:** Scoped explicitly to the text backbone compatibility and validation milestone. Integrated reusable MaxText DeepSeek-V3 MLA, Splash Attention, and dropless Megablox components; adapted MuonClip; built text-only HF-to-Orbax conversion; and validated expert/FSDP sharding across a multi-slice TPU mesh.

## Cluster Tuning, Parallelism & Tiered Storage
- Executed repeatable small-dataset profiling sweeps before long runs, evaluating documented TPU v6e Continuation Fusion settings, SparseCore-offload options, `remat_policy`, `scan_layers`, and `num_vocab_tiling` across Gemma 3-27B @ 64k Context, Qwen3.5-35B-A3B, and Qwen3-8B workloads.
- Ran jobs via GKE + XPK (Kueue/JobSet) with a dedicated CPU coordinator VM for TensorBoard/XProf (`jax.profiler.start_server`) and instrumented MaxText Goodput + Python trace analysis to separate MXU/VPU, infeed, host-sync, and ICI-vs-Megascale DCN skew.
- Paired active Managed Lustre runs with Orbax asynchronous checkpointing, automated archival offload to GCS, and lifecycle-based Lustre cleanup.

## Official Public References
- TPU v6e: https://docs.cloud.google.com/tpu/docs/v6e
- Managed Lustre: https://cloud.google.com/products/managed-lustre
- XPK: https://github.com/AI-Hypercomputer/xpk
- JAX Pallas TPU: https://docs.jax.dev/en/latest/pallas/tpu/hardware.html
- MaxText Config: https://github.com/AI-Hypercomputer/maxtext/blob/main/src/maxtext/configs/base.yml
- Qwen3.5-35B-A3B: https://huggingface.co/Qwen/Qwen3.5-35B-A3B
- Kimi K2.5: https://huggingface.co/moonshotai/Kimi-K2.5
- Gemma 3 27B: https://huggingface.co/google/gemma-3-27b-pt
