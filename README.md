# Muthukumaravel Muthuraman — Portfolio

Portfolio for **Muthukumaravel Muthuraman** — **AI Systems Architect & Customer-Facing Engineer** with 7+ years of experience building and optimizing ML systems, from low-level GPU kernel engineering to hyperscale TPU/GPU infrastructure, accelerator-optimized inference, and multimodal AI serving.

---

## 1. Key Features & Architecture

- **Apple-Inspired Dark Interface:** Inter / SF-style typography, frosted glass navigation dock (`backdrop-blur-2xl`), radial ambient lighting, Spotlight/Tilt bento cards, and Framer Motion transitions with `prefers-reduced-motion` support.
- **Multi-Route SPA with Static GitHub Pages Entries:**
  - `/` — Overview, Architectural Pillars Bento Grid, Featured Deep Dives, Career Timeline, Selected Systems & Workloads, Visual Photography Gallery, and Persona/Foundations.
  - `/resume` — Full printable executive resume with a searchable/filterable 10-category skills taxonomy, experience details, education, certifications, and workshops.
  - `/deep-dives` — Case study index, Systems Engineering & Edge CV spotlight (AMD ROCm RPP, MIVisionX, Jetson Nano, DeepStream), and an illustrative Synthetic Training-Time & Storage Overhead Calculator.
  - `/deep-dives/tpu-v6e-moe-pretraining` — Multi-model pre-training, Qwen3.5-35B-A3B & Kimi K2.5 text-backbone MaxText compatibility, Pallas kernels, profiling, and tiered Lustre/GCS orchestration on TPU v6e (Trillium).
  - `/deep-dives/tpu-gpu-scaled-inference` — Selected TPU BF16 inference optimization POCs and GKE multimodal GPU burst serving.
  - `/deep-dives/billing-slm-agentic-workflow` — Stateful LangGraph multi-LoRA dispute resolution with Microsoft Phi-3-medium-128k, NVIDIA NIM, TensorRT-LLM, and FP8 quantization/batching optimizations.
  - `/about` & `/photography` — Direct routes for persona/skills and personal photography archive with EXIF HUD and swipe lightbox.
- **Quick Resume Modal & Spotlight Search (`⌘K` / `Ctrl+K`):** Instant access to a concise executive CV view, print/PDF export, and full keyboard command navigation.

---

## 2. Tech Stack

- **Framework:** React 19 + Vite 7
- **Styling:** Tailwind CSS
- **Animations & 3D:** Framer Motion, Layer 1 subtle `CelestialBackground` atmosphere, and a dedicated lazy-loaded Layer 3 `TechnicalExhibition` (Three.js conceptual visualisations), Lucide React
- **Deployment Target:** Static `dist/` build for GitHub Pages (`gh-pages`)

---

## 3. Local Development & Validation

```bash
# Install dependencies
npm install

# Run local dev server
npm run dev

# Lint and build production bundle
npm run lint
npm run build

# Preview production build locally
npm run preview
```
