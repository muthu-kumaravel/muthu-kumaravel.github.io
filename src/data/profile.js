export const profile = {
  personal: {
    name: "Muthukumaravel Muthuraman",
    preferredName: "Muthu",
    initials: "MK",
    tagline: "AI INFRASTRUCTURE | GENERATIVE AI",
    role: "AI Systems Architect & Customer-Facing Engineer",
    summary:
      "AI Systems Architect and customer-facing engineer with 7+ years of experience building and optimizing ML systems, from low-level GPU kernel engineering to hyperscale TPU/GPU infrastructure. Hands-on expertise in AMD ROCm, JAX/Pallas, distributed LLM/MoE training, accelerator-optimized inference, and multimodal AI serving. Combines deep systems engineering with enterprise solution architecture, performance optimization, technical discovery, and measurable TCO improvements across cloud, on-premises, and hybrid environments.",
    email: "muthukumaravel.muthuraman@gmail.com",
    linkedin: "https://www.linkedin.com/in/muthukumaravel",
    github: "https://github.com/muthu-kumaravel",
    portfolio: "https://muthu-kumaravel.github.io",
    avatar: "https://github.com/muthu-kumaravel.png",
    environmentScope: "Cloud, On-Premises & Hybrid AI Systems",
  },

  socials: [
    {
      platform: "GitHub",
      label: "github.com/muthu-kumaravel",
      url: "https://github.com/muthu-kumaravel",
      icon: "Github",
    },
    {
      platform: "LinkedIn",
      label: "linkedin.com/in/muthukumaravel",
      url: "https://www.linkedin.com/in/muthukumaravel",
      icon: "Linkedin",
    },
    {
      platform: "Email",
      label: "muthukumaravel.muthuraman@gmail.com",
      url: "mailto:muthukumaravel.muthuraman@gmail.com",
      icon: "Mail",
    },
  ],

  hero: {
    badge: "AI INFRASTRUCTURE | GENERATIVE AI",
    headline: "AI Systems Architect",
    headlineGradient: "& Customer-Facing Engineer",
    description:
      "AI Systems Architect and customer-facing engineer with 7+ years of experience building and optimizing ML systems, from low-level GPU kernel engineering to hyperscale TPU/GPU infrastructure. Hands-on expertise in AMD ROCm, JAX/Pallas, distributed LLM/MoE training, accelerator-optimized inference, and multimodal AI serving.",
    primaryCta: "Explore Deep Dives",
    secondaryCta: "View Resume",
    metrics: [
      {
        label: "Distributed TPU Work",
        value: "1,024-chip",
        suffix: "Multi-model pre-training scale on TPU v6e (Trillium) via GKE & XPK",
      },
      {
        label: "Training Efficiency",
        value: "35–45%",
        suffix: "Owner-reported MFU across evaluated dense & MoE workloads",
      },
      {
        label: "TPU Inference (POC)",
        value: "~3.1× perf/$",
        suffix: "Selected open-weight LLM POCs under GCP on-demand pricing (~68% lower cost)",
      },
      {
        label: "Computer Vision",
        value: "150+ streams",
        suffix: "Concurrent camera traffic analytics via DeepStream & TensorRT",
      },
    ],
  },

  bentoGrid: [
    {
      id: "ai-infra",
      title: "AI Infrastructure & Distributed Training",
      subtitle:
        "Multi-model pre-training at 1,024-chip scale on Google Cloud TPU v6e (Trillium) orchestrated via GKE and XPK (Kueue/JobSet), paired with Managed Lustre and Orbax async checkpointing.",
      tags: ["TPU v6e (Trillium)", "GKE / XPK", "MaxText", "GSPMD", "Managed Lustre", "Orbax"],
      colSpan: 2,
      icon: "Server",
      accent: "text-blue-400",
    },
    {
      id: "accelerator-kernels",
      title: "Accelerator Kernels & Systems Engineering",
      subtitle:
        "Custom JAX/Pallas kernels with forward/backward differentiation alongside low-level C++, HIP, and OpenCL kernels for AMD ROCm Performance Primitives (RPP) and MIVisionX.",
      tags: ["JAX / Pallas", "ROCm / HIP", "OpenCL", "C++ / CUDA", "Megablox", "XProf"],
      colSpan: 1,
      icon: "Cpu",
      accent: "text-amber-400",
    },
    {
      id: "moe-enablement",
      title: "LLM / MoE Architecture & Enablement",
      subtitle:
        "Collaborative MaxText compatibility enablement for Qwen3.5-35B-A3B and Kimi K2.5 text backbones, Flax/Optax integrations, context parallelism, and FSDP/expert sharding.",
      tags: ["Qwen3.5-35B-A3B", "Kimi K2.5 (Text)", "Gemma 3", "Flax / Optax", "XLA Tuning", "Goodput"],
      colSpan: 1,
      icon: "Layers",
      accent: "text-cyan-400",
    },
    {
      id: "inference-serving",
      title: "Inference Optimization & Multimodal Serving",
      subtitle:
        "Scaled BF16 TPU inference benchmarking (vLLM JAX, JetStream, SGLang-JAX), GKE multimodal GPU burst serving, and TensorRT-LLM / NIM multi-LoRA agentic workflows.",
      tags: ["vLLM / SGLang", "TensorRT-LLM", "NVIDIA NIM", "Ray Serve", "Triton", "LangGraph"],
      colSpan: 2,
      icon: "Brain",
      accent: "text-purple-400",
    },
    {
      id: "cv-edge",
      title: "Computer Vision & Edge AI",
      subtitle:
        "City-wide DeepStream/TensorRT analytics across 150+ concurrent streams, CLIP/BLIP/Moondream multi-camera re-identification, rail sensor fusion, and Jetson Nano deployment.",
      tags: ["DeepStream", "TensorRT", "CLIP / BLIP / Moondream", "OpenVINO / SNPE", "Jetson Nano"],
      colSpan: 2,
      icon: "Camera",
      accent: "text-emerald-400",
    },
    {
      id: "enterprise-gtm",
      title: "Enterprise Architecture, TCO & Technical GTM",
      subtitle:
        "Technical discovery, greenfield costing, synthetic training-time & overhead modeling, PoC/MVP governance, and 15+ hands-on enterprise architecture workshops.",
      tags: ["TCO Modeling", "Capacity Planning", "DWS / CUDs / CCC", "Technical Discovery", "15+ Workshops"],
      colSpan: 1,
      icon: "LineChart",
      accent: "text-rose-400",
    },
  ],

  about: {
    bio: `I am an AI Systems Architect and customer-facing engineer with 7+ years of experience spanning low-level GPU/CPU kernel engineering, hyperscale TPU/GPU pre-training, accelerator-optimized inference, and enterprise solution delivery.

Across roles at Google Cloud, Quantiphi, and MulticoreWare, I have partnered closely with engineering teams and enterprise stakeholders to turn complex distributed ML workloads into reliable, cost-efficient cloud, on-premises, and hybrid deployments.

Outside of systems architecture, you'll find me on the cricket pitch or badminton court, trying not to wipe out on a surfboard, capturing stories through photography, or exploring local food trails.

I believe durable AI systems come from first-principles systems thinking, honest measurement, and close engineering collaboration.`,
    stats: [
      { label: "Experience", value: "7+ yrs" },
      { label: "TPU Scale", value: "1,024-chip" },
      { label: "Training MFU", value: "35–45%" },
      { label: "Workshops Led", value: "15+" },
    ],
  },
};
