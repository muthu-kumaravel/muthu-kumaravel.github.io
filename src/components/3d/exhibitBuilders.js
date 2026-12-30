import * as THREE from 'three';

/**
 * CAD & PBR Geometry Helpers for Realistic Technical Visualizations
 */
export function createRoundedRectShape(w, h, r) {
  const shape = new THREE.Shape();
  const x = -w / 2;
  const y = -h / 2;
  const rad = Math.min(r, w / 2, h / 2);
  shape.moveTo(x + rad, y);
  shape.lineTo(x + w - rad, y);
  shape.quadraticCurveTo(x + w, y, x + w, y + rad);
  shape.lineTo(x + w, y + h - rad);
  shape.quadraticCurveTo(x + w, y + h, x + w - rad, y + h);
  shape.lineTo(x + rad, y + h);
  shape.quadraticCurveTo(x, y + h, x, y + h - rad);
  shape.lineTo(x, y + rad);
  shape.quadraticCurveTo(x, y, x + rad, y);
  return shape;
}

export function createBeveledSlab(width, depth, thickness, radius = 0.18, bevelSize = 0.04) {
  const shape = createRoundedRectShape(width, depth, radius);
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: thickness,
    bevelEnabled: true,
    bevelThickness: bevelSize,
    bevelSize,
    bevelSegments: 3,
    curveSegments: 12,
  });
  geo.center();
  geo.rotateX(Math.PI / 2);
  return geo;
}

export function addSemanticLink(
  group,
  edgesList,
  pulsesList,
  fromVec,
  toVec,
  fromId,
  toId,
  colorHex = 0x38bdf8,
  arcHeight = 0.35,
  tubeRadius = 0.022
) {
  const mid = new THREE.Vector3().addVectors(fromVec, toVec).multiplyScalar(0.5);
  mid.y += arcHeight;
  const curve = new THREE.QuadraticBezierCurve3(fromVec.clone(), mid, toVec.clone());
  const geo = new THREE.TubeGeometry(curve, 28, tubeRadius, 8, false);
  const mat = new THREE.MeshStandardMaterial({
    color: colorHex,
    metalness: 0.4,
    roughness: 0.25,
    emissive: colorHex,
    emissiveIntensity: 0.45,
    transparent: true,
    opacity: 0.52,
  });
  const line = new THREE.Mesh(geo, mat);
  group.add(line);
  edgesList.push({ line, mat, from: fromId, to: toId, baseColor: colorHex });

  const beadGeo = new THREE.SphereGeometry(0.065, 12, 12);
  const beadMat = new THREE.MeshBasicMaterial({
    color: 0xf0f9ff,
    transparent: true,
    opacity: 0.88,
  });
  const bead = new THREE.Mesh(beadGeo, beadMat);
  group.add(bead);
  pulsesList.push({
    mesh: bead,
    mat: beadMat,
    curve,
    from: fromId,
    to: toId,
    offset: Math.random(),
    speed: 0.22 + Math.random() * 0.08,
  });
}

function tagNodeRecursive(obj, nodeId) {
  obj.userData.nodeId = nodeId;
  obj.traverse((child) => {
    child.userData.nodeId = nodeId;
  });
}

function createAnodizedPlaque(title, subtitle, accentHex = '#38bdf8') {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 144;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#070d1a';
    ctx.fillRect(0, 0, 512, 144);
    ctx.strokeStyle = accentHex;
    ctx.lineWidth = 4;
    ctx.strokeRect(6, 6, 500, 132);
    ctx.fillStyle = accentHex;
    ctx.fillRect(6, 6, 12, 132);

    ctx.fillStyle = '#f8fafc';
    ctx.font = '700 32px ui-monospace, SFMono-Regular, Menlo, monospace';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(title, 36, 52);

    ctx.fillStyle = '#94a3b8';
    ctx.font = '500 22px ui-monospace, SFMono-Regular, Menlo, monospace';
    ctx.fillText(subtitle, 36, 98);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.anisotropy = 4;
  const mat = new THREE.MeshStandardMaterial({
    map: tex,
    metalness: 0.35,
    roughness: 0.35,
    emissive: 0x0f172a,
    emissiveIntensity: 0.15,
  });
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(2.15, 0.56, 0.08), mat);
  return mesh;
}

export function buildRealisticExhibit(exhibitId, rootGroup, nodesMap, edgesList, pulsesList) {
  const registerNode = (nodeId, group, accentHex) => {
    tagNodeRecursive(group, nodeId);
    rootGroup.add(group);
    nodesMap.set(nodeId, { group, accentHex: new THREE.Color(accentHex) });
  };

  // Shared PBR Material Factories
  const titaniumMat = (emissive = 0x0f172a, ei = 0.08) =>
    new THREE.MeshStandardMaterial({
      color: 0x1c2434,
      metalness: 0.88,
      roughness: 0.28,
      emissive,
      emissiveIntensity: ei,
    });

  const siliconDieMat = (emissive = 0x0ea5e9, ei = 0.14) =>
    new THREE.MeshPhysicalMaterial({
      color: 0x090e18,
      metalness: 0.72,
      roughness: 0.08,
      clearcoat: 1.0,
      clearcoatRoughness: 0.06,
      emissive,
      emissiveIntensity: ei,
    });

  const pcbMat = (emissive = 0x064e3b, ei = 0.06) =>
    new THREE.MeshStandardMaterial({
      color: 0x08151d,
      metalness: 0.28,
      roughness: 0.58,
      emissive,
      emissiveIntensity: ei,
    });

  const goldMat = (ei = 0.12) =>
    new THREE.MeshStandardMaterial({
      color: 0xf59e0b,
      metalness: 0.94,
      roughness: 0.18,
      emissive: 0xd97706,
      emissiveIntensity: ei,
    });

  const glassMat = (tint = 0x38bdf8, ei = 0.16, opacity = 0.36) =>
    new THREE.MeshPhysicalMaterial({
      color: 0x0f172a,
      metalness: 0.1,
      roughness: 0.08,
      clearcoat: 1.0,
      clearcoatRoughness: 0.05,
      transparent: true,
      opacity,
      emissive: tint,
      emissiveIntensity: ei,
    });

  // =========================================================================
  // EXHIBIT 1: MUSE SPARK OPEN (816B-A42B) MULTIMODAL MoE ARCHITECTURE
  // =========================================================================
  if (exhibitId === 'muse-spark-oss') {
    // Sleek full-span dark titanium architectural rail base
    const baseDeck = new THREE.Mesh(
      createBeveledSlab(15.6, 4.8, 0.14, 0.35, 0.04),
      titaniumMat(0x0f172a, 0.06)
    );
    baseDeck.position.set(0, -2.55, 0);
    rootGroup.add(baseDeck);

    // 1. Multimodal Perception Towers (x = -6.4) — NaViT Vision + Audio + Text BPE
    const percGroup = new THREE.Group();
    const percPad = new THREE.Mesh(createBeveledSlab(2.3, 4.0, 0.18, 0.16, 0.03), titaniumMat(0x38bdf8, 0.12));
    percPad.position.set(-6.4, -2.3, 0);
    percGroup.add(percPad);

    const percPlaque = createAnodizedPlaque('PERCEPTION', 'NaViT + Audio + Text', '#38bdf8');
    percPlaque.position.set(-6.4, -2.18, 2.04);
    percPlaque.rotation.x = -0.35;
    percGroup.add(percPlaque);

    // Vision Tower (5 stacked NaViT spatial patch glass wafers, back row z = -1.05)
    for (let v = 0; v < 5; v++) {
      const wafer = new THREE.Mesh(
        createBeveledSlab(1.15, 0.95, 0.08, 0.06, 0.015),
        glassMat(0x38bdf8, 0.25 + v * 0.04, 0.52)
      );
      wafer.position.set(-6.5, -1.6 + v * 0.42, -1.05);
      percGroup.add(wafer);
    }

    // Audio Tower (6 spectral waveform bars, center z = 0.05)
    [0.7, 1.3, 1.85, 1.5, 1.0, 0.6].forEach((h, i) => {
      const bar = new THREE.Mesh(
        new THREE.BoxGeometry(0.14, h, 0.22),
        siliconDieMat(0x06b6d4, 0.35)
      );
      bar.position.set(-7.05 + i * 0.22, -1.8 + h / 2, 0.05);
      percGroup.add(bar);
    });

    // Text BPE Token Rails (3 crisp vector columns with RoPE phase rings, front z = +1.15)
    for (let t = 0; t < 3; t++) {
      const tx = -6.8 + t * 0.42;
      const tCol = new THREE.Mesh(
        new THREE.CylinderGeometry(0.11, 0.11, 2.0, 16),
        siliconDieMat(0x38bdf8, 0.26)
      );
      tCol.position.set(tx, -0.95, 1.15);
      percGroup.add(tCol);
    }
    registerNode('perception-encoders', percGroup, 0x38bdf8);

    // 2. Sliding-Window Attention (x = -3.2) — 46/62 Layers, 2k Causal Band + 128Q:16KV GQA
    const swaGroup = new THREE.Group();
    const swaPad = new THREE.Mesh(createBeveledSlab(2.4, 4.0, 0.18, 0.16, 0.03), titaniumMat(0x60a5fa, 0.14));
    swaPad.position.set(-3.2, -2.3, 0);
    swaGroup.add(swaPad);

    const swaPlaque = createAnodizedPlaque('46x SLIDING ATTN', '2k Window · 128Q:16KV', '#60a5fa');
    swaPlaque.position.set(-3.2, -2.18, 2.04);
    swaPlaque.rotation.x = -0.35;
    swaGroup.add(swaPlaque);

    // GQA Head Compression Funnel (8 tall Query rails narrowing into 2 compact KV cache blocks)
    for (let q = 0; q < 4; q++) {
      const qBar = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.85, 0.28), glassMat(0x60a5fa, 0.28, 0.6));
      qBar.position.set(-3.9, -0.6, -0.9 + q * 0.6);
      swaGroup.add(qBar);
    }
    [-0.45, 0.45].forEach((kz) => {
      const kvBlock = new THREE.Mesh(createBeveledSlab(0.32, 0.55, 1.1, 0.05, 0.015), goldMat(0.28));
      kvBlock.position.set(-3.35, -1.1, kz);
      swaGroup.add(kvBlock);
    });

    // Banded Diagonal 7x7 Sliding-Window Attention Heatmap (only col <= row && row - col <= 2 lit)
    const swaMatrix = new THREE.Group();
    swaMatrix.position.set(-2.55, -0.45, 0);
    swaMatrix.rotation.y = -0.28;
    const swaCellGeo = new THREE.BoxGeometry(0.07, 0.27, 0.27);
    for (let row = 0; row < 7; row++) {
      for (let col = 0; col < 7; col++) {
        const inWindow = col <= row && row - col <= 2;
        const cMat = new THREE.MeshStandardMaterial({
          color: inWindow ? 0x1d4ed8 : 0x090d16,
          metalness: 0.4,
          roughness: 0.25,
          emissive: inWindow ? 0x60a5fa : 0x0f172a,
          emissiveIntensity: inWindow ? 0.52 : 0.02,
          transparent: true,
          opacity: inWindow ? 0.95 : 0.2,
        });
        const cell = new THREE.Mesh(swaCellGeo, cMat);
        cell.position.set(0, 0.96 - row * 0.32, -0.96 + col * 0.32);
        swaMatrix.add(cell);
      }
    }
    swaGroup.add(swaMatrix);
    registerNode('sliding-window-attn', swaGroup, 0x60a5fa);

    // 3. Global Full Attention (x = 0.0) — 16/62 Layers (Every 4th + Final) + QK/Out Norm + Skip Bridge
    const globGroup = new THREE.Group();
    const globPad = new THREE.Mesh(createBeveledSlab(2.4, 4.0, 0.18, 0.16, 0.03), titaniumMat(0x818cf8, 0.14));
    globPad.position.set(0.0, -2.3, 0);
    globGroup.add(globPad);

    const globPlaque = createAnodizedPlaque('16x GLOBAL ATTN', 'Every 4th + Final · 1M', '#818cf8');
    globPlaque.position.set(0.0, -2.18, 2.04);
    globPlaque.rotation.x = -0.35;
    globGroup.add(globPlaque);

    // QK-Norm & Gated Attention Projection Plates
    [-0.65, -0.32].forEach((gx, idx) => {
      const gatePlate = new THREE.Mesh(
        new THREE.BoxGeometry(0.12, 2.2, 2.4),
        glassMat(idx === 0 ? 0x818cf8 : 0xa855f7, 0.32, 0.55)
      );
      gatePlate.position.set(gx, -0.45, 0);
      globGroup.add(gatePlate);
    });

    // Full Lower-Triangular 7x7 Global Causal Attention Matrix (entire lower triangle lit)
    const globMatrix = new THREE.Group();
    globMatrix.position.set(0.42, -0.45, 0);
    globMatrix.rotation.y = -0.28;
    for (let row = 0; row < 7; row++) {
      for (let col = 0; col < 7; col++) {
        const isCausal = col <= row;
        const cMat = new THREE.MeshStandardMaterial({
          color: isCausal ? 0x312e81 : 0x090d16,
          metalness: 0.4,
          roughness: 0.25,
          emissive: isCausal ? 0x818cf8 : 0x0f172a,
          emissiveIntensity: isCausal ? 0.24 + (col / Math.max(1, row)) * 0.55 : 0.02,
          transparent: true,
          opacity: isCausal ? 0.94 : 0.2,
        });
        const cell = new THREE.Mesh(swaCellGeo, cMat);
        cell.position.set(0, 0.96 - row * 0.32, -0.96 + col * 0.32);
        globMatrix.add(cell);
      }
    }
    globGroup.add(globMatrix);

    // Gold Residual Skip Arch connecting input & output of the global block
    const skipCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.7, 0.65, -0.7),
      new THREE.Vector3(-0.1, 1.85, -0.35),
      new THREE.Vector3(0.5, 0.65, 0),
    ]);
    globGroup.add(new THREE.Mesh(new THREE.TubeGeometry(skipCurve, 28, 0.045, 10, false), goldMat(0.32)));
    registerNode('global-attention', globGroup, 0x818cf8);

    // 4. Sparse MoE Backbone (x = +3.2) — 256 Total Experts / Top-8 Active (~42B / 816B)
    const moeGroup = new THREE.Group();
    const moePad = new THREE.Mesh(createBeveledSlab(2.6, 4.0, 0.18, 0.16, 0.03), titaniumMat(0xc084fc, 0.14));
    moePad.position.set(3.2, -2.3, 0);
    moeGroup.add(moePad);

    const moePlaque = createAnodizedPlaque('256-MoE BACKBONE', 'Top-8 Active (~42B/816B)', '#c084fc');
    moePlaque.position.set(3.2, -2.18, 2.04);
    moePlaque.rotation.x = -0.35;
    moeGroup.add(moePlaque);

    // Top-K Gating Router Core on Left of MoE Rack
    const moeRouter = new THREE.Mesh(new THREE.OctahedronGeometry(0.42, 0), goldMat(0.38));
    moeRouter.position.set(2.25, -0.45, 0);
    moeGroup.add(moeRouter);

    // 6x6 High-Density Representative Matrix of Expert Blades with 8 Illuminated Active Experts
    const activeCoords = new Set(['0,2', '1,4', '2,1', '2,5', '3,3', '4,0', '4,4', '5,2']);
    const expertGeo = new THREE.BoxGeometry(0.24, 0.34, 0.34);
    for (let er = 0; er < 6; er++) {
      for (let ec = 0; ec < 6; ec++) {
        const isActive = activeCoords.has(`${er},${ec}`);
        const exMat = isActive
          ? siliconDieMat(0xc084fc, 0.72)
          : titaniumMat(0x1e293b, 0.05);
        const exBlade = new THREE.Mesh(expertGeo, exMat);
        exBlade.position.set(3.45 + (er % 2) * 0.32, 0.85 - er * 0.42, -1.1 + ec * 0.44);
        moeGroup.add(exBlade);
      }
    }
    registerNode('sparse-moe-routing', moeGroup, 0xc084fc);

    // 5. 1M-Context KV Compression & Autoregressive Logit Head (x = +6.4)
    const headGroup = new THREE.Group();
    const headPad = new THREE.Mesh(createBeveledSlab(2.3, 4.0, 0.18, 0.16, 0.03), titaniumMat(0x34d399, 0.14));
    headPad.position.set(6.4, -2.3, 0);
    headGroup.add(headPad);

    const headPlaque = createAnodizedPlaque('1M KV & LOGITS', '~3.7x KV Saving · BF16/FP4', '#34d399');
    headPlaque.position.set(6.4, -2.18, 2.04);
    headPlaque.rotation.x = -0.35;
    headGroup.add(headPlaque);

    // Quantized Serving Tier Slabs (NVFP4 / FP8 / BF16 weight footprint representation)
    [0.95, 0.65, 0.45].forEach((slabD, idx) => {
      const slab = new THREE.Mesh(
        createBeveledSlab(0.55, 1.15 * slabD, 0.28, 0.05, 0.015),
        glassMat(0x10b981, 0.28 + idx * 0.08, 0.6)
      );
      slab.position.set(5.75, -1.65 + idx * 0.45, -0.75);
      headGroup.add(slab);
    });

    // Vocabulary Logit Probability Spectrum (right side)
    [0.24, 0.5, 0.18, 0.94, 0.36, 0.66, 0.16, 0.44].forEach((p, idx) => {
      const barH = 0.4 + p * 2.3;
      const isPeak = p > 0.85;
      const bar = new THREE.Mesh(
        new THREE.BoxGeometry(0.36, barH, 0.24),
        isPeak
          ? new THREE.MeshStandardMaterial({ color: 0x10b981, metalness: 0.4, roughness: 0.2, emissive: 0x34d399, emissiveIntensity: 0.6 })
          : siliconDieMat(0x34d399, 0.18)
      );
      bar.position.set(6.75, -2.1 + barH / 2, (idx - 3.5) * 0.38);
      headGroup.add(bar);
    });
    registerNode('long-context-kv-head', headGroup, 0x34d399);

    // Semantic Data Flow Links across all 5 Muse Spark Open Stages
    [-1.05, 0.05, 1.15].forEach((z) => {
      addSemanticLink(rootGroup, edgesList, pulsesList, new THREE.Vector3(-5.8, -0.8, z), new THREE.Vector3(-3.9, -0.6, z * 0.6), 'perception-encoders', 'sliding-window-attn', 0x38bdf8, 0.22);
    });
    [-0.6, 0, 0.6].forEach((z) => {
      addSemanticLink(rootGroup, edgesList, pulsesList, new THREE.Vector3(-2.4, -0.45, z), new THREE.Vector3(-0.7, -0.45, z), 'sliding-window-attn', 'global-attention', 0x60a5fa, 0.18);
      addSemanticLink(rootGroup, edgesList, pulsesList, new THREE.Vector3(0.55, -0.45, z), new THREE.Vector3(2.25, -0.45, 0), 'global-attention', 'sparse-moe-routing', 0x818cf8, 0.22);
    });
    [-0.9, 0, 0.9].forEach((z) => {
      addSemanticLink(rootGroup, edgesList, pulsesList, new THREE.Vector3(4.0, -0.45, z), new THREE.Vector3(5.8, -0.8, z * 0.7), 'sparse-moe-routing', 'long-context-kv-head', 0xc084fc, 0.2);
    });
    return;
  }

  // =========================================================================
  // EXHIBIT 2: ACCELERATOR COMPUTE & MEMORY HIERARCHY (CAD Module)
  // =========================================================================
  if (exhibitId === 'gpu-architecture') {
    // Ground Organic Interposer Carrier Frame (visual base only)
    const carrier = new THREE.Mesh(
      createBeveledSlab(7.2, 7.2, 0.28, 0.35, 0.05),
      pcbMat(0x0f172a, 0.05)
    );
    carrier.position.set(0.3, -1.25, 0);
    rootGroup.add(carrier);

    // 1. Host Memory & PCIe Gen5 Edge Card (x = -5.2)
    const hostGroup = new THREE.Group();
    const pcieBoard = new THREE.Mesh(
      createBeveledSlab(2.4, 4.4, 0.16, 0.14, 0.02),
      pcbMat(0x64748b, 0.1)
    );
    pcieBoard.position.set(-5.0, -1.15, 0);
    hostGroup.add(pcieBoard);

    // Gold PCIe Edge Fingers
    for (let f = 0; f < 12; f++) {
      const finger = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.06, 0.16), goldMat(0.22));
      finger.position.set(-3.75, -1.15, -1.65 + f * 0.3);
      hostGroup.add(finger);
    }

    // Dual Host DRAM DIMM Modules + DMA Controller
    [-1.1, 1.1].forEach((dz) => {
      const dimm = new THREE.Mesh(
        createBeveledSlab(1.4, 0.55, 0.55, 0.06, 0.02),
        titaniumMat(0x94a3b8, 0.16)
      );
      dimm.position.set(-5.2, -0.78, dz);
      hostGroup.add(dimm);
    });
    const dmaChip = new THREE.Mesh(
      createBeveledSlab(0.85, 0.85, 0.22, 0.08, 0.02),
      siliconDieMat(0x64748b, 0.2)
    );
    dmaChip.position.set(-4.35, -0.95, 0);
    hostGroup.add(dmaChip);
    registerNode('host-dram', hostGroup, 0x94a3b8);

    // 2. 4 x 8-High Stacked HBM3e DRAM Towers (flanking interposer)
    const hbmGroup = new THREE.Group();
    const hbmCoords = [
      [-2.15, -2.25],
      [2.15, -2.25],
      [-2.15, 2.25],
      [2.15, 2.25],
    ];
    hbmCoords.forEach(([hx, hz]) => {
      // Base Interposer Pad
      const pad = new THREE.Mesh(createBeveledSlab(1.45, 1.25, 0.1, 0.08, 0.02), titaniumMat(0x38bdf8, 0.15));
      pad.position.set(hx, -1.02, hz);
      hbmGroup.add(pad);

      // 8 thin stacked silicon DRAM wafers with subtle TSV micro-glow seams
      for (let tier = 0; tier < 8; tier++) {
        const wafer = new THREE.Mesh(
          new THREE.BoxGeometry(1.22, 0.075, 1.02),
          siliconDieMat(0x38bdf8, tier % 2 === 0 ? 0.28 : 0.14)
        );
        wafer.position.set(hx, -0.9 + tier * 0.11, hz);
        hbmGroup.add(wafer);
      }

      // Top Heat-Spreader Cap
      const cap = new THREE.Mesh(createBeveledSlab(1.28, 1.08, 0.08, 0.06, 0.02), titaniumMat(0x38bdf8, 0.18));
      cap.position.set(hx, -0.02, hz);
      hbmGroup.add(cap);
    });
    registerNode('hbm-stacks', hbmGroup, 0x38bdf8);

    // 3. On-Chip SRAM / L2 Cache Ring & Silicon Interposer Traces (Center Base)
    const sramGroup = new THREE.Group();
    const interposer = new THREE.Mesh(
      createBeveledSlab(4.4, 4.4, 0.24, 0.2, 0.03),
      titaniumMat(0xa78bfa, 0.18)
    );
    interposer.position.set(0, -0.95, 0);
    sramGroup.add(interposer);

    // Dual Raised L2/SRAM Scratchpad Banks hugging the central die
    [-1.72, 1.72].forEach((sx) => {
      const bank = new THREE.Mesh(
        createBeveledSlab(0.58, 3.1, 0.28, 0.08, 0.02),
        glassMat(0xa78bfa, 0.34, 0.65)
      );
      bank.position.set(sx, -0.68, 0);
      sramGroup.add(bank);
    });
    registerNode('sram-cache', sramGroup, 0xa78bfa);

    // 4. Mirror Silicon Die + 4x4 Chamfered Matrix / Tensor Core Grid (Center Top)
    const coreGroup = new THREE.Group();
    const siliconSub = new THREE.Mesh(
      createBeveledSlab(2.75, 2.75, 0.22, 0.12, 0.02),
      siliconDieMat(0x22d3ee, 0.16)
    );
    siliconSub.position.set(0, -0.7, 0);
    coreGroup.add(siliconSub);

    const tileGeo = createBeveledSlab(0.5, 0.5, 0.16, 0.05, 0.015);
    const bezelGeo = new THREE.BoxGeometry(0.54, 0.05, 0.54);
    for (let r = 0; r < 4; r++) {
      for (let c = 0; c < 4; c++) {
        const tx = (c - 1.5) * 0.62;
        const tz = (r - 1.5) * 0.62;
        const bezel = new THREE.Mesh(bezelGeo, goldMat(0.18));
        bezel.position.set(tx, -0.56, tz);
        coreGroup.add(bezel);

        const tile = new THREE.Mesh(tileGeo, siliconDieMat(0x22d3ee, 0.34));
        tile.position.set(tx, -0.46, tz);
        coreGroup.add(tile);
      }
    }
    registerNode('tensor-cores', coreGroup, 0x22d3ee);

    // 5. High-Speed Interconnect Mezzanine & Optical Waveguide Transceivers (Right)
    const busGroup = new THREE.Group();
    const cageBody = new THREE.Mesh(
      createBeveledSlab(1.6, 3.6, 0.65, 0.12, 0.03),
      titaniumMat(0x34d399, 0.14)
    );
    cageBody.position.set(4.5, -0.78, 0);
    busGroup.add(cageBody);

    [-1.1, -0.37, 0.37, 1.1].forEach((bz) => {
      // Precision metallic shroud port
      const port = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.34, 0.42), goldMat(0.2));
      port.position.set(3.85, -0.78, bz);
      busGroup.add(port);

      // Optical fiber waveguide exiting right
      const fiber = new THREE.Mesh(
        new THREE.CylinderGeometry(0.06, 0.06, 2.2, 12),
        new THREE.MeshStandardMaterial({ color: 0x10b981, metalness: 0.3, roughness: 0.2, emissive: 0x34d399, emissiveIntensity: 0.48 })
      );
      fiber.rotation.z = Math.PI / 2;
      fiber.position.set(5.9, -0.78, bz);
      busGroup.add(fiber);
    });
    registerNode('interconnect-bus', busGroup, 0x34d399);

    // Copper & Optical Interposer Data Traces
    addSemanticLink(rootGroup, edgesList, pulsesList, new THREE.Vector3(-3.6, -0.95, -0.8), new THREE.Vector3(-2.15, -0.6, -1.8), 'host-dram', 'hbm-stacks', 0x94a3b8, 0.25);
    addSemanticLink(rootGroup, edgesList, pulsesList, new THREE.Vector3(-3.6, -0.95, 0.8), new THREE.Vector3(-2.15, -0.6, 1.8), 'host-dram', 'hbm-stacks', 0x94a3b8, 0.25);
    hbmCoords.forEach(([hx, hz]) => {
      addSemanticLink(rootGroup, edgesList, pulsesList, new THREE.Vector3(hx * 0.85, -0.5, hz * 0.8), new THREE.Vector3(hx * 0.72, -0.6, hz * 0.35), 'hbm-stacks', 'sram-cache', 0x38bdf8, 0.16);
    });
    addSemanticLink(rootGroup, edgesList, pulsesList, new THREE.Vector3(-1.5, -0.55, 0), new THREE.Vector3(-0.9, -0.45, 0), 'sram-cache', 'tensor-cores', 0xa78bfa, 0.12);
    addSemanticLink(rootGroup, edgesList, pulsesList, new THREE.Vector3(1.5, -0.55, 0), new THREE.Vector3(0.9, -0.45, 0), 'sram-cache', 'tensor-cores', 0xa78bfa, 0.12);
    addSemanticLink(rootGroup, edgesList, pulsesList, new THREE.Vector3(1.3, -0.5, -0.6), new THREE.Vector3(3.6, -0.75, -0.8), 'tensor-cores', 'interconnect-bus', 0x34d399, 0.25);
    addSemanticLink(rootGroup, edgesList, pulsesList, new THREE.Vector3(1.3, -0.5, 0.6), new THREE.Vector3(3.6, -0.75, 0.8), 'tensor-cores', 'interconnect-bus', 0x34d399, 0.25);
    return;
  }

  // =========================================================================
  // EXHIBIT 3: MULTI-AGENT AI & TOOL ORCHESTRATION GRAPH
  // =========================================================================
  if (exhibitId === 'multi-agent-graph') {
    // 1. Orchestrator & Conditional Router Core (Top Center Gyroscopic Manifold)
    const orchGroup = new THREE.Group();
    const orchCore = new THREE.Mesh(new THREE.OctahedronGeometry(0.65, 1), siliconDieMat(0x38bdf8, 0.42));
    orchCore.position.set(0, 2.0, 0);
    orchGroup.add(orchCore);

    const gimbal1 = new THREE.Mesh(new THREE.TorusGeometry(0.98, 0.04, 12, 48), titaniumMat(0x38bdf8, 0.28));
    gimbal1.position.set(0, 2.0, 0);
    gimbal1.rotation.x = Math.PI / 3;
    orchGroup.add(gimbal1);

    const gimbal2 = new THREE.Mesh(new THREE.TorusGeometry(1.14, 0.035, 12, 48), goldMat(0.24));
    gimbal2.position.set(0, 2.0, 0);
    gimbal2.rotation.y = Math.PI / 4;
    orchGroup.add(gimbal2);
    registerNode('orchestrator', orchGroup, 0x38bdf8);

    // 2. Specialist Planner & Multi-LoRA Agent Module (Left Studio Pod)
    const plannerGroup = new THREE.Group();
    const agentBase = new THREE.Mesh(createBeveledSlab(2.3, 2.1, 0.35, 0.2, 0.04), titaniumMat(0xa78bfa, 0.16));
    agentBase.position.set(-3.8, 0.35, 0.2);
    plannerGroup.add(agentBase);

    const glassCanopy = new THREE.Mesh(
      new THREE.CylinderGeometry(0.68, 0.8, 0.9, 24),
      glassMat(0xa78bfa, 0.28, 0.45)
    );
    glassCanopy.position.set(-3.8, 0.98, 0.2);
    plannerGroup.add(glassCanopy);

    // 3 Docked Specialist LoRA Adapter Cards along side of pod
    [-0.55, 0, 0.55].forEach((az) => {
      const adapter = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.72, 0.14), goldMat(0.28));
      adapter.position.set(-2.9, 0.8, 0.2 + az);
      plannerGroup.add(adapter);
    });
    registerNode('planner-agent', plannerGroup, 0xa78bfa);

    // 3. External Tools: Stacked Vector Index Platters + Sandbox Container (Foreground)
    const toolGroup = new THREE.Group();
    // Vector DB Platter Stack
    for (let p = 0; p < 3; p++) {
      const platter = new THREE.Mesh(
        new THREE.CylinderGeometry(0.68, 0.68, 0.14, 28),
        glassMat(0xfbbf24, 0.3, 0.6)
      );
      platter.position.set(-2.3, -0.55 + p * 0.26, 3.2);
      toolGroup.add(platter);
    }
    const spindle = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.85, 16), titaniumMat(0xfbbf24, 0.2));
    spindle.position.set(-2.3, -0.3, 3.2);
    toolGroup.add(spindle);

    // Deterministic Sandbox Box
    const sandboxCore = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.65, 0.65), siliconDieMat(0xfbbf24, 0.3));
    sandboxCore.position.set(-0.5, -0.3, 3.4);
    toolGroup.add(sandboxCore);
    const sandboxFrame = new THREE.Mesh(
      new THREE.BoxGeometry(0.95, 0.95, 0.95),
      new THREE.MeshStandardMaterial({ color: 0xf59e0b, wireframe: true, emissive: 0xfbbf24, emissiveIntensity: 0.28 })
    );
    sandboxFrame.position.set(-0.5, -0.3, 3.4);
    toolGroup.add(sandboxFrame);
    registerNode('tool-sandbox', toolGroup, 0xfbbf24);

    // 4. Shared State & Checkpointed Memory Bus (Architectural Foundation Deck)
    const stateGroup = new THREE.Group();
    const stateDeck = new THREE.Mesh(
      createBeveledSlab(8.6, 6.2, 0.28, 0.4, 0.05),
      titaniumMat(0x22d3ee, 0.14)
    );
    stateDeck.position.set(0, -1.85, 0.7);
    stateGroup.add(stateDeck);

    // Etched state-bus checkpoint rails
    [-1.4, 0, 1.4].forEach((rz) => {
      const rail = new THREE.Mesh(new THREE.BoxGeometry(6.8, 0.06, 0.12), glassMat(0x22d3ee, 0.4, 0.72));
      rail.position.set(0, -1.66, 0.7 + rz * 0.7);
      stateGroup.add(rail);
    });
    registerNode('shared-state', stateGroup, 0x22d3ee);

    // 5. Verifier & Guardrail Prism Gate (Right Pod)
    const verifierGroup = new THREE.Group();
    const verBase = new THREE.Mesh(createBeveledSlab(2.1, 2.0, 0.34, 0.2, 0.04), titaniumMat(0x34d399, 0.16));
    verBase.position.set(3.8, 0.35, 0.2);
    verifierGroup.add(verBase);

    // Twin Guardrail Gate Pillars + Prism Core
    [-0.6, 0.6].forEach((gz) => {
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.24, 1.3, 0.24), titaniumMat(0x34d399, 0.25));
      post.position.set(3.8, 1.15, 0.2 + gz);
      verifierGroup.add(post);
    });
    const verPrism = new THREE.Mesh(new THREE.OctahedronGeometry(0.45, 0), glassMat(0x34d399, 0.45, 0.75));
    verPrism.position.set(3.8, 1.15, 0.2);
    verifierGroup.add(verPrism);
    registerNode('verifier-agent', verifierGroup, 0x34d399);

    // Graph Message-Passing Conduits
    addSemanticLink(rootGroup, edgesList, pulsesList, new THREE.Vector3(-0.6, 1.9, 0), new THREE.Vector3(-2.7, 0.8, 0.2), 'orchestrator', 'planner-agent', 0x38bdf8, 0.45);
    addSemanticLink(rootGroup, edgesList, pulsesList, new THREE.Vector3(-3.3, 0.35, 1.2), new THREE.Vector3(-1.6, -0.1, 3.2), 'planner-agent', 'tool-sandbox', 0xfbbf24, 0.35);
    addSemanticLink(rootGroup, edgesList, pulsesList, new THREE.Vector3(-1.4, -0.6, 3.1), new THREE.Vector3(-0.8, -1.6, 1.6), 'tool-sandbox', 'shared-state', 0x22d3ee, 0.2);
    addSemanticLink(rootGroup, edgesList, pulsesList, new THREE.Vector3(-3.5, 0.15, 0.2), new THREE.Vector3(-2.2, -1.6, 0.2), 'planner-agent', 'shared-state', 0xa78bfa, 0.2);
    addSemanticLink(rootGroup, edgesList, pulsesList, new THREE.Vector3(0, 1.4, 0), new THREE.Vector3(0, -1.6, 0.7), 'orchestrator', 'shared-state', 0x22d3ee, 0.0);
    addSemanticLink(rootGroup, edgesList, pulsesList, new THREE.Vector3(0.6, 1.9, 0), new THREE.Vector3(3.3, 1.15, 0.2), 'orchestrator', 'verifier-agent', 0x34d399, 0.45);
    addSemanticLink(rootGroup, edgesList, pulsesList, new THREE.Vector3(2.1, -1.6, 0.2), new THREE.Vector3(3.5, 0.35, 0.2), 'shared-state', 'verifier-agent', 0x34d399, 0.2);
    return;
  }

  // =========================================================================
  // EXHIBIT 4: DISTRIBUTED COMPUTE RING & COLLECTIVE FABRIC (Rack Cluster)
  // =========================================================================
  // 1. 1U Control Plane & Gang Scheduler Head Node (Top)
  const coordGroup = new THREE.Group();
  const rackChassis = new THREE.Mesh(
    createBeveledSlab(3.0, 1.9, 0.48, 0.12, 0.03),
    titaniumMat(0x38bdf8, 0.18)
  );
  rackChassis.position.set(0, 2.85, 0);
  coordGroup.add(rackChassis);

  // Front LED status strips
  [-0.8, 0, 0.8].forEach((lx) => {
    const led = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.1, 0.08), glassMat(0x38bdf8, 0.6, 0.9));
    led.position.set(lx, 2.85, 0.98);
    coordGroup.add(led);
  });
  registerNode('coordinator', coordGroup, 0x38bdf8);

  // 2. 6 Liquid-Cooled Compute Node Blades arranged in a Hex Ring
  const workerCount = 6;
  const ringRadius = 4.35;
  const workerPositions = [];
  const workersGroup = new THREE.Group();

  for (let i = 0; i < workerCount; i++) {
    const angle = (i / workerCount) * Math.PI * 2;
    const wx = Math.cos(angle) * ringRadius;
    const wz = Math.sin(angle) * ringRadius;
    workerPositions.push(new THREE.Vector3(wx, 0.15, wz));

    const bladeGroup = new THREE.Group();
    bladeGroup.position.set(wx, 0.15, wz);
    bladeGroup.lookAt(0, 0.15, 0);

    // Brushed titanium server node enclosure
    const body = new THREE.Mesh(
      createBeveledSlab(1.25, 1.55, 1.35, 0.1, 0.025),
      titaniumMat(0x22d3ee, 0.16)
    );
    bladeGroup.add(body);

    // 4 Finned Copper/Dark Heatsink Plates on top
    for (let f = 0; f < 4; f++) {
      const fin = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.22, 0.1), goldMat(0.16));
      fin.position.set(0, 0.78, -0.36 + f * 0.24);
      bladeGroup.add(fin);
    }

    // Active status strip facing outward
    const statusStrip = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.08, 0.06), glassMat(0x22d3ee, 0.65, 0.9));
    statusStrip.position.set(0, 0.28, -0.8);
    bladeGroup.add(statusStrip);

    workersGroup.add(bladeGroup);
  }
  registerNode('compute-workers', workersGroup, 0x22d3ee);

  // 3. Bidirectional Ring All-Reduce Optical Spine + Splice Couplers
  const ringGroup = new THREE.Group();
  [0.05, -0.22].forEach((ry, idx) => {
    const track = new THREE.Mesh(
      new THREE.TorusGeometry(ringRadius, 0.055, 12, 84),
      siliconDieMat(idx === 0 ? 0x818cf8 : 0x38bdf8, 0.36)
    );
    track.rotation.x = Math.PI / 2;
    track.position.y = ry;
    ringGroup.add(track);
  });
  workerPositions.forEach((wp) => {
    const coupler = new THREE.Mesh(new THREE.SphereGeometry(0.18, 16, 16), goldMat(0.32));
    coupler.position.set(wp.x, -0.08, wp.z);
    ringGroup.add(coupler);
  });
  registerNode('ring-collectives', ringGroup, 0x818cf8);

  // 4. Central Optical Spine Switch + Cross-Node Mesh Trunks
  const meshGroup = new THREE.Group();
  const spineSwitch = new THREE.Mesh(
    createBeveledSlab(1.85, 1.85, 0.55, 0.25, 0.04),
    titaniumMat(0xc084fc, 0.22)
  );
  spineSwitch.position.set(0, 0.15, 0);
  meshGroup.add(spineSwitch);

  const switchCore = new THREE.Mesh(new THREE.CylinderGeometry(0.52, 0.52, 0.68, 24), glassMat(0xc084fc, 0.45, 0.72));
  switchCore.position.set(0, 0.15, 0);
  meshGroup.add(switchCore);

  workerPositions.forEach((wp) => {
    const trunk = new THREE.TubeGeometry(new THREE.LineCurve3(new THREE.Vector3(0, 0.15, 0), wp), 8, 0.04, 8, false);
    meshGroup.add(new THREE.Mesh(trunk, siliconDieMat(0xc084fc, 0.32)));
  });
  registerNode('mesh-routing', meshGroup, 0xc084fc);

  // 5. Distributed NVMe / Lustre Storage Array (Lower Bay Chassis)
  const sinkGroup = new THREE.Group();
  const storageRack = new THREE.Mesh(
    createBeveledSlab(5.8, 3.8, 0.6, 0.2, 0.04),
    titaniumMat(0x34d399, 0.16)
  );
  storageRack.position.set(0, -2.35, 0);
  sinkGroup.add(storageRack);

  // 6 NVMe Drive Sled Bays with subtle emerald indicators
  for (let b = 0; b < 6; b++) {
    const bx = -2.1 + b * 0.84;
    const sled = new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.34, 3.2), siliconDieMat(0x34d399, 0.22));
    sled.position.set(bx, -2.3, 0);
    sinkGroup.add(sled);

    const bayLed = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.06, 0.06), glassMat(0x34d399, 0.7, 0.9));
    bayLed.position.set(bx, -2.3, 1.63);
    sinkGroup.add(bayLed);
  }
  registerNode('checkpoint-store', sinkGroup, 0x34d399);

  // Cluster Traffic Streams
  workerPositions.forEach((wp, i) => {
    if (i % 2 === 0) {
      addSemanticLink(rootGroup, edgesList, pulsesList, new THREE.Vector3(0, 2.6, 0), wp.clone().setY(0.8), 'coordinator', 'compute-workers', 0x38bdf8, 0.28);
      addSemanticLink(rootGroup, edgesList, pulsesList, wp.clone().setY(-0.5), new THREE.Vector3(wp.x * 0.45, -2.0, wp.z * 0.45), 'compute-workers', 'checkpoint-store', 0x34d399, -0.15);
    }
    const nextWp = workerPositions[(i + 1) % workerCount];
    addSemanticLink(rootGroup, edgesList, pulsesList, wp, nextWp, 'compute-workers', 'ring-collectives', 0x818cf8, 0.12);
  });
  addSemanticLink(rootGroup, edgesList, pulsesList, workerPositions[0], new THREE.Vector3(0, 0.25, 0), 'compute-workers', 'mesh-routing', 0xc084fc, 0.25);
  addSemanticLink(rootGroup, edgesList, pulsesList, new THREE.Vector3(0, 0.25, 0), workerPositions[3], 'compute-workers', 'mesh-routing', 0xc084fc, 0.25);
}
