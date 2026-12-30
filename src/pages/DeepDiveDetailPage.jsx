import React from 'react';
import { DeepDiveLayout } from '../components/deepDives/DeepDiveLayout';
import { CodeBlock } from '../components/deepDives/CodeBlock';
import {
  QwenDeltaNetDiagram,
  KimiShardingDiagram,
  TpuStorageDiagram,
  GkeServingDiagram,
} from '../components/deepDives/diagrams/CaseStudyDiagrams';
import { ArchitectureDiagram } from '../components/ui/ArchitectureDiagram';
import { SyntheticTcoCalculator } from '../components/deepDives/SyntheticTcoCalculator';
import {
  tpuPretrainingDive,
  scaledInferenceDive,
  billingSlmDive,
} from '../data/deepDives';

export function DeepDiveDetailPage({ slug, onNavigateRoute }) {
  if (slug === tpuPretrainingDive.slug) {
    const d = tpuPretrainingDive;
    return (
      <DeepDiveLayout dive={d} onNavigateRoute={onNavigateRoute}>
        <section id="problem-ownership" className="p-6 sm:p-8 rounded-3xl bg-zinc-950/75 border border-white/10 space-y-5 scroll-mt-28">
          <h2 className="text-xl font-bold text-white">1. Problem &amp; Ownership Boundaries</h2>
          <p className="text-sm text-zinc-300 leading-relaxed">{d.problemStatement}</p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
            <div className="p-4 rounded-2xl bg-blue-500/5 border border-blue-500/20 space-y-2">
              <div className="text-xs font-mono text-blue-300 font-semibold uppercase">Owner Contribution Scope</div>
              <ul className="space-y-1.5 text-xs text-zinc-300">
                {d.ownershipBoundaries.ownedOrCoDeveloped.map((item, i) => (
                  <li key={i}>• {item}</li>
                ))}
              </ul>
            </div>
            <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/10 space-y-2">
              <div className="text-xs font-mono text-zinc-300 font-semibold uppercase">Explicit Collaboration &amp; Scope Boundaries</div>
              <ul className="space-y-1.5 text-xs text-zinc-400">
                {d.ownershipBoundaries.explicitlyNotClaimed.map((item, i) => (
                  <li key={i}>• {item}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section id="scale-platform" className="p-6 sm:p-8 rounded-3xl bg-zinc-950/75 border border-white/10 space-y-4 scroll-mt-28">
          <h2 className="text-xl font-bold text-white">2. Scale &amp; Platform Context</h2>
          <p className="text-sm text-zinc-300 leading-relaxed">{d.scaleAndPlatform.summary}</p>
          <ul className="space-y-2 text-xs text-zinc-400">
            {d.scaleAndPlatform.notes.map((n, i) => (
              <li key={i}>• {n}</li>
            ))}
          </ul>
        </section>

        <section id="qwen-enablement" className="p-6 sm:p-8 rounded-3xl bg-zinc-950/75 border border-white/10 space-y-5 scroll-mt-28">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-xl font-bold text-white">3. Qwen3.5-35B-A3B Compatibility &amp; Pallas Kernel</h2>
            <span className="px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-[11px] font-mono text-emerald-300">
              {d.qwenEnablement.status}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/10 space-y-2">
              <div className="text-xs font-mono text-zinc-400 uppercase">Public Model Architecture (Model Card)</div>
              <ul className="space-y-1.5 text-xs text-zinc-300">
                {d.qwenEnablement.publicArchitecture.map((item, i) => (
                  <li key={i}>• {item}</li>
                ))}
              </ul>
            </div>
            <div className="p-4 rounded-2xl bg-cyan-500/5 border border-cyan-500/20 space-y-2">
              <div className="text-xs font-mono text-cyan-300 uppercase">Owner Implementation (March–April 2026)</div>
              <ul className="space-y-1.5 text-xs text-zinc-300">
                {d.qwenEnablement.ownerImplementation.map((item, i) => (
                  <li key={i}>• {item}</li>
                ))}
              </ul>
            </div>
          </div>

          <QwenDeltaNetDiagram />

          <CodeBlock
            title={d.qwenEnablement.illustrativePseudocodeTitle}
            code={d.qwenEnablement.illustrativePseudocode}
            language="python"
            caption="Illustrative pseudocode written independently to explain two-level chunked tiling with jax.custom_vjp; not customer or internal source."
          />
        </section>

        <section id="kimi-enablement" className="p-6 sm:p-8 rounded-3xl bg-zinc-950/75 border border-white/10 space-y-5 scroll-mt-28">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-xl font-bold text-white">4. Kimi K2.5 Text-Backbone Compatibility</h2>
            <span className="px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/25 text-[11px] font-mono text-purple-300">
              {d.kimiEnablement.status}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/10 space-y-2">
              <div className="text-xs font-mono text-zinc-400 uppercase">Public Text-Backbone Architecture</div>
              <ul className="space-y-1.5 text-xs text-zinc-300">
                {d.kimiEnablement.publicArchitecture.map((item, i) => (
                  <li key={i}>• {item}</li>
                ))}
              </ul>
            </div>
            <div className="p-4 rounded-2xl bg-purple-500/5 border border-purple-500/20 space-y-2">
              <div className="text-xs font-mono text-purple-300 uppercase">Owner Compatibility &amp; Sharding Validation</div>
              <ul className="space-y-1.5 text-xs text-zinc-300">
                {d.kimiEnablement.ownerImplementation.map((item, i) => (
                  <li key={i}>• {item}</li>
                ))}
              </ul>
            </div>
          </div>

          <KimiShardingDiagram />
        </section>

        <section id="cluster-xla" className="p-6 sm:p-8 rounded-3xl bg-zinc-950/75 border border-white/10 space-y-5 scroll-mt-28">
          <h2 className="text-xl font-bold text-white">5. Cluster Tuning, Parallelism &amp; XLA</h2>
          <ul className="space-y-2 text-sm text-zinc-300 leading-relaxed">
            {d.clusterTuning.methodology.map((m, i) => (
              <li key={i}>• {m}</li>
            ))}
          </ul>

          <div className="space-y-3">
            {d.clusterTuning.workloadPatterns.map((w) => (
              <div key={w.workload} className="p-4 rounded-2xl bg-white/[0.02] border border-white/10">
                <div className="text-sm font-bold text-white mb-1">{w.workload}</div>
                <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">{w.highlights}</p>
              </div>
            ))}
          </div>

          <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/25 text-xs sm:text-sm text-emerald-200 leading-relaxed">
            <strong>Qualified Result:</strong> {d.clusterTuning.performanceResult}
          </div>
        </section>

        <section id="orchestration-storage" className="p-6 sm:p-8 rounded-3xl bg-zinc-950/75 border border-white/10 space-y-5 scroll-mt-28">
          <h2 className="text-xl font-bold text-white">6. Orchestration, Observability &amp; Tiered Storage</h2>
          <TpuStorageDiagram />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/10 space-y-2">
              <div className="text-xs font-mono text-blue-300 uppercase">XPK Control Plane &amp; Coordinator VM</div>
              <ul className="space-y-1.5 text-xs text-zinc-300">
                {d.orchestrationAndStorage.orchestration.map((o, i) => (
                  <li key={i}>• {o}</li>
                ))}
              </ul>
            </div>
            <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/10 space-y-2">
              <div className="text-xs font-mono text-emerald-300 uppercase">Managed Lustre, Orbax &amp; GCS Offload</div>
              <ul className="space-y-1.5 text-xs text-zinc-300">
                {d.orchestrationAndStorage.storage.map((s, i) => (
                  <li key={i}>• {s}</li>
                ))}
              </ul>
            </div>
          </div>
          <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 text-xs sm:text-sm text-zinc-300">
            <strong>Commercial &amp; GTM Context:</strong> {d.orchestrationAndStorage.commercialOutcome}
          </div>
        </section>

        <section id="tco-calculator" className="scroll-mt-28">
          <SyntheticTcoCalculator />
        </section>
      </DeepDiveLayout>
    );
  }

  if (slug === scaledInferenceDive.slug) {
    const d = scaledInferenceDive;
    return (
      <DeepDiveLayout dive={d} onNavigateRoute={onNavigateRoute}>
        <section id="workstream-separation" className="p-5 rounded-2xl bg-blue-500/5 border border-blue-500/20 text-xs sm:text-sm text-blue-200 scroll-mt-28">
          <strong>Scope Separation:</strong> {d.separationNotice}
        </section>

        <section id="tpu-inference" className="p-6 sm:p-8 rounded-3xl bg-zinc-950/75 border border-white/10 space-y-5 scroll-mt-28">
          <h2 className="text-xl font-bold text-white">1. TPU BF16 Inference Optimization (Selected POCs)</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {d.tpuInference.headlineMetrics.map((m) => (
              <div key={m.label} className="p-4 rounded-2xl bg-white/[0.03] border border-white/10">
                <div className="text-2xl font-extrabold text-white font-sans mb-1">{m.value}</div>
                <div className="text-xs font-semibold text-blue-300 mb-1">{m.label}</div>
                <div className="text-[11px] font-mono text-zinc-400">{m.detail}</div>
              </div>
            ))}
          </div>
          <ul className="space-y-2 text-sm text-zinc-300 leading-relaxed">
            {d.tpuInference.engineeringWork.map((item, i) => (
              <li key={i}>• {item}</li>
            ))}
          </ul>
        </section>

        <section id="tpu-qualifications" className="p-6 sm:p-8 rounded-3xl bg-zinc-950/75 border border-white/10 space-y-4 scroll-mt-28">
          <h2 className="text-xl font-bold text-white">2. Measurement Qualifications &amp; Boundaries</h2>
          <ul className="space-y-2 text-xs sm:text-sm text-zinc-300 leading-relaxed">
            {d.tpuInference.qualifications.map((q, i) => (
              <li key={i}>• {q}</li>
            ))}
          </ul>
        </section>

        <section id="gke-serving" className="p-6 sm:p-8 rounded-3xl bg-zinc-950/75 border border-white/10 space-y-5 scroll-mt-28">
          <h2 className="text-xl font-bold text-white">3. GKE Multimodal GPU Burst Serving</h2>
          <p className="text-sm text-zinc-300 leading-relaxed">{d.gkeMultimodalServing.overview}</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {d.gkeMultimodalServing.servingStacks.map((s) => (
              <div key={s.name} className="p-4 rounded-2xl bg-white/[0.02] border border-white/10">
                <div className="text-sm font-bold text-white mb-1">{s.name}</div>
                <p className="text-xs text-zinc-400 leading-relaxed">{s.role}</p>
              </div>
            ))}
          </div>
          <ul className="space-y-2 text-xs sm:text-sm text-zinc-300 leading-relaxed">
            {d.gkeMultimodalServing.orchestrationControls.map((c, i) => (
              <li key={i}>• {c}</li>
            ))}
          </ul>
          <p className="text-xs font-mono text-zinc-400">{d.gkeMultimodalServing.boundaryNote}</p>
        </section>

        <section id="representative-arch" className="scroll-mt-28">
          <GkeServingDiagram />
        </section>
      </DeepDiveLayout>
    );
  }

  // Case Study 3: Billing SLM
  const d = billingSlmDive;
  return (
    <DeepDiveLayout dive={d} onNavigateRoute={onNavigateRoute}>
      <section id="problem-constraints" className="p-6 sm:p-8 rounded-3xl bg-zinc-950/75 border border-white/10 space-y-4 scroll-mt-28">
        <h2 className="text-xl font-bold text-white">1. Problem &amp; Architectural Constraints</h2>
        <p className="text-sm text-zinc-300 leading-relaxed">{d.problemConstraints.narrative}</p>
        <ul className="space-y-2 text-xs sm:text-sm text-zinc-300 leading-relaxed">
          {d.problemConstraints.constraints.map((c, i) => (
            <li key={i}>• {c}</li>
          ))}
        </ul>
      </section>

      <section id="model-sft" className="p-6 sm:p-8 rounded-3xl bg-zinc-950/75 border border-white/10 space-y-4 scroll-mt-28">
        <h2 className="text-xl font-bold text-white">2. Model Selection &amp; Supervised Fine-Tuning</h2>
        <div className="p-4 rounded-2xl bg-blue-500/5 border border-blue-500/20 text-xs sm:text-sm text-zinc-200">
          <strong>Selected Model:</strong> {d.modelSelection.chosenModel} (evaluated against{' '}
          {d.modelSelection.comparedAgainst.join(' and ')})
        </div>
        <ul className="space-y-2 text-xs sm:text-sm text-zinc-300 leading-relaxed">
          {d.modelSelection.rationale.map((r, i) => (
            <li key={i}>• {r}</li>
          ))}
        </ul>
      </section>

      <section id="agentic-serving" className="p-6 sm:p-8 rounded-3xl bg-zinc-950/75 border border-white/10 space-y-5 scroll-mt-28">
        <h2 className="text-xl font-bold text-white">3. Agentic Orchestration &amp; Multi-LoRA Serving</h2>
        <p className="text-sm text-zinc-300 leading-relaxed">{d.agenticServing.runtimeDesign}</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {d.agenticServing.steps.map((step) => (
            <div key={step.stage} className="p-4 rounded-2xl bg-white/[0.02] border border-white/10">
              <div className="text-xs font-mono text-purple-300 font-semibold mb-1.5">{step.stage}</div>
              <p className="text-xs text-zinc-300 leading-relaxed">{step.detail}</p>
            </div>
          ))}
        </div>
        <ArchitectureDiagram type="billing-slm" />
      </section>

      <section id="inference-opt" className="p-6 sm:p-8 rounded-3xl bg-zinc-950/75 border border-white/10 space-y-4 scroll-mt-28">
        <h2 className="text-xl font-bold text-white">4. Inference &amp; Batch Throughput Optimization</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {d.optimizations.map((opt) => (
            <div key={opt.title} className="p-4 rounded-2xl bg-white/[0.02] border border-white/10 space-y-2">
              <div className="text-sm font-bold text-white">{opt.title}</div>
              <p className="text-xs text-zinc-300 leading-relaxed">{opt.summary}</p>
              <p className="text-[11px] font-mono text-zinc-400 leading-relaxed">{opt.caveat}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="impact-qualifications" className="p-6 sm:p-8 rounded-3xl bg-zinc-950/75 border border-white/10 space-y-5 scroll-mt-28">
        <h2 className="text-xl font-bold text-white">5. Business Impact &amp; Required Qualifications</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {d.impact.metrics.map((m) => (
            <div key={m.label} className="p-4 rounded-2xl bg-emerald-500/5 border border-emerald-500/20">
              <div className="text-2xl font-extrabold text-white font-sans mb-1">{m.value}</div>
              <div className="text-xs font-semibold text-emerald-300 mb-1">{m.label}</div>
              <div className="text-[11px] font-mono text-zinc-400">{m.note}</div>
            </div>
          ))}
        </div>
        <ul className="space-y-2 text-xs sm:text-sm text-zinc-300 leading-relaxed">
          {d.impact.qualifications.map((q, i) => (
            <li key={i}>• {q}</li>
          ))}
        </ul>
      </section>
    </DeepDiveLayout>
  );
}
