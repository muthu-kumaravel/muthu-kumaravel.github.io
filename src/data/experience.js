export const experience = [
  {
    id: "google",
    company: "Google (GCP)",
    domain: "google.com",
    role: "Customer Engineer, AI Infrastructure",
    period: "June 2025 – April 2026",
    location: "Bangalore",
    badge: null,
    disclosureNote:
      "Confidentiality & Scope Note: The architectures, cluster topologies, and performance ranges shown are sanitized, representative references drawn from real POC and pre-training engagements rather than literal customer workloads as-is. Customer identities, proprietary configurations, and internal parameters are masked, and cost/throughput ranges reflect evaluated POC assumptions.",
    summary:
      "Served as an AI Infrastructure Specialist for large-scale open-weight LLM pre-training and multimodal inference workloads, aligning deep systems engineering with GTM strategy to help enterprises maximize price-performance across Google Cloud TPUs and GPUs.",
    highlights: [
      "TPU Pre-Training & Tiered Storage: Architected multi-model pre-training at 1,024-chip scale on Google Cloud TPU v6e (Trillium) via GKE and XPK (Kueue/JobSet); tuned MaxText recipes to achieve 35–45% MFU across evaluated dense and MoE workloads, with selected POCs indicating an estimated 10–25% lower training cost than comparable H100/H200 configurations under GCP on-demand pricing assumptions.",
      "Scaled TPU Inference Optimization: Matched H100-equivalent aggregate BF16 inference throughput using ~1.3 TPU v6e chip-equivalents (~75–80% of H100 per-chip throughput), delivering ~3.1× performance per dollar (~68% lower cost) on selected open-weight LLM POCs under GCP on-demand pricing; benchmarked vLLM JAX & JetStream, extended SGLang-JAX, and wrote targeted Pallas hot-path kernels.",
      "MoE Model Enablement & Custom Kernels: Collaborated with internal engineering teams (March–April 2026) to add MaxText support for Qwen3.5-35B-A3B and Kimi K2.5 language backbones, implementing a chunked Gated DeltaNet Pallas kernel with custom forward/backward paths plus Flax/Optax MuonClip and expert-parallel sharding recipes.",
      "Multi-Host Profiling, Goodput & XLA Tuning: Executed repeatable profiling sweeps for context parallelism, FSDP/expert sharding, rematerialization, and ICI/DCN collective overlap; instrumented MaxText Goodput and multi-host XProf telemetry to isolate MXU/VPU, infeed, host-sync, and Megascale collective bottlenecks.",
      "Multimodal Serving & GKE Burst Orchestration: Deployed GPU-backed text, image, video, and diffusion serving stacks (vLLM, SGLang, NVIDIA Triton Inference Server, Ray Serve) on GKE with Kueue, Custom Compute Classes (CCC), and DWS across NVIDIA RTX PRO 6000 Blackwell and L4 GPUs.",
      "Pre-Sales, TCO Modeling & GTM Impact: Contributed to winning and onboarding a major enterprise TPU engagement through greenfield costing and a Training-Time & Overhead Calculator modeling checkpoint I/O, storage tiering, and ICI/DCN overheads.",
    ],
    modalSections: [
      {
        title: "TPU Pre-Training & Tiered Storage",
        items: [
          "Architected multi-model pre-training at 1,024-chip scale on Google Cloud TPU v6e (Trillium), orchestrated on GKE through XPK (Kueue/JobSet).",
          "Tuned MaxText recipes to achieve 35–45% MFU across evaluated dense and MoE workloads (results reported across evaluated workloads, not assigned per model).",
          "Selected workload POCs indicated an estimated 10–25% lower training cost than comparable H100/H200 configurations under GCP on-demand pricing assumptions.",
          "Paired Managed Lustre for active runs with Orbax asynchronous checkpointing, automated offload of older checkpoints to GCS, and lifecycle-based Lustre cleanup to manage storage footprint.",
        ],
      },
      {
        title: "Scaled TPU Inference Optimization",
        items: [
          "Matched H100-equivalent aggregate BF16 inference throughput on selected open-weight LLM POCs using approximately 1.3 TPU v6e chip-equivalents (~75–80% of H100 per-chip throughput).",
          "Delivered ~3.1× performance per dollar and ~68% lower cost on selected open-weight LLM POCs under GCP on-demand pricing assumptions (two expressions of the same throughput/price comparison, not latency or SLA claims).",
          "Benchmarked with vLLM JAX (TPU backend) and JetStream, extended model support in SGLang-JAX, and wrote targeted Pallas kernels for critical hot paths.",
        ],
      },
      {
        title: "MoE Model Enablement & Custom Kernels",
        items: [
          "Collaborated with internal engineering teams in March–April 2026 to add MaxText support for Qwen3.5-35B-A3B and Kimi K2.5 language backbones, unblocking workload milestones.",
          "Implemented a chunked Gated DeltaNet Pallas kernel with custom forward/backward differentiation (jax.custom_vjp), two-level segment-of-chunks tiling, and per-kernel VMEM management.",
          "Added Flax/Optax integrations including Muon with QK-Clip (MuonClip) and expert-parallel sharding; packaged reusable training recipes.",
        ],
      },
      {
        title: "Multi-Host Profiling, Goodput & XLA Tuning",
        items: [
          "Executed repeatable profiling sweeps to tune MaxText/XLA settings for context parallelism, FSDP and expert sharding, rematerialization, and collective overlap across intra-slice ICI and multi-slice DCN runs.",
          "Instrumented MaxText Goodput and built multi-host XProf telemetry and Python analysis tooling across large TPU VM fleets to isolate MXU/VPU, infeed, host-sync, and Megascale collective bottlenecks.",
          "Complemented profiling workflows with automated MaxText and vLLM sizing suites.",
        ],
      },
      {
        title: "Multimodal Serving & GKE Burst Orchestration",
        items: [
          "Deployed GPU-backed open-source text, image, video, and diffusion serving stacks (vLLM, SGLang, NVIDIA Triton Inference Server, Ray Serve) on GKE with Kueue and Custom Compute Classes.",
          "Architected burst deployments on NVIDIA RTX PRO 6000 Blackwell and L4 GPUs using CCC, DWS, and right-sized single-/multi-GPU pod topologies.",
          "Optimized capacity across DWS Flex-start, Reservations, CUDs, and Spot to reduce compute spend.",
        ],
      },
      {
        title: "Pre-Sales, TCO Modeling & GTM Impact",
        items: [
          "Contributed to winning and onboarding a major enterprise TPU engagement through greenfield costing and a Training-Time & Overhead Calculator modeling checkpoint I/O, storage tiering, intra-pod ICI, and cross-slice ICI+DCN overheads.",
        ],
      },
    ],
    description:
      "Served as an AI Infrastructure Specialist for large-scale open-weight LLM pre-training and multimodal inference workloads, aligning deep systems engineering with GTM strategy to help enterprises maximize price-performance across Google Cloud TPUs and GPUs.",
  },
  {
    id: "quantiphi",
    company: "Quantiphi",
    domain: "quantiphi.com",
    role: "Associate Architect, ML",
    period: "May 2021 – June 2025",
    location: "Bangalore",
    badge: "4+ Years",
    disclosureNote:
      "Confidentiality & Scope Note: System architectures and scale markers (such as concurrent camera streams, gateway throughput, and cluster sizing) are masked, close representative equivalents of production and POC engagements worked on—not literal customer environments as-is. Client identities, geographies, and proprietary deployment details are withheld.",
    summary:
      "Architected and delivered enterprise Generative AI, computer vision, and ML solutions across cloud, edge, and hybrid environments. Led teams of 5–10 engineers through technical discovery, solution architecture, PoC/MVP development, production implementation, and delivery governance.",
    highlights: [
      "GenAI & Model Architecture: Designed fine-tuned LLMs for high-recall medical entity extraction and billing SLM agents (Phi-3-medium-128k, LangGraph, Multi-LoRA, NVIDIA NIM / TensorRT-LLM, FP8) leveraging advanced RAG and NL2SQL; built healthcare conversational AI digital avatars and mobile chatbots powered by fine-tuned VLM/CV models.",
      "Computer Vision: Engineered streaming platforms for city-wide traffic analytics processing 150+ concurrent camera streams via NVIDIA DeepStream/TensorRT, multi-camera object tracking & re-identification microservices (CLIP, BLIP, Moondream), hybrid QSR order-accuracy analytics, and edge-cloud rail anomaly detection fusing Line Scan and Thermal Imaging feeds.",
      "Cloud-Native & Hybrid Systems: Architected high-throughput FastAPI and Flask inference gateways on AWS EKS serving 100,000+ daily users; deployed auto-scaling digital avatars on OCI bare-metal infrastructure with 4× NVIDIA L40S GPUs; managed hybrid Kubernetes + on-premises NVIDIA H100 security deployments.",
      "Recommendation & Simulation: Built discrete-event simulation engines (SimPy) to model and predict shipping port operations and developed telecom personal-shopper recommendation engines using model ensembling.",
      "Pre-Sales & Strategy: Led technical discovery, solution architecture, and 15+ hands-on enterprise workshops across PoC/MVP validation, transitioning successful PoCs into production and multi-year engagements by optimizing network bandwidth, token latency, and infrastructure TCO.",
    ],
    modalSections: [
      {
        title: "GenAI & Model Architecture",
        items: [
          "Designed fine-tuned LLMs for high-recall medical entity extraction.",
          "Built billing SLM agents leveraging advanced RAG and NL2SQL, plus a multi-LoRA LangGraph dispute-resolution system using Microsoft Phi-3-medium-128k on NVIDIA NIM / TensorRT-LLM.",
          "Implemented task-specific multi-adapter LoRA routing and built healthcare conversational AI solutions, including digital avatars and mobile chatbots powered by fine-tuned VLM/CV models.",
        ],
      },
      {
        title: "Computer Vision",
        items: [
          "Engineered end-to-end streaming platforms for city-wide traffic analytics processing 150+ concurrent camera streams via NVIDIA DeepStream/TensorRT.",
          "Built asynchronous multi-camera object tracking and re-identification microservices using CLIP, BLIP, and Moondream.",
          "Built hybrid on-prem/cloud multi-camera QSR order-accuracy analytics and edge-cloud rail anomaly detection fusing Line Scan and Thermal Imaging feeds for real-time video and sensor analytics.",
        ],
      },
      {
        title: "Cloud-Native & Hybrid Systems",
        items: [
          "Architected high-throughput FastAPI and Flask inference gateways on AWS EKS serving 100,000+ daily users.",
          "Deployed auto-scaling digital avatars on OCI bare-metal infrastructure equipped with 4× NVIDIA L40S GPUs.",
          "Managed hybrid lift-and-shift security deployments containerized across Kubernetes clusters and on-premises NVIDIA H100 nodes.",
        ],
      },
      {
        title: "Recommendation & Simulation",
        items: [
          "Built discrete-event simulation engines (SimPy) to model and predict shipping port operations.",
          "Developed telecom personal-shopper recommendation engines using model ensembling.",
        ],
      },
      {
        title: "Pre-Sales & Strategy",
        items: [
          "Led technical discovery and solution architecture across enterprise opportunities, guiding prospects from requirements and architecture design through PoC/MVP validation.",
          "Conducted 15+ hands-on enterprise AI architecture workshops and technical enablement sessions for customer engineering teams.",
          "Transitioned successful PoCs into production and multi-year engagements by optimizing network bandwidth, token latency, and infrastructure TCO.",
        ],
      },
    ],
    description:
      "Architected and delivered enterprise Generative AI, computer vision, and ML solutions across cloud, edge, and hybrid environments. Led teams of 5–10 engineers through technical discovery, solution architecture, PoC/MVP development, production implementation, and delivery governance.",
  },
  {
    id: "multicoreware",
    company: "MulticoreWare",
    domain: "multicorewareinc.com",
    role: "Software Engineer, ML",
    period: "June 2019 – May 2021",
    location: "Chennai",
    badge: "2 Years",
    summary:
      "Developed low-level GPU/CPU image processing kernels for AMD ROCm Performance Primitives (RPP) and MIVisionX/OpenVX, ported deep learning models across heterogeneous edge/server runtimes, and engineered quantized driver-awareness computer vision pipelines.",
    highlights: [
      "HPC & Kernel Engineering: Developed low-level GPU/CPU image processing kernels in C++, HIP, and OpenCL for AMD's open-source ROCm Performance Primitives (RPP) and MIVisionX/OpenVX stack, optimizing memory access and throughput to outperform baseline kernels.",
      "Model Porting: Ported native PyTorch and TensorFlow models to hardware-optimized runtimes (TensorRT, OpenVINO, SNPE, and ARMNN) across GPU, x86, and ARM/mobile silicon targets.",
      "Computer Vision: Engineered real-time Human Behavior Analysis pipelines analyzing facial and body kinematics for driver-awareness monitoring, quantized and optimized specifically for low-power edge hardware including NVIDIA Jetson Nano.",
    ],
    modalSections: [
      {
        title: "HPC & Kernel Engineering",
        items: [
          "Developed low-level GPU/CPU image processing kernels in C++, HIP, and OpenCL for AMD's open-source ROCm Performance Primitives (RPP) and MIVisionX/OpenVX stack, optimizing memory access and throughput to outperform baseline kernels.",
          "Ported native PyTorch and TensorFlow models to hardware-optimized runtimes (TensorRT, OpenVINO, SNPE, and ARMNN) across GPU, x86, and ARM/mobile silicon targets.",
        ],
      },
      {
        title: "Edge Computer Vision",
        items: [
          "Engineered real-time Human Behavior Analysis pipelines analyzing facial and body kinematics for driver-awareness monitoring, quantized and optimized specifically for low-power edge hardware including NVIDIA Jetson Nano.",
        ],
      },
    ],
    description:
      "Developed low-level GPU/CPU image processing kernels in C++, HIP, and OpenCL for AMD's open-source ROCm Performance Primitives (RPP) and MIVisionX/OpenVX stack, ported native PyTorch and TensorFlow models to TensorRT, OpenVINO, SNPE, and ARMNN, and engineered real-time Human Behavior Analysis pipelines for low-power edge hardware including NVIDIA Jetson Nano.",
  },
  {
    id: "valuelabs",
    company: "ValueLabs",
    domain: "valuelabs.com",
    role: "Software Development Intern",
    period: "January 2019 – March 2019",
    location: "Hyderabad",
    badge: "Internship",
    summary:
      "Developed frontend components for agile project management and issue-tracking applications.",
    highlights: [
      "Built responsive frontend interfaces for enterprise issue tracking and sprint management.",
      "Collaborated on RESTful API integration and client-side data state management.",
    ],
    modalSections: [
      {
        title: "Engineering Internship Scope",
        items: [
          "Built responsive frontend interfaces for enterprise issue tracking and sprint management.",
          "Collaborated on RESTful API integration and client-side data state management.",
        ],
      },
    ],
    description:
      "Worked as a Software Development Intern prior to joining MulticoreWare, developing frontend components for an application focused on bug tracking, issue tracking, and agile sprint management.",
  },
];
