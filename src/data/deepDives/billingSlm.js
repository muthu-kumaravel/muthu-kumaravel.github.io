export const billingSlmDive = {
  slug: "billing-slm-agentic-workflow",
  route: "/deep-dives/billing-slm-agentic-workflow",
  artifactPath: "/artifacts/deep-dives/billing-slm-agentic-workflow.md",
  category: "GenAI Agents & Inference Optimization",
  title: "Billing SLM: Multi-LoRA Agentic Dispute Resolution on NVIDIA H100",
  shortTitle: "Billing SLM: Multi-LoRA Agentic Workflow",
  oneLiner:
    "Stateful LangGraph multi-LoRA architecture over Microsoft Phi-3-medium-128k deployed with NVIDIA NIM and TensorRT-LLM using FP8 PTQ, FP8 KV cache, and high-density offline batching.",
  metadata: {
    employer: "Quantiphi",
    role: "Associate Architect, ML",
    period: "May 2021 – June 2025",
    scope: "Anonymous Large Telecom Provider • 8-Engineer Team",
  },
  disclosureNote:
    "Confidentiality & Scope Note: The workflow, cluster profile (4-node 32× NVIDIA H100 GPUs), and outcome markers (<1h batch compute, >95% production accuracy, recall tracking toward >98%) are anonymized, close representative references drawn from production delivery—not literal customer workloads or proprietary billing data as-is. Provider identity, geography, and exact volumes are masked.",
  executiveSummary: [
    "Led an eight-engineer team from technical pre-sales through production to build a high-throughput billing-dispute resolution workflow for a large telecom provider.",
    "Selected Microsoft Phi-3-medium-128k (14B SLM) over larger dense alternatives (Llama 3 70B / Mixtral 8x7B) so paired current and prior billing statements could be ingested un-chunked without breaking cross-table dependencies.",
    "Engineered a stateful LangGraph pipeline (Intent Classification → Entity Extraction → Comparative Reasoning) deployed through NVIDIA NIM + TensorRT-LLM with dynamically routed LoRA adapters.",
    "Cleared a high-volume daily dispute backlog in under one hour of batch compute on a 4-node cluster (32× NVIDIA H100 GPUs), achieving >95% accuracy in production with recall tracking toward >98%.",
  ],
  toc: [
    { id: "problem-constraints", label: "Problem & Architectural Constraints" },
    { id: "model-sft", label: "Model Selection & Fine-Tuning" },
    { id: "agentic-serving", label: "Agentic Orchestration & Multi-LoRA" },
    { id: "inference-opt", label: "FP8 & Batch Throughput Optimizations" },
    { id: "impact-qualifications", label: "Business Impact & Qualifications" },
    { id: "references", label: "Official Public References" },
  ],
  problemConstraints: {
    narrative:
      "Led an eight-engineer team from pre-sales through production to architect a high-throughput billing-dispute resolution system for a large telecom provider. The workflow had to reconcile long, paired current and prior billing statements—frequently exceeding 100 pages per statement—while preserving cross-document and cross-table dependencies that standard chunked vector RAG approaches fragmented.",
    constraints: [
      "Legacy manual review cycles carried an extended resolution turnaround, creating customer churn and service-disconnection risk.",
      "Line-item reconciliation required correlating charges, credits, and usage tables across paired current and prior billing documents simultaneously.",
      "Compute was bounded to a 4-node on-premises cluster (32× NVIDIA H100 GPUs), shifting the objective from single-stream online latency to maximum aggregate batch throughput.",
    ],
  },
  modelSelection: {
    chosenModel: "Microsoft Phi-3-medium-128k (14B SLM)",
    comparedAgainst: ["Llama 3 70B", "Mixtral 8x7B"],
    rationale: [
      "Native 128k context window enabled un-chunked ingestion of paired billing statements, preserving long-range cross-table dependencies essential for line-item reconciliation.",
      "Smaller 14B parameter footprint allowed substantially higher batch density per H100 GPU than 70B+ alternatives once quantized.",
      "Executed Supervised Fine-Tuning (SFT) using stratified sampling across imbalanced dispute categories to establish a consistent domain reasoning baseline.",
    ],
  },
  agenticServing: {
    steps: [
      {
        stage: "Step 1 — Intent Classification Adapter",
        detail: "Identifies the dispute category and routes downstream extraction schemas without duplicating base model weights.",
      },
      {
        stage: "Step 2 — Entity Extraction Adapter",
        detail: "Extracts structured line-item charges, plan deltas, tax rows, and adjustment entries from paired statements.",
      },
      {
        stage: "Step 3 — Comparative Reasoning Adapter",
        detail: "Reconciles current-vs-prior statement differences and produces auditable dispute determinations.",
      },
    ],
    runtimeDesign:
      "Deployed the stateful LangGraph workflow via NVIDIA NIM with TensorRT-LLM as the inference backend. A shared Phi-3-medium-128k base model remained resident in GPU memory while each LangGraph state transition dynamically selected its task-specific LoRA adapter per request. Execution shifted from interactive online serving to high-density offline batch processing to keep H100 Tensor Cores saturated.",
  },
  optimizations: [
    {
      title: "FP8 Post-Training Quantization (PTQ)",
      summary:
        "Applied FP8 PTQ via NVIDIA Model Optimizer (ModelOpt) and TensorRT-LLM targeting Hopper FP8 Tensor Cores, reducing raw model-weight storage from ~28 GB (BF16) to ~14 GB (FP8).",
      caveat:
        "Note: Raw weight storage is not total GPU VRAM—KV cache, intermediate activations, LoRA adapters, and runtime buffers require additional memory headroom.",
    },
    {
      title: "FP8 KV Cache & Paged Attention",
      summary:
        "Enabled FP8 KV-cache quantization and Paged Attention in TensorRT-LLM, reducing the per-token KV-memory footprint by approximately 50% under the configured FP8 precision.",
      caveat:
        "Sustained high-density batches across long paired billing contexts without static contiguous memory fragmentation.",
    },
    {
      title: "Chunked Prefill & In-Flight Batching",
      summary:
        "Partitioned large prompt ingestions into smaller prefill compute blocks and interleaved active decode steps, preventing long prefills from blocking in-flight decode throughput.",
      caveat: "Maintained high SM occupancy across mixed prompt/decode stages in offline batch runs.",
    },
    {
      title: "Prefix Caching (KV Cache Reuse)",
      summary:
        "Enabled TensorRT-LLM KV Cache Reuse for shared system instructions and repeated document-context prefixes across sequential LangGraph reasoning hops.",
      caveat:
        "Realized compute savings depend on exact prefix matches, cache hit rates, cache residency, and eviction dynamics.",
    },
  ],
  impact: {
    metrics: [
      { label: "Batch Compute Window", value: "< 1 Hour", note: "Offline batch compute time for daily backlog on 32× H100 GPUs" },
      { label: "Production Accuracy", value: "> 95%", note: "Measured in production deployment" },
      { label: "Recall Trajectory", value: "Tracking > 98%", note: "Ongoing recall trend; not a completed >98% guarantee" },
    ],
    qualifications: [
      "Under one hour refers specifically to automated batch compute time on the 32× H100 cluster, not necessarily total end-to-end customer service resolution time or contractual SLA.",
      "Recall is accurately described as tracking toward >98%, distinct from the >95% production accuracy achieved.",
      "Customer identity, geography, exact daily dispute volumes, dispute-category counts, and exact token-volume calculations remain strictly anonymous.",
    ],
  },
  stack: [
    "Microsoft Phi-3-medium-128k (14B)",
    "LangGraph",
    "NVIDIA NIM",
    "TensorRT-LLM",
    "NVIDIA ModelOpt (FP8 PTQ)",
    "FP8 KV Cache & Paged Attention",
    "Multi-LoRA Dynamic Routing",
    "Chunked Prefill & In-Flight Batching",
    "KV Cache Reuse",
    "4-Node 32× NVIDIA H100 Cluster",
  ],
  references: [
    { label: "microsoft/Phi-3-medium-128k-instruct Model Card", url: "https://huggingface.co/microsoft/Phi-3-medium-128k-instruct" },
    { label: "NVIDIA Model Optimizer (ModelOpt)", url: "https://github.com/NVIDIA/Model-Optimizer" },
    { label: "NVIDIA NIM for LLMs Overview", url: "https://docs.nvidia.com/nim/large-language-models/about-nim-llm/overview" },
    { label: "TensorRT-LLM KV Cache & Reuse Docs", url: "https://github.com/NVIDIA/TensorRT-LLM/blob/main/docs/source/features/kvcache.md" },
    { label: "LangGraph Documentation", url: "https://docs.langchain.com/oss/python/langgraph/overview" },
  ],
};
