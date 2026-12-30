export const systemsSpotlight = {
  title: "Systems Engineering Foundations — ROCm, Kernels & Edge Computer Vision",
  subtitle:
    "Low-level C++/HIP/OpenCL kernel optimization, heterogeneous model porting, and city-scale DeepStream video analytics behind the hyperscale TPU/GPU work.",
  foundations: [
    {
      id: "multicoreware-rocm",
      employer: "MulticoreWare (June 2019 – May 2021)",
      title: "AMD ROCm Kernels & Heterogeneous Edge Porting",
      description:
        "Developed low-level GPU/CPU image-processing kernels in C++, HIP, and OpenCL for AMD's open-source ROCm Performance Primitives (RPP) and MIVisionX/OpenVX stack, optimizing memory access and throughput to outperform baseline kernels.",
      bullets: [
        "Ported native PyTorch and TensorFlow models to TensorRT, OpenVINO, SNPE, and ARMNN across GPU, x86, and ARM/mobile silicon targets.",
        "Built real-time Human Behavior Analysis pipelines analyzing facial and body kinematics for driver-awareness monitoring, quantized and optimized for low-power edge hardware including NVIDIA Jetson Nano.",
      ],
      tags: ["C++", "HIP", "OpenCL", "AMD RPP / MIVisionX", "TensorRT / OpenVINO / SNPE / ARMNN", "Jetson Nano"],
      reference: {
        label: "AMD ROCm Performance Primitives (RPP)",
        url: "https://rocm.docs.amd.com/projects/rpp/en/latest/",
      },
    },
    {
      id: "quantiphi-cv",
      employer: "Quantiphi (May 2021 – June 2025)",
      title: "City-Scale Video Analytics & Multimodal Edge Vision",
      description:
        "Engineered production multi-stream video ingestion, VLM-backed tracking microservices, and hybrid sensor-fusion pipelines across edge and cloud infrastructure.",
      bullets: [
        "City-wide traffic analytics processing 150+ concurrent camera streams via NVIDIA DeepStream and TensorRT.",
        "Asynchronous multi-camera object tracking and re-identification microservices powered by CLIP, BLIP, and Moondream.",
        "Hybrid on-premises/cloud multi-camera QSR order-accuracy analytics and edge-cloud rail anomaly detection fusing Line Scan and Thermal Imaging feeds.",
      ],
      tags: ["NVIDIA DeepStream", "TensorRT", "CLIP / BLIP / Moondream", "Line Scan & Thermal Fusion", "GStreamer"],
      disclosureNote:
        "Confidentiality & Scope Note: The video analytics pipelines and 150+ concurrent stream reference are masked, close architectural equivalents drawn from real deployments—not literal client environments as-is, with city, customer, and deployment specifics omitted.",
    },
  ],
};

// Resume-backed systems catalog (zero fabricated project counts, zero superseded metrics)
export const systemsCatalog = [
  {
    category: "TPU & LLM Pre-Training",
    items: [
      {
        name: "Multi-Model Pre-Training on TPU v6e",
        desc: "Multi-model MaxText pre-training at 1,024-chip TPU v6e (Trillium) scale via GKE/XPK, tuning recipes to 35–45% MFU across evaluated dense and MoE workloads with Managed Lustre + Orbax async checkpointing.",
        tags: ["TPU v6e (Trillium)", "MaxText", "GKE / XPK", "Managed Lustre", "Orbax"],
        metrics: "35–45% MFU • 1,024-chip scale",
        deepDiveRoute: "/deep-dives/tpu-v6e-moe-pretraining",
      },
      {
        name: "Qwen3.5-35B-A3B & Kimi K2.5 MaxText Enablement",
        desc: "Collaborative MaxText enablement: chunked Gated DeltaNet Pallas kernel (jax.custom_vjp), two-level tiling, Flax/Optax MuonClip, dropless Megablox, and text-only Kimi K2.5 MLA/FSDP/expert sharding.",
        tags: ["Pallas", "JAX", "Qwen3.5-35B-A3B", "Kimi K2.5 (Text)", "Megablox"],
        metrics: "Enabled & Trained / Validated",
        deepDiveRoute: "/deep-dives/tpu-v6e-moe-pretraining",
      },
      {
        name: "Multi-Host XProf, Goodput & TCO Modeling",
        desc: "Repeatable profiling sweeps, MaxText Goodput instrumentation, multi-host XProf trace parsers isolating MXU/VPU and ICI/DCN skew, plus greenfield Training-Time & Overhead TCO calculator.",
        tags: ["XProf", "ML Goodput", "XLA Tuning", "ICI / DCN", "TCO Modeling"],
        metrics: "Est. 10–25% lower cost (POCs)",
        deepDiveRoute: "/deep-dives/tpu-v6e-moe-pretraining",
      },
    ],
  },
  {
    category: "Inference & Multimodal Serving",
    items: [
      {
        name: "Scaled TPU BF16 Inference Optimization",
        desc: "Evaluated open-weight LLM BF16 inference with vLLM JAX, JetStream, SGLang-JAX, and targeted Pallas hot-path kernels across selected POCs under GCP on-demand pricing assumptions.",
        tags: ["vLLM JAX", "JetStream", "SGLang-JAX", "Pallas", "TPU v6e"],
        metrics: "~3.1× perf/$ • ~1.3 chip-equiv",
        deepDiveRoute: "/deep-dives/tpu-gpu-scaled-inference",
      },
      {
        name: "GKE Multimodal GPU Burst Serving",
        desc: "Text, image, video, and diffusion serving via vLLM, SGLang, Triton Inference Server, and Ray Serve on GKE with Kueue, Custom Compute Classes, and DWS across RTX PRO 6000 Blackwell and L4 GPUs.",
        tags: ["GKE CCC", "Kueue / DWS", "RTX PRO 6000 Blackwell", "L4", "Ray Serve"],
        metrics: "Text, Image, Video & Diffusion",
        deepDiveRoute: "/deep-dives/tpu-gpu-scaled-inference",
      },
      {
        name: "Billing SLM Multi-LoRA Agentic Workflow",
        desc: "Stateful LangGraph dispute reconciliation using Microsoft Phi-3-medium-128k, dynamic Multi-LoRA routing via NVIDIA NIM / TensorRT-LLM, FP8 PTQ, FP8 KV cache, and offline batching.",
        tags: ["Phi-3-medium-128k", "LangGraph", "NVIDIA NIM", "TensorRT-LLM", "FP8"],
        metrics: "<1h batch • >95% prod accuracy",
        deepDiveRoute: "/deep-dives/billing-slm-agentic-workflow",
      },
      {
        name: "Healthcare Conversational AI & AWS EKS Gateways",
        desc: "High-recall medical entity extraction, FastAPI/Flask inference gateways on AWS EKS serving 100,000+ daily users, and auto-scaling digital avatars on OCI bare-metal 4× NVIDIA L40S GPUs.",
        tags: ["AWS EKS", "FastAPI / Flask", "OCI 4× L40S", "LoRA", "VLM / CV"],
        metrics: "100,000+ daily users (AWS EKS)",
      },
    ],
  },
  {
    category: "Computer Vision & Kernels",
    items: [
      {
        name: "City-Wide DeepStream Traffic Analytics & VLM Re-ID",
        desc: "Streaming traffic analytics across 150+ concurrent camera streams via NVIDIA DeepStream/TensorRT paired with asynchronous multi-camera object tracking & re-identification using CLIP, BLIP, and Moondream.",
        tags: ["DeepStream", "TensorRT", "CLIP / BLIP / Moondream", "150+ Streams"],
        metrics: "150+ concurrent camera streams",
      },
      {
        name: "Hybrid QSR Analytics & Rail Sensor Fusion",
        desc: "Hybrid on-premises/cloud multi-camera QSR order-accuracy analytics and edge-cloud rail anomaly detection fusing Line Scan and Thermal Imaging feeds for real-time video and sensor analytics.",
        tags: ["Line Scan", "Thermal IR", "Hybrid Cloud", "Multi-Camera CV"],
        metrics: "Edge-Cloud Video & Sensor Fusion",
      },
      {
        name: "AMD ROCm RPP Kernels & Edge Model Porting",
        desc: "Low-level C++, HIP, and OpenCL kernels for AMD ROCm Performance Primitives (RPP) & MIVisionX/OpenVX; model porting to TensorRT, OpenVINO, SNPE, ARMNN; driver-awareness Human Behavior Analysis on Jetson Nano.",
        tags: ["ROCm / HIP", "OpenCL", "TensorRT", "OpenVINO / SNPE", "Jetson Nano"],
        metrics: "Outperformed baseline kernels",
      },
    ],
  },
  {
    category: "Simulation, Hybrid & Pre-Sales",
    items: [
      {
        name: "Port Operations Simulation & Telecom RecSys",
        desc: "Discrete-event simulation engines (SimPy) modeling shipping port operations alongside model-ensembled telecom personal-shopper recommendation engines.",
        tags: ["SimPy", "Model Ensembling", "Wide & Deep", "RecML"],
        metrics: "Operations & Telecom Systems",
      },
      {
        name: "Hybrid Security & Enterprise Architecture GTM",
        desc: "Hybrid lift-and-shift security deployments across Kubernetes and on-premises NVIDIA H100 nodes; technical discovery, PoC/MVP governance, TCO optimization, and 15+ enterprise architecture workshops.",
        tags: ["Kubernetes", "On-Prem H100", "TCO Strategy", "15+ Workshops"],
        metrics: "15+ Enterprise Workshops",
      },
    ],
  },
];
