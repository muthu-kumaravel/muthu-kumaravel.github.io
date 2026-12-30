# Billing SLM: Multi-LoRA Agentic Dispute Resolution on NVIDIA H100

- **Employer Context:** Quantiphi — Associate Architect, ML (May 2021 – June 2025)
- **Scope:** Anonymous Large Telecom Provider • 8-Engineer Team

> **Confidentiality & Scope Note:** The workflow, cluster profile (4-node 32× NVIDIA H100 GPUs), and outcome markers (`<1 hour` batch compute, `>95%` accuracy, recall tracking toward `>98%`) are anonymized, close representative references drawn from production delivery—not literal customer workloads or proprietary billing data as-is. Provider identity, geography, and exact volumes are masked.

## Problem & Constraints
Led an eight-engineer team from technical pre-sales through production to architect a high-throughput billing-dispute resolution system for a large telecom provider. The workflow reconciled long, paired current and prior billing statements—frequently exceeding 100 pages per statement—while preserving cross-table dependencies fragmented by standard chunked RAG.

Compute was bounded to a **4-node on-premises cluster (32× NVIDIA H100 GPUs)**, prioritizing high-density batch throughput over single-stream online latency.

## Model Selection & Multi-LoRA Agentic Stack
- Selected **Microsoft Phi-3-medium-128k (14B SLM)** over larger dense alternatives (Llama 3 70B / Mixtral 8x7B) for its native 128k context window and un-chunked paired-statement ingestion.
- Executed Supervised Fine-Tuning (SFT) with stratified sampling across imbalanced dispute categories.
- Built a stateful **LangGraph** pipeline (**Intent Classification → Entity Extraction → Comparative Reasoning**) deployed through **NVIDIA NIM** and **TensorRT-LLM**, dynamically routing specialized LoRA adapters on top of shared base weights.
- Shifted execution from interactive online serving to high-density offline batch processing.

## Inference Optimization Techniques
- **FP8 PTQ (ModelOpt + TensorRT-LLM):** Reduced raw model-weight storage from ~28 GB (BF16) to ~14 GB (FP8). *(Note: raw weight storage is distinct from total GPU VRAM, which also holds KV cache, activations, LoRA adapters, and runtime buffers.)*
- **FP8 KV Cache & Paged Attention:** Reduced per-token KV-memory footprint by approximately 50% under the configured FP8 precision.
- **Chunked Prefill & In-Flight Batching:** Partitioned large prompt ingestions and interleaved decode steps to keep H100 SMs saturated.
- **Prefix Caching (KV Cache Reuse):** Reused repeated system-prompt and document-context prefixes across sequential LangGraph steps (realized savings depend on exact prefix matches, cache hits, residency, and eviction).

## Business Impact & Required Qualifications
- Cleared a high-volume daily dispute backlog in **under one hour of batch compute** on 32× H100 GPUs *(automated batch compute window, distinct from end-to-end customer service SLA)*.
- Achieved **>95% accuracy in production**, with recall **tracking toward >98%** *(an active upward trend, not a completed >98% guarantee)*.

## Official Public References
- Microsoft Phi-3-medium-128k: https://huggingface.co/microsoft/Phi-3-medium-128k-instruct
- NVIDIA Model Optimizer: https://github.com/NVIDIA/Model-Optimizer
- NVIDIA NIM for LLMs: https://docs.nvidia.com/nim/large-language-models/about-nim-llm/overview
- TensorRT-LLM KV Cache: https://github.com/NVIDIA/TensorRT-LLM/blob/main/docs/source/features/kvcache.md
- LangGraph: https://docs.langchain.com/oss/python/langgraph/overview
