import React, { useState, useMemo } from 'react';
import { Calculator, Info } from 'lucide-react';
import { sound } from '../../utils/audioEngine';

const WORKLOAD_PROFILES = [
  { id: 'dense-27b', label: 'Synthetic 27B Dense', activeParamsB: 27 },
  { id: 'moe-35b-a3b', label: 'Synthetic 35B / 3B-Active MoE', activeParamsB: 3.5 },
  { id: 'dense-70b', label: 'Synthetic 70B Dense', activeParamsB: 70 },
];

const ACCELERATOR_PROFILES = [
  {
    id: 'tpu-v6e-synth',
    label: 'TPU v6e-Class Reference (User-Editable)',
    defaultPeakTflops: 918,
    defaultHourlyRate: 2.7,
    rateNote: 'Illustrative user-editable $/chip-hr placeholder',
  },
  {
    id: 'gpu-h100-synth',
    label: 'H100-Class Reference (User-Editable)',
    defaultPeakTflops: 989,
    defaultHourlyRate: 8.5,
    rateNote: 'Illustrative user-editable $/GPU-hr placeholder',
  },
];

export function SyntheticTcoCalculator() {
  const [workloadId, setWorkloadId] = useState('moe-35b-a3b');
  const [accelId, setAccelId] = useState('tpu-v6e-synth');
  const [chipCount, setChipCount] = useState(256);
  const [tokensTrillions, setTokensTrillions] = useState(0.5);
  const [assumedMfuPct, setAssumedMfuPct] = useState(38);
  const [commOverheadPct, setCommOverheadPct] = useState(12);
  const [ckptIntervalHours, setCkptIntervalHours] = useState(2);
  const [ckptSaveMinutes, setCkptSaveMinutes] = useState(4);
  const [lustreTb, setLustreTb] = useState(40);
  const [gcsTb, setGcsTb] = useState(120);
  const [hourlyRateUsd, setHourlyRateUsd] = useState(2.7);
  const [lustreRatePerTbMonth, setLustreRatePerTbMonth] = useState(200);
  const [gcsRatePerTbMonth, setGcsRatePerTbMonth] = useState(20);

  const selectedWorkload =
    WORKLOAD_PROFILES.find((w) => w.id === workloadId) || WORKLOAD_PROFILES[1];
  const selectedAccel =
    ACCELERATOR_PROFILES.find((a) => a.id === accelId) || ACCELERATOR_PROFILES[0];

  const handleAccelChange = (id) => {
    sound.playClick();
    setAccelId(id);
    const next = ACCELERATOR_PROFILES.find((a) => a.id === id);
    if (next) setHourlyRateUsd(next.defaultHourlyRate);
  };

  const results = useMemo(() => {
    // Standard 6 * N_active * D transformer FLOPs heuristic (illustrative formula)
    const totalTokens = tokensTrillions * 1e12;
    const activeParams = selectedWorkload.activeParamsB * 1e9;
    const totalFlops = 6 * activeParams * totalTokens;

    const peakClusterFlopsPerSec = chipCount * selectedAccel.defaultPeakTflops * 1e12;
    const effectiveMfu = Math.max(0.05, assumedMfuPct / 100);
    const baseComputeSeconds = totalFlops / (peakClusterFlopsPerSec * effectiveMfu);

    const commAdjustedHours = (baseComputeSeconds / 3600) * (1 + commOverheadPct / 100);
    const ckptOverheadRatio = (ckptSaveMinutes / 60) / Math.max(0.25, ckptIntervalHours);
    const totalWallHours = commAdjustedHours * (1 + ckptOverheadRatio);
    const totalWallDays = totalWallHours / 24;

    const chipHours = totalWallHours * chipCount;
    const computeCostUsd = chipHours * hourlyRateUsd;
    const runMonths = totalWallHours / (24 * 30);
    const storageCostUsd =
      (lustreTb * lustreRatePerTbMonth + gcsTb * gcsRatePerTbMonth) * runMonths;
    const totalSyntheticUsd = computeCostUsd + storageCostUsd;

    return {
      totalFlopsSci: totalFlops.toExponential(2),
      commAdjustedHours: commAdjustedHours.toFixed(1),
      totalWallHours: totalWallHours.toFixed(1),
      totalWallDays: totalWallDays.toFixed(2),
      chipHours: Math.round(chipHours).toLocaleString(),
      computeCostUsd: Math.round(computeCostUsd).toLocaleString(),
      storageCostUsd: Math.round(storageCostUsd).toLocaleString(),
      totalSyntheticUsd: Math.round(totalSyntheticUsd).toLocaleString(),
    };
  }, [
    tokensTrillions,
    selectedWorkload,
    chipCount,
    selectedAccel,
    assumedMfuPct,
    commOverheadPct,
    ckptSaveMinutes,
    ckptIntervalHours,
    hourlyRateUsd,
    lustreTb,
    lustreRatePerTbMonth,
    gcsTb,
    gcsRatePerTbMonth,
  ]);

  return (
    <div className="p-6 sm:p-8 rounded-3xl bg-zinc-950/90 border border-white/15 shadow-2xl relative overflow-hidden my-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6 pb-4 border-b border-white/10">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono text-cyan-400 uppercase tracking-widest font-semibold mb-1">
            <Calculator size={14} /> Synthetic Scenario Model (Illustrative Only)
          </div>
          <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
            Training-Time &amp; Storage Overhead Calculator
          </h3>
        </div>
        <span className="px-3 py-1 rounded-full bg-amber-500/10 text-amber-300 border border-amber-500/25 text-[11px] font-mono self-start sm:self-auto">
          Example Inputs • Not Live Telemetry
        </span>
      </div>

      {/* Transparency Banner */}
      <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 text-xs text-zinc-300 leading-relaxed mb-6 flex items-start gap-3">
        <Info size={16} className="text-cyan-400 shrink-0 mt-0.5" />
        <div>
          <strong>Model Transparency:</strong> Every parameter below is a user-controlled synthetic assumption—not a historical customer corpus, observed trace, or guaranteed cost-saving output. Separately from this interactive model, selected owner-reported POCs indicated an estimated 10–25% lower training cost than comparable H100/H200 configurations under GCP on-demand pricing assumptions.
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Inputs */}
        <div className="lg:col-span-7 space-y-5">
          {/* Workload & Accelerator */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-[11px] font-mono text-zinc-400 uppercase tracking-wider block mb-2">
                Synthetic Workload Profile (User-Entered)
              </label>
              <div className="space-y-1.5">
                {WORKLOAD_PROFILES.map((w) => (
                  <button
                    key={w.id}
                    type="button"
                    onClick={() => {
                      sound.playClick();
                      setWorkloadId(w.id);
                    }}
                    className={`w-full p-2.5 rounded-xl text-left border text-xs transition-all ${
                      workloadId === w.id
                        ? 'bg-blue-500/15 border-blue-500/40 text-white font-semibold'
                        : 'bg-white/[0.02] border-white/10 text-zinc-400 hover:text-white'
                    }`}
                  >
                    <div>{w.label}</div>
                    <div className="text-[10px] font-mono text-zinc-400">
                      {w.activeParamsB}B active params (6·N·D heuristic)
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="text-[11px] font-mono text-zinc-400 uppercase tracking-wider block mb-2">
                Reference Accelerator Profile (User-Entered)
              </label>
              <div className="space-y-1.5">
                {ACCELERATOR_PROFILES.map((a) => (
                  <button
                    key={a.id}
                    type="button"
                    onClick={() => handleAccelChange(a.id)}
                    className={`w-full p-2.5 rounded-xl text-left border text-xs transition-all ${
                      accelId === a.id
                        ? 'bg-purple-500/15 border-purple-500/40 text-white font-semibold'
                        : 'bg-white/[0.02] border-white/10 text-zinc-400 hover:text-white'
                    }`}
                  >
                    <div>{a.label}</div>
                    <div className="text-[10px] font-mono text-zinc-400">
                      Assumed Peak: {a.defaultPeakTflops} TFLOPS/chip (BF16 ref)
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Sliders */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <div className="flex justify-between text-xs font-mono text-zinc-300 mb-1">
                <span>Selected Chip Count</span>
                <span className="text-blue-400 font-bold">{chipCount} chips</span>
              </div>
              <input
                type="range"
                min="64"
                max="1024"
                step="64"
                value={chipCount}
                onChange={(e) => setChipCount(+e.target.value)}
                className="w-full accent-blue-500 cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs font-mono text-zinc-300 mb-1">
                <span>Hypothetical Tokens</span>
                <span className="text-cyan-400 font-bold">{tokensTrillions}T tokens</span>
              </div>
              <input
                type="range"
                min="0.1"
                max="5.0"
                step="0.1"
                value={tokensTrillions}
                onChange={(e) => setTokensTrillions(+e.target.value)}
                className="w-full accent-cyan-500 cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs font-mono text-zinc-300 mb-1">
                <span>Assumed MFU</span>
                <span className="text-emerald-400 font-bold">{assumedMfuPct}%</span>
              </div>
              <input
                type="range"
                min="20"
                max="55"
                step="1"
                value={assumedMfuPct}
                onChange={(e) => setAssumedMfuPct(+e.target.value)}
                className="w-full accent-emerald-500 cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs font-mono text-zinc-300 mb-1">
                <span>Assumed ICI/DCN Overhead</span>
                <span className="text-purple-400 font-bold">{commOverheadPct}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="35"
                step="1"
                value={commOverheadPct}
                onChange={(e) => setCommOverheadPct(+e.target.value)}
                className="w-full accent-purple-500 cursor-pointer"
              />
            </div>
          </div>

          {/* Numeric Inputs for Checkpoint & Storage & Pricing */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2 border-t border-white/10 text-xs font-mono">
            <label className="space-y-1">
              <span className="text-[10px] text-zinc-400 block">Assumed $/chip-hr (USD)</span>
              <input
                type="number"
                min="0.5"
                step="0.1"
                value={hourlyRateUsd}
                onChange={(e) => setHourlyRateUsd(Math.max(0.1, +e.target.value || 0))}
                className="w-full px-2.5 py-1.5 rounded-lg bg-black/60 border border-white/15 text-white"
              />
            </label>
            <label className="space-y-1">
              <span className="text-[10px] text-zinc-400 block">Ckpt Interval (hrs)</span>
              <input
                type="number"
                min="0.5"
                step="0.5"
                value={ckptIntervalHours}
                onChange={(e) => setCkptIntervalHours(Math.max(0.5, +e.target.value || 0.5))}
                className="w-full px-2.5 py-1.5 rounded-lg bg-black/60 border border-white/15 text-white"
              />
            </label>
            <label className="space-y-1">
              <span className="text-[10px] text-zinc-400 block">Sync I/O Stall (min)</span>
              <input
                type="number"
                min="0"
                step="1"
                value={ckptSaveMinutes}
                onChange={(e) => setCkptSaveMinutes(Math.max(0, +e.target.value || 0))}
                className="w-full px-2.5 py-1.5 rounded-lg bg-black/60 border border-white/15 text-white"
              />
            </label>
            <label className="space-y-1">
              <span className="text-[10px] text-zinc-400 block">Lustre Active (TB)</span>
              <input
                type="number"
                min="0"
                step="10"
                value={lustreTb}
                onChange={(e) => setLustreTb(Math.max(0, +e.target.value || 0))}
                className="w-full px-2.5 py-1.5 rounded-lg bg-black/60 border border-white/15 text-white"
              />
            </label>
            <label className="space-y-1">
              <span className="text-[10px] text-zinc-400 block">Lustre $/TB-mo</span>
              <input
                type="number"
                min="0"
                step="10"
                value={lustreRatePerTbMonth}
                onChange={(e) => setLustreRatePerTbMonth(Math.max(0, +e.target.value || 0))}
                className="w-full px-2.5 py-1.5 rounded-lg bg-black/60 border border-white/15 text-white"
              />
            </label>
            <label className="space-y-1">
              <span className="text-[10px] text-zinc-400 block">GCS Archive (TB)</span>
              <input
                type="number"
                min="0"
                step="20"
                value={gcsTb}
                onChange={(e) => setGcsTb(Math.max(0, +e.target.value || 0))}
                className="w-full px-2.5 py-1.5 rounded-lg bg-black/60 border border-white/15 text-white"
              />
            </label>
            <label className="space-y-1">
              <span className="text-[10px] text-zinc-400 block">GCS $/TB-mo</span>
              <input
                type="number"
                min="0"
                step="2"
                value={gcsRatePerTbMonth}
                onChange={(e) => setGcsRatePerTbMonth(Math.max(0, +e.target.value || 0))}
                className="w-full px-2.5 py-1.5 rounded-lg bg-black/60 border border-white/15 text-white"
              />
            </label>
          </div>
        </div>

        {/* Outputs & Formulas */}
        <div className="lg:col-span-5 flex flex-col justify-between p-5 rounded-2xl bg-black/60 border border-white/10 space-y-4">
          <div className="space-y-3">
            <div className="flex items-center justify-between text-[11px] font-mono text-zinc-400 uppercase tracking-wider">
              <span>Calculated Synthetic Outputs</span>
              <span className="text-cyan-400">Formula-Derived</span>
            </div>

            <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 text-center">
              <div className="text-3xl sm:text-4xl font-extrabold text-white font-sans">
                {results.totalWallDays} days
              </div>
              <div className="text-xs font-mono text-cyan-400 mt-1">
                {results.totalWallHours} wall-clock hours ({results.chipHours} chip-hours)
              </div>
            </div>

            <div className="space-y-2 text-xs font-mono">
              <div className="flex justify-between p-2.5 rounded-lg bg-white/[0.02] border border-white/5">
                <span className="text-zinc-400">Total Compute FLOPs</span>
                <span className="text-white">{results.totalFlopsSci} FLOPs</span>
              </div>
              <div className="flex justify-between p-2.5 rounded-lg bg-white/[0.02] border border-white/5">
                <span className="text-zinc-400">Compute Cost (User Rate)</span>
                <span className="text-blue-300 font-semibold">${results.computeCostUsd}</span>
              </div>
              <div className="flex justify-between p-2.5 rounded-lg bg-white/[0.02] border border-white/5">
                <span className="text-zinc-400">Tiered Storage Cost (Lustre + GCS)</span>
                <span className="text-purple-300 font-semibold">${results.storageCostUsd}</span>
              </div>
              <div className="flex justify-between p-2.5 rounded-lg bg-blue-500/10 border border-blue-500/25">
                <span className="text-zinc-200 font-semibold">Combined Scenario Estimate</span>
                <span className="text-white font-bold">${results.totalSyntheticUsd} USD</span>
              </div>
            </div>
          </div>

          {/* Visible Formulas */}
          <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 text-[10px] font-mono text-zinc-400 space-y-1 leading-relaxed">
            <div className="text-zinc-300 font-semibold uppercase">Formulas &amp; Sources:</div>
            <div>• FLOPs = 6 × N_active × D_tokens (Calculated)</div>
            <div>• Base_Hours = FLOPs / (Chips × Peak_TFLOPS × MFU × 3600)</div>
            <div>• Total_Hours = Base_Hours × (1 + ICI/DCN%) × (1 + Ckpt_Stall / Ckpt_Int)</div>
            <div>• Pricing &amp; capacity inputs are 100% user-entered synthetic assumptions.</div>
          </div>
        </div>
      </div>
    </div>
  );
}
