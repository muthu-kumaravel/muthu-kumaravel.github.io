import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import fs from 'node:fs';
import path from 'node:path';

const ROUTES = [
  {
    path: 'resume',
    title: 'Resume — Muthukumaravel Muthuraman',
    description:
      'Executive resume for Muthukumaravel Muthuraman — AI Systems Architect & Customer-Facing Engineer.',
  },
  {
    path: 'deep-dives',
    title: 'Technical Deep Dives — Muthukumaravel Muthuraman',
    description:
      'Technical case studies on TPU v6e MoE pre-training, scaled BF16 inference, GKE multimodal GPU serving, and multi-LoRA SLMs.',
  },
  {
    path: 'deep-dives/tpu-v6e-moe-pretraining',
    title: 'TPU v6e Pre-Training & MoE Enablement — Muthukumaravel Muthuraman',
    description:
      'Multi-model pre-training, MaxText compatibility for Qwen3.5-35B-A3B and Kimi K2.5 text backbones, Pallas kernels, and tiered storage on TPU v6e.',
  },
  {
    path: 'deep-dives/tpu-gpu-scaled-inference',
    title: 'TPU Inference & GKE Multimodal Serving — Muthukumaravel Muthuraman',
    description:
      'BF16 inference optimization on TPU v6e and GKE multimodal GPU burst serving with vLLM, SGLang, Triton, and Ray Serve.',
  },
  {
    path: 'deep-dives/billing-slm-agentic-workflow',
    title: 'Billing SLM Multi-LoRA Agentic Workflow — Muthukumaravel Muthuraman',
    description:
      'Stateful LangGraph multi-LoRA dispute reconciliation using Microsoft Phi-3-medium-128k, NVIDIA NIM, TensorRT-LLM, and FP8 optimization.',
  },
  {
    path: 'about',
    title: 'About — Muthukumaravel Muthuraman',
    description:
      'Engineering background, workshops, certifications, education, and canonical 10-category technical skills taxonomy.',
  },
  {
    path: 'photography',
    title: 'Photography — Muthukumaravel Muthuraman',
    description:
      'Personal visual photography gallery and lightbox archive.',
  },
];

function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function githubPagesStaticRoutes() {
  return {
    name: 'github-pages-static-routes',
    closeBundle() {
      const distDir = path.resolve('dist');
      const indexFile = path.join(distDir, 'index.html');
      if (!fs.existsSync(indexFile)) return;
      const baseHtml = fs.readFileSync(indexFile, 'utf8');

      for (const route of ROUTES) {
        const routeDir = path.join(distDir, route.path);
        fs.mkdirSync(routeDir, { recursive: true });
        const canonical = `https://muthu-kumaravel.github.io/${route.path}`;
        const safeTitle = escapeHtml(route.title);
        const safeDesc = escapeHtml(route.description);
        const html = baseHtml
          .replace(/<title>.*?<\/title>/, `<title>${safeTitle}</title>`)
          .replace(
            /<meta name="description" content="[^"]*"\s*\/>/,
            `<meta name="description" content="${safeDesc}" />`
          )
          .replace(
            /<link rel="canonical" href="[^"]*"\s*\/>/,
            `<link rel="canonical" href="${canonical}" />`
          )
          .replace(
            /<meta property="og:url" content="[^"]*"\s*\/>/,
            `<meta property="og:url" content="${canonical}" />`
          )
          .replace(
            /<meta property="og:title" content="[^"]*"\s*\/>/,
            `<meta property="og:title" content="${safeTitle}" />`
          )
          .replace(
            /<meta property="og:description" content="[^"]*"\s*\/>/,
            `<meta property="og:description" content="${safeDesc}" />`
          )
          .replace(
            /<meta name="twitter:title" content="[^"]*"\s*\/>/,
            `<meta name="twitter:title" content="${safeTitle}" />`
          )
          .replace(
            /<meta name="twitter:description" content="[^"]*"\s*\/>/,
            `<meta name="twitter:description" content="${safeDesc}" />`
          );
        fs.writeFileSync(path.join(routeDir, 'index.html'), html, 'utf8');
      }

      // Generate GitHub Pages 404.html fallback for any unmatched subpath
      const redirectScript = `<script>(function(){var l=window.location;l.replace('/?p='+encodeURIComponent(l.pathname)+(l.hash||''));})();</script>`;
      const notFoundHtml = baseHtml.replace('</head>', `${redirectScript}\n  </head>`);
      fs.writeFileSync(path.join(distDir, '404.html'), notFoundHtml, 'utf8');
    },
  };
}

export default defineConfig({
  plugins: [react(), githubPagesStaticRoutes()],
  base: '/',
  build: {
    chunkSizeWarningLimit: 1000,
    rollupOptions: {
      output: {
        manualChunks: {
          three: ['three'],
          vendor: ['react', 'react-dom', 'framer-motion', 'lucide-react'],
        },
      },
    },
  },
});
