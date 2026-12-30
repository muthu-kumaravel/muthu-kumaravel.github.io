// Interactive 3D Technical Exhibition Data
// Independent conceptual and educational visualizations (not project case studies or customer telemetry).

export const exhibits = [
  {
    id: 'muse-spark-oss',
    shortTitle: 'Muse Spark OSS',
    title: 'Muse Spark Open (816B-A42B) Multimodal MoE Architecture',
    subtitle:
      'Architectural visualization of Meta’s open-weight Muse Spark Open (~816B total / ~42B active, 1M context)—open-weight sibling to the proprietary Muse Spark 1.2 API tier.',
    classification: 'Public Open-Weight Architecture Visualization',
    overviewCam: { x: 0, y: 4.6, z: 20.4 },
    overviewTarget: { x: 0, y: -0.4, z: 0 },
    publicReference: {
      label: 'meta-models/Muse-Spark-Open-816B-A42B (Hugging Face)',
      url: 'https://huggingface.co/meta-models/Muse-Spark-Open-816B-A42B',
    },
    overview: {
      whatYoureLookingAt:
        'A left-to-right 3D architectural breakdown of Muse Spark Open: unified Text/Vision/Audio perception towers feeding 62 hybrid Transformer-MoE layers (46 sliding-window layers interleaved with 16 global full-attention layers), 256-expert top-8 routing, and 1M-context compressed KV serving.',
      howItConnects:
        'Multimodal patch and token embeddings enter a 3:1 hybrid attention stack (3 sliding-window layers per 1 global attention layer), pass through top-8 sparse MoE routing at every layer, and project to next-token logits.',
      technicalExplanation:
        'While proprietary hosted iterations like Muse Spark 1.2 keep exact weight specs closed, the open-weight Muse Spark Open (816B-A42B) model card documents 62 layers combining 46 local 2,048-token sliding-window layers (with adjacent-pair RoPE) and 16 full global attention layers (every 4th layer plus final layer), GQA (128 Q / 16 KV heads, head dim 64), QK-norm, gated attention, and 256 routed experts (top-8 active = ~42B active parameters).',
      whyItMatters:
        'Interleaving 2k sliding-window layers with periodic full-attention layers and tight GQA (128:16) shrinks KV-cache memory (~3.7× reduction at 128k context), making a 1,048,576-token native multimodal context practical to serve.',
    },
    components: [
      {
        id: 'perception-encoders',
        label: 'Multimodal Perception Towers (Text, NaViT Vision & Audio)',
        shortLabel: 'Perception',
        role: 'Native Interleaved Input Encoding',
        accentHex: '#38bdf8',
        focusCam: { x: -8.2, y: 2.8, z: 7.4 },
        focusTarget: { x: -6.4, y: -0.2, z: 0 },
        connectedIds: ['sliding-window-attn'],
        whatYoureLookingAt:
          'Three parallel input towers on the left—a layered NaViT vision encoder stack, audio waveform filter columns, and subword text rails—merging into one unified hidden sequence.',
        howItConnects: {
          receives: 'Raw interleaved text tokens, image/video spatial patches, and audio waveforms.',
          produces: 'Projected multimodal embeddings mapped into the shared 62-layer backbone space.',
          peers: ['46× Sliding-Window Attn'],
        },
        technicalExplanation:
          'Rather than bolting external captioners onto a text LLM, Muse Spark Open integrates dedicated perception encoders (including a 50-layer NaViT-based vision encoder and audio encoder) directly ahead of the MoE language backbone over a 1M-token context window.',
        whyItMatters:
          'Unified early fusion preserves fine-grained spatial, visual, and temporal cues across documents, UI screenshots, video, and code without lossy OCR middlemen.',
      },
      {
        id: 'sliding-window-attn',
        label: 'Sliding-Window Attention (46 / 62 Layers · 2k Window)',
        shortLabel: 'Sliding Attn',
        role: 'Local Context & Adjacent-Pair RoPE',
        accentHex: '#60a5fa',
        focusCam: { x: -4.2, y: 3.0, z: 7.2 },
        focusTarget: { x: -3.2, y: -0.2, z: 0 },
        connectedIds: ['perception-encoders', 'global-attention'],
        whatYoureLookingAt:
          'A banded diagonal causal attention mask (lit only inside the rolling 2,048-token window while older history stays masked) paired with adjacent-pair RoPE rings and compact 128Q:16KV GQA reduction rails.',
        howItConnects: {
          receives: 'Unified embeddings and hidden states from perception or prior backbone blocks.',
          produces: 'Local dependency features routed forward with constant-bounded window KV state.',
          peers: ['Perception Towers', '16× Global Attn'],
        },
        technicalExplanation:
          '46 of the 62 Transformer layers apply a local 2,048-token sliding causal mask paired with adjacent-pair Rotary Position Embeddings (RoPE) and GQA (128 query heads sharing 16 KV heads, head dim 64) with QK-normalization.',
        whyItMatters:
          'Restricting nearly three-quarters of layers to a 2k rolling KV window prevents KV-cache memory from scaling linearly across 1M tokens.',
      },
      {
        id: 'global-attention',
        label: 'Global Full Attention (16 / 62 Layers · Every 4th + Final)',
        shortLabel: 'Global Attn',
        role: 'Long-Horizon 1M-Token Synthesis',
        accentHex: '#818cf8',
        focusCam: { x: 0.0, y: 3.2, z: 7.4 },
        focusTarget: { x: 0.0, y: -0.2, z: 0 },
        connectedIds: ['sliding-window-attn', 'sparse-moe-routing'],
        whatYoureLookingAt:
          'A full lower-triangular causal attention matrix with an overhead gold residual skip bridge and gated QK/Output-Norm manifold bridging the entire sequence.',
        howItConnects: {
          receives: 'Local representations accumulated across groups of sliding-window blocks.',
          produces: 'Long-range cross-file and cross-modal dependencies across up to 1,048,576 tokens.',
          peers: ['46× Sliding-Window Attn', '256-Expert MoE'],
        },
        technicalExplanation:
          'Placed at every 4th layer plus the final layer (16 layers total), global attention evaluates full causal dependencies across the entire sequence without sliding truncation, stabilized by QK-norm, output normalization, and gated attention projections.',
        whyItMatters:
          'Periodic global layers anchor distant code definitions, video frames, and multi-file tool histories that fall outside a 2k local window.',
      },
      {
        id: 'sparse-moe-routing',
        label: 'Sparse MoE Backbone (256 Experts · Top-8 Active · ~42B/816B)',
        shortLabel: '256-MoE (Top-8)',
        role: 'Conditional Compute Routing (~42B Active)',
        accentHex: '#c084fc',
        focusCam: { x: 4.2, y: 3.4, z: 7.6 },
        focusTarget: { x: 3.2, y: -0.2, z: 0 },
        connectedIds: ['global-attention', 'long-context-kv-head'],
        whatYoureLookingAt:
          'A gold router core dispatching tokens into a dense bank of routed expert blades where 8 selected experts illuminate brightly while standby experts remain idle.',
        howItConnects: {
          receives: 'Post-attention hidden states plus gating scores for all 256 routed experts.',
          produces: 'Weighted top-8 expert outputs summed back into the residual stream (~42B active FLOPs/token).',
          peers: ['16× Global Attn', '1M KV & Logits'],
        },
        technicalExplanation:
          'By partitioning feed-forward capacity into 256 routed experts and activating only top-8 per token, Muse Spark Open stores ~816B total parameters of knowledge while executing ~42B active parameters per forward token step.',
        whyItMatters:
          'Decouples total model knowledge capacity (~816B) from per-token inference compute (~42B), enabling quantized variants (e.g. NVFP4 ~537 GB) to fit tightly on modern multi-GPU nodes.',
      },
      {
        id: 'long-context-kv-head',
        label: '1M-Context KV Footprint & Autoregressive Logit Head',
        shortLabel: '1M KV & Head',
        role: 'Compressed Serving & Token Emission',
        accentHex: '#34d399',
        focusCam: { x: 8.2, y: 2.8, z: 7.4 },
        focusTarget: { x: 6.4, y: -0.2, z: 0 },
        connectedIds: ['sparse-moe-routing'],
        whatYoureLookingAt:
          'Compressed KV-cache memory slabs (~3.7× smaller footprint at 128k context) paired with quantized weight tiers (BF16 / NVFP4) and the final softmax logit bar spectrum.',
        howItConnects: {
          receives: 'Final normalized backbone states and cross-layer compressed GQA KV tensors.',
          produces: 'Next-token probability distributions for reasoning, code edits, and structured tool calls.',
          peers: ['256-Expert MoE'],
        },
        technicalExplanation:
          'Combining 46 sliding-window layers, 16 KV heads (128:16 GQA), and FP8/NVFP4 quantization yields roughly a 3.7× KV-cache reduction at 128k context compared to unoptimized full-attention layouts, scaling up to 1,048,576 tokens.',
        whyItMatters:
          'Long-horizon coding and agentic tool loops spend most memory bandwidth reading KV cache—shrinking KV footprint directly governs batch concurrency and throughput.',
      },
    ],
  },
  {
    id: 'gpu-architecture',
    shortTitle: 'Accelerator Silicon',
    title: 'Accelerator Compute & Memory Hierarchy',
    subtitle:
      'Conceptual grouping of memory tiers, fast on-chip SRAM, parallel matrix execution tiles, and high-speed interconnects.',
    classification: 'Conceptual Visualization (Distinct from Physical Die Layouts)',
    overviewCam: { x: 8.5, y: 7.2, z: 12.0 },
    overviewTarget: { x: 0, y: 0.2, z: 0 },
    publicReference: {
      label: 'JAX Pallas Hardware & Memory Hierarchy Concepts',
      url: 'https://docs.jax.dev/en/latest/pallas/tpu/hardware.html',
    },
    overview: {
      whatYoureLookingAt:
        'A layered hardware cutaway moving from slower, high-capacity external memory inward to tiny, ultra-fast on-chip buffers feeding a grid of matrix cores.',
      howItConnects:
        'Data stages upward from Host DRAM into High-Bandwidth Memory (HBM), streams into on-chip SRAM/scratchpads, executes in matrix arrays, and synchronizes across chips via interconnect links.',
      technicalExplanation:
        'AI accelerators are governed by the roofline balance between arithmetic throughput (FLOP/s) and memory bandwidth (bytes/s). Fusing operations in fast on-chip SRAM minimizes costly round trips to external HBM.',
      whyItMatters:
        'Kernel engineering and compiler fusion exist precisely to keep matrix units busy rather than waiting on memory transfers.',
    },
    components: [
      {
        id: 'host-dram',
        label: 'Host Memory & PCIe Staging',
        shortLabel: 'Host DRAM',
        role: 'Data Ingestion & Control Plane',
        accentHex: '#64748b',
        focusCam: { x: -6.2, y: 4.5, z: 8.0 },
        focusTarget: { x: -4.8, y: -1.2, z: 0 },
        connectedIds: ['hbm-stacks'],
        whatYoureLookingAt:
          'The outer base slab on the left represents general-purpose CPU host memory where datasets, token batches, and launch commands originate.',
        howItConnects: {
          receives: 'Input batches from storage or network queues on the host CPU.',
          produces: 'Asynchronous DMA transfers into accelerator High-Bandwidth Memory.',
          peers: ['HBM Stacks'],
        },
        technicalExplanation:
          'Host-to-device PCIe bandwidth is orders of magnitude slower than on-package HBM. Asynchronous prefetching and double-buffering overlap host input pipelines with device execution.',
        whyItMatters:
          'Stalled input pipelines or frequent host synchronization can leave expensive accelerator cores idle.',
      },
      {
        id: 'hbm-stacks',
        label: 'High-Bandwidth Memory (HBM)',
        shortLabel: 'HBM Tier',
        role: 'Primary Model & KV-Cache Capacity',
        accentHex: '#38bdf8',
        focusCam: { x: 0.5, y: 4.8, z: 8.8 },
        focusTarget: { x: 0, y: -0.6, z: -2.4 },
        connectedIds: ['host-dram', 'sram-cache'],
        whatYoureLookingAt:
          'The four stacked blue memory towers flanking the processor package store model weights, optimizer states, activations, and attention caches.',
        howItConnects: {
          receives: 'Staged weights/batches from Host DRAM or remote collective updates.',
          produces: 'Contiguous memory tiles streamed into fast on-chip SRAM.',
          peers: ['Host DRAM', 'On-Chip SRAM'],
        },
        technicalExplanation:
          'HBM uses wide, vertically stacked silicon interfaces to achieve far higher bandwidth than commodity DDR, though its capacity remains finite—motivating quantization, sharding, and rematerialization.',
        whyItMatters:
          'Deciding what lives in HBM versus recomputing activations or quantizing weights directly determines maximum model size and batch density.',
      },
      {
        id: 'sram-cache',
        label: 'On-Chip SRAM / Scratchpad',
        shortLabel: 'On-Chip SRAM',
        role: 'High-Speed Kernel Tiling Buffer',
        accentHex: '#a78bfa',
        focusCam: { x: 4.2, y: 3.6, z: 6.8 },
        focusTarget: { x: 0, y: 0.15, z: 0 },
        connectedIds: ['hbm-stacks', 'tensor-cores'],
        whatYoureLookingAt:
          'The translucent violet staging plane sitting immediately beneath the matrix cores represents software- or hardware-managed on-die SRAM.',
        howItConnects: {
          receives: 'Pipelined data blocks loaded via DMA from surrounding HBM stacks.',
          produces: 'Immediate operand tiles consumed by matrix/vector execution units.',
          peers: ['HBM Tier', 'Matrix Compute Array'],
        },
        technicalExplanation:
          'Custom kernels (such as FlashAttention or Pallas tiled kernels) partition matrices into small tiles that fit entirely inside on-chip SRAM/VMEM, performing multi-step math before writing final results back to HBM.',
        whyItMatters:
          'Tiling eliminates redundant HBM reads/writes, turning memory-bound attention or sparse routing operations into compute-efficient kernels.',
      },
      {
        id: 'tensor-cores',
        label: 'Matrix / Tensor Compute Array',
        shortLabel: 'Matrix Cores',
        role: 'Parallel Systolic & Warp Execution',
        accentHex: '#22d3ee',
        focusCam: { x: 2.8, y: 4.6, z: 5.8 },
        focusTarget: { x: 0, y: 0.85, z: 0 },
        connectedIds: ['sram-cache', 'interconnect-bus'],
        whatYoureLookingAt:
          'The central 4×4 grid of glowing cyan blocks depicts parallel matrix-multiplication engines operating simultaneously on tiled operands.',
        howItConnects: {
          receives: 'Operand tiles from On-Chip SRAM and control instructions.',
          produces: 'Accumulated matrix outputs written back to SRAM/HBM or routed to collectives.',
          peers: ['On-Chip SRAM', 'Interconnect Fabric'],
        },
        technicalExplanation:
          'Matrix cores (Tensor Cores or systolic MXUs) execute dense fused multiply-accumulate operations in reduced precision formats (like BF16 or FP8) to deliver high arithmetic density per clock cycle.',
        whyItMatters:
          'Keeping these matrix arrays fed with contiguous, well-aligned tiles is the core objective of compiler fusion and kernel tuning.',
      },
      {
        id: 'interconnect-bus',
        label: 'Device-to-Device Interconnect',
        shortLabel: 'Interconnect',
        role: 'Multi-Chip Collective Synchronization',
        accentHex: '#34d399',
        focusCam: { x: 6.4, y: 4.2, z: 8.2 },
        focusTarget: { x: 4.4, y: 0.2, z: 0 },
        connectedIds: ['tensor-cores'],
        whatYoureLookingAt:
          'The high-speed optical/bridge rails exiting the right side connect multiple accelerators together so large models can split across many chips.',
        howItConnects: {
          receives: 'Partial gradients, sharded activations, or routed MoE tokens from local compute.',
          produces: 'Synchronized tensors exchanged across neighboring chips via All-Reduce / All-to-All.',
          peers: ['Matrix Compute Array'],
        },
        technicalExplanation:
          'Fast chip-to-chip links (such as NVLink or TPU ICI) allow tensor, context, and expert parallelism without stalling on slower datacenter Ethernet networks.',
        whyItMatters:
          'Aligning model sharding boundaries with physical interconnect speed keeps distributed clusters scaling smoothly.',
      },
    ],
  },
  {
    id: 'multi-agent-graph',
    shortTitle: 'Multi-Agent Graph',
    title: 'Multi-Agent AI & Tool Orchestration Graph',
    subtitle:
      'Conceptual state graph illustrating conditional routing, specialized reasoning nodes, tool invocations, and shared state persistence.',
    classification: 'Conceptual Visualization',
    overviewCam: { x: 0, y: 6.5, z: 13.5 },
    overviewTarget: { x: 0, y: 0, z: 0 },
    publicReference: {
      label: 'Stateful Agent Graph Concepts (LangGraph)',
      url: 'https://docs.langchain.com/oss/python/langgraph/overview',
    },
    overview: {
      whatYoureLookingAt:
        'A network of distinct AI components—a central router, specialized worker agents, external tool endpoints, and a shared memory plane—exchanging structured messages.',
      howItConnects:
        'Requests enter the central orchestrator, loop through planning, tool calls, and shared state updates, and pass through verification before final response emission.',
      technicalExplanation:
        'Stateful agentic architectures model workflows as directed graphs with explicit state schemas, conditional edges, and bounded retry loops rather than unguided single-prompt chains.',
      whyItMatters:
        'Breaking complex reasoning into verifiable state transitions improves reliability, observability, and specialized adapter/tool routing.',
    },
    components: [
      {
        id: 'orchestrator',
        label: 'Orchestrator & Conditional Router',
        shortLabel: 'Orchestrator',
        role: 'State Machine & Control Flow',
        accentHex: '#38bdf8',
        focusCam: { x: 0, y: 4.5, z: 7.2 },
        focusTarget: { x: 0, y: 1.4, z: 0 },
        connectedIds: ['planner-agent', 'shared-state', 'verifier-agent'],
        whatYoureLookingAt:
          'The central octahedral hub at the top coordinates which specialist node runs next based on the current task state.',
        howItConnects: {
          receives: 'User intent and updated state snapshots from completed graph nodes.',
          produces: 'Conditional dispatch signals routing work to planners, tools, or verification.',
          peers: ['Planner Agent', 'Shared State', 'Verifier Agent'],
        },
        technicalExplanation:
          'Implements deterministic or model-assisted routing edges over a typed state object, enforcing step budgets, fallback paths, and human-in-the-loop checkpoints.',
        whyItMatters:
          'Prevents open-ended agent loops and keeps multi-step workflows auditable.',
      },
      {
        id: 'planner-agent',
        label: 'Planner & Specialist Agents',
        shortLabel: 'Planner',
        role: 'Task Decomposition & Reasoning',
        accentHex: '#a78bfa',
        focusCam: { x: -6.2, y: 3.4, z: 7.2 },
        focusTarget: { x: -3.6, y: 0.6, z: 0.8 },
        connectedIds: ['orchestrator', 'tool-sandbox', 'shared-state'],
        whatYoureLookingAt:
          'The cluster of violet nodes on the left breaks broad problems into structured sub-tasks and selects which tools to query.',
        howItConnects: {
          receives: 'Task directives and relevant context slices from the Orchestrator and Shared State.',
          produces: 'Structured tool-call schemas, SQL/API queries, or candidate reasoning steps.',
          peers: ['Orchestrator', 'Tool Endpoints', 'Shared State'],
        },
        technicalExplanation:
          'Specialist nodes can run targeted prompts or dynamically selected LoRA adapters over a shared base language model, focusing capacity on narrow skills like classification or entity extraction.',
        whyItMatters:
          'Specialization narrows each step’s failure modes compared to asking one monolithic prompt to solve everything at once.',
      },
      {
        id: 'tool-sandbox',
        label: 'External Tools & Retrieval',
        shortLabel: 'Tools / RAG',
        role: 'Grounded Execution & Search',
        accentHex: '#fbbf24',
        focusCam: { x: -3.2, y: 3.0, z: 8.6 },
        focusTarget: { x: -2.2, y: -0.6, z: 3.4 },
        connectedIds: ['planner-agent', 'shared-state'],
        whatYoureLookingAt:
          'The amber satellite nodes in the foreground represent deterministic APIs, vector databases, or sandboxes supplying grounded external facts.',
        howItConnects: {
          receives: 'Validated structured parameters from Planner / Specialist agents.',
          produces: 'Structured observations, retrieved passages, or deterministic computation outputs.',
          peers: ['Planner Agent', 'Shared State'],
        },
        technicalExplanation:
          'Schema-validated tool execution isolates side effects, enforces permission boundaries, and anchors model outputs in live retrieved data rather than parametric memory alone.',
        whyItMatters:
          'Grounding reasoning in deterministic tool outputs dramatically lowers hallucination risk.',
      },
      {
        id: 'shared-state',
        label: 'Shared State & Memory Store',
        shortLabel: 'Shared State',
        role: 'Persistent Context & Checkpointing',
        accentHex: '#22d3ee',
        focusCam: { x: 0, y: 2.2, z: 8.2 },
        focusTarget: { x: 0, y: -1.8, z: 0 },
        connectedIds: ['orchestrator', 'planner-agent', 'tool-sandbox', 'verifier-agent'],
        whatYoureLookingAt:
          'The broad cyan foundation slab underneath acts as a shared whiteboard where every step records intermediate findings cleanly.',
        howItConnects: {
          receives: 'Incremental state patches and tool results from every active graph node.',
          produces: 'Consistent context snapshots readable by downstream reasoning and verification nodes.',
          peers: ['All Agent Nodes'],
        },
        technicalExplanation:
          'Checkpointed state graphs support pause/resume semantics, replay debugging, and prefix caching when long shared instructions or documents remain invariant across steps.',
        whyItMatters:
          'Shared state avoids losing crucial context between handoffs while keeping prompts compact and cache-friendly.',
      },
      {
        id: 'verifier-agent',
        label: 'Verifier & Output Synthesizer',
        shortLabel: 'Verifier',
        role: 'Guardrails & Final Validation',
        accentHex: '#34d399',
        focusCam: { x: 6.2, y: 3.4, z: 7.2 },
        focusTarget: { x: 3.6, y: 0.6, z: 0.8 },
        connectedIds: ['orchestrator', 'shared-state'],
        whatYoureLookingAt:
          'The emerald node on the right cross-checks intermediate findings against constraints before assembling the final structured answer.',
        howItConnects: {
          receives: 'Accumulated evidence, tool outputs, and draft conclusions from Shared State.',
          produces: 'Verified responses or structured retry feedback routed back to the Orchestrator.',
          peers: ['Orchestrator', 'Shared State'],
        },
        technicalExplanation:
          'Validation gates verify schema conformance, citation consistency, and policy guardrails prior to downstream emission.',
        whyItMatters:
          'Explicit verification turns probabilistic generation into a dependable software component.',
      },
    ],
  },
  {
    id: 'distributed-network',
    shortTitle: 'Distributed Network',
    title: 'Distributed Compute Ring & Collective Fabric',
    subtitle:
      'Conceptual cluster topology demonstrating coordinated workers, ring collectives, cross-node mesh routing, and state persistence.',
    classification: 'Conceptual Visualization',
    overviewCam: { x: 0, y: 7.2, z: 13.5 },
    overviewTarget: { x: 0, y: -0.2, z: 0 },
    overview: {
      whatYoureLookingAt:
        'A ring of synchronized compute nodes linked horizontally for collective communication, coordinated from above and backed by persistent storage below.',
      howItConnects:
        'A control plane schedules jobs across worker nodes; workers exchange parameters and activations along ring and chord paths while writing asynchronous snapshots to storage.',
      technicalExplanation:
        'Large-scale distributed ML splits models and data across many machines using orthogonal parallelism axes—coordinating collective reductions over high-bandwidth fabrics.',
      whyItMatters:
        'Balanced topology design ensures communication overhead overlaps cleanly with computation instead of idling the cluster.',
    },
    components: [
      {
        id: 'coordinator',
        label: 'Control Plane & Scheduler',
        shortLabel: 'Scheduler',
        role: 'Job Orchestration & Health',
        accentHex: '#38bdf8',
        focusCam: { x: 0, y: 5.2, z: 7.4 },
        focusTarget: { x: 0, y: 2.6, z: 0 },
        connectedIds: ['compute-workers'],
        whatYoureLookingAt:
          'The central top beacon oversees worker placement, gang scheduling, and fault recovery across the cluster.',
        howItConnects: {
          receives: 'Workload manifests, queue priorities, and worker heartbeat telemetry.',
          produces: 'Coordinated gang-scheduled assignments and topology-aware placements.',
          peers: ['Compute Workers'],
        },
        technicalExplanation:
          'Topology-aware schedulers ensure tightly coupled workers land on adjacent high-bandwidth slices or rack domains before initiating distributed execution.',
        whyItMatters:
          'Gang scheduling avoids partial allocations holding idle resources while waiting for missing peers.',
      },
      {
        id: 'compute-workers',
        label: 'Synchronized Compute Nodes',
        shortLabel: 'Workers',
        role: 'Parallel Execution Ranks',
        accentHex: '#22d3ee',
        focusCam: { x: -6.5, y: 3.6, z: 8.2 },
        focusTarget: { x: -3.8, y: 0, z: 1.8 },
        connectedIds: ['coordinator', 'ring-collectives', 'mesh-routing', 'checkpoint-store'],
        whatYoureLookingAt:
          'The six hexagonal pillars arranged in a circle each process a shard of data or model weights in lockstep.',
        howItConnects: {
          receives: 'Scheduled partitions, data shards, and collective synchronization updates.',
          produces: 'Local compute outputs, gradient shards, and periodic checkpoints.',
          peers: ['Scheduler', 'Ring Links', 'Mesh Routing', 'Checkpoint Sink'],
        },
        technicalExplanation:
          'Each worker holds a designated rank in the multi-dimensional process mesh, running identical SPMD programs over distinct slices of tensors or experts.',
        whyItMatters:
          'Balanced per-rank memory and compute prevent a single straggler node from pacing the entire cluster.',
      },
      {
        id: 'ring-collectives',
        label: 'Ring All-Reduce Links',
        shortLabel: 'Ring Links',
        role: 'Nearest-Neighbor Collective Flow',
        accentHex: '#818cf8',
        focusCam: { x: 0, y: 4.5, z: 9.0 },
        focusTarget: { x: 0, y: 0.2, z: 3.2 },
        connectedIds: ['compute-workers'],
        whatYoureLookingAt:
          'The outer glowing ring tracks circular neighbor-to-neighbor traffic used to aggregate gradients or sharded weights evenly.',
        howItConnects: {
          receives: 'Local tensor chunks from each worker rank.',
          produces: 'Globally reduced or gathered tensor slices returned to all participating nodes.',
          peers: ['Compute Workers'],
        },
        technicalExplanation:
          'Ring collectives (Reduce-Scatter followed by All-Gather) split large tensors into N chunks and pass them simultaneously around the ring so every link stays busy.',
        whyItMatters:
          'Ring algorithms achieve bandwidth utilization nearly independent of cluster size for large messages.',
      },
      {
        id: 'mesh-routing',
        label: 'Cross-Node Mesh Routing',
        shortLabel: 'Mesh Routing',
        role: 'All-to-All & Point-to-Point Dispatch',
        accentHex: '#c084fc',
        focusCam: { x: 5.8, y: 3.8, z: 7.4 },
        focusTarget: { x: 0, y: 0, z: 0 },
        connectedIds: ['compute-workers'],
        whatYoureLookingAt:
          'The diagonal chord paths cutting across the interior illustrate direct node-to-node routing such as sparse expert dispatch.',
        howItConnects: {
          receives: 'Routed activation packets targeted at specific remote worker ranks.',
          produces: 'Dispatched payloads delivered directly across mesh shortcuts and combined back.',
          peers: ['Compute Workers'],
        },
        technicalExplanation:
          'Unlike uniform reductions, All-to-All exchanges send distinct data subsets between arbitrary node pairs—sensitive to bisection bandwidth and load balance.',
        whyItMatters:
          'Cross-node mesh efficiency decides how well sparse architectures scale across multi-host fabrics.',
      },
      {
        id: 'checkpoint-store',
        label: 'Distributed Checkpoint Sink',
        shortLabel: 'Storage Sink',
        role: 'Asynchronous Durability Layer',
        accentHex: '#34d399',
        focusCam: { x: 0, y: 1.5, z: 8.6 },
        focusTarget: { x: 0, y: -2.4, z: 0 },
        connectedIds: ['compute-workers'],
        whatYoureLookingAt:
          'The lower emerald storage disc catches asynchronous state snapshots from workers without halting ongoing cluster execution.',
        howItConnects: {
          receives: 'Background-serialized sharded weights and optimizer states from worker ranks.',
          produces: 'Durable recovery points for elastic restarts and post-run archival.',
          peers: ['Compute Workers'],
        },
        technicalExplanation:
          'Staging checkpoints in host RAM and flushing asynchronously to high-throughput parallel filesystems prevents slow storage I/O from interrupting accelerator compute steps.',
        whyItMatters:
          'Fast non-blocking checkpoints protect long distributed runs against hardware preemption without sacrificing cluster goodput.',
      },
    ],
  },
];
