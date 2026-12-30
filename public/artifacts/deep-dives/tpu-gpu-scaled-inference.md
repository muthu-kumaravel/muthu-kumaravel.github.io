# TPU BF16 Inference Optimization & GKE Multimodal Serving

- **Employer Context:** Google (GCP) — Customer Engineer, AI Infrastructure (June 2025 – April 2026)
- **Scope:** Two Separate Workstreams (TPU Inference POCs & GKE GPU Multimodal Serving)

> **Scope Separation Notice:** The selected TPU inference POCs (Part 1) and the GKE GPU multimodal burst deployments (Part 2) represent distinct architectural engagements and should not be read as one combined workload.

## Part 1: TPU BF16 Inference Optimization (Selected Open-Weight LLM POCs)
- Matched H100-equivalent aggregate BF16 inference throughput using approximately **1.3 TPU v6e (Trillium) chip-equivalents** (~75–80% of H100 per-chip throughput).
- Delivered approximately **3.1× performance per dollar** and **approximately 68% lower cost** on selected open-weight LLM POCs under GCP on-demand pricing assumptions.
- Benchmarked with **vLLM JAX (TPU backend)** and **JetStream**, extended model support in **SGLang-JAX**, and wrote targeted **Pallas** kernels for critical hot paths.

### Qualifications
- Aggregate throughput equivalence (~1.3 normalized chip-equivalents) is distinct from per-chip throughput (~75–80%).
- `~3.1× perf/$` and `~68% lower cost` are mathematically coupled expressions derived from the same throughput and GCP on-demand price comparison—not two independent savings stacked together.
- Throughput comparisons are not latency, TTFT, TPOT, or production SLA claims, and reflect selected open-weight LLM POC results rather than a universal benchmark.

## Part 2: GKE Multimodal GPU Burst Serving
- Deployed GPU-backed open-source text, image, video, and diffusion serving stacks (**vLLM**, **SGLang**, **NVIDIA Triton Inference Server**, **Ray Serve**) on **GKE**.
- Architected burst deployments on **NVIDIA RTX PRO 6000 Blackwell** and **L4** GPUs using **GKE Kueue**, **Custom Compute Classes (CCC)**, **Dynamic Workload Scheduler (DWS)**, and right-sized single-/multi-GPU pod topologies.
- Balanced capacity across DWS Flex-start, Reservations, CUDs, and Spot to optimize compute spend.

## Official Public References
- Cloud TPU v6e: https://docs.cloud.google.com/tpu/docs/v6e
- Cloud TPU Pricing: https://cloud.google.com/tpu/pricing
- GKE Custom Compute Classes: https://docs.cloud.google.com/kubernetes-engine/docs/concepts/about-custom-compute-classes
- GKE DWS: https://docs.cloud.google.com/kubernetes-engine/docs/concepts/dws
