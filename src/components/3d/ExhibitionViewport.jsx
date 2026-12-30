import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { Plus, Minus, RotateCcw, Maximize2 } from 'lucide-react';
import { buildRealisticExhibit } from './exhibitBuilders';

/**
 * Static Conceptual SVG Fallback when WebGL is unavailable or disabled.
 */
function StaticExhibitionFallback({ exhibit, selectedNodeId, onSelectNode }) {
  const comps = exhibit.components;
  const cx = 320;
  const cy = 190;

  const positions = comps.map((c, idx) => {
    if (exhibit.id === 'muse-spark-oss' || exhibit.id === 'neural-network') {
      const x = 80 + (idx * 480) / Math.max(1, comps.length - 1);
      return { x, y: cy };
    }
    if (exhibit.id === 'gpu-architecture') {
      const coords = [
        { x: 95, y: 230 },
        { x: 225, y: 145 },
        { x: 350, y: 195 },
        { x: 465, y: 145 },
        { x: 555, y: 245 },
      ];
      return coords[idx] || { x: cx, y: cy };
    }
    const angle = (idx / comps.length) * Math.PI * 2 - Math.PI / 2;
    return { x: cx + Math.cos(angle) * 150, y: cy + Math.sin(angle) * 105 };
  });

  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-6 bg-[#030712] text-center select-none">
      <div className="text-[11px] font-mono text-zinc-400 mb-3">
        Interactive Conceptual Illustration (WebGL Fallback)
      </div>
      <svg viewBox="0 0 640 380" className="w-full max-w-2xl rounded-2xl border border-white/10 bg-[#050a18]">
        {comps.map((c, idx) =>
          (c.connectedIds || []).map((targetId) => {
            const targetIdx = comps.findIndex((t) => t.id === targetId);
            if (targetIdx <= idx) return null;
            const p1 = positions[idx];
            const p2 = positions[targetIdx];
            const isHighlighted =
              !selectedNodeId || selectedNodeId === c.id || selectedNodeId === targetId;
            return (
              <line
                key={`${c.id}-${targetId}`}
                x1={p1.x}
                y1={p1.y}
                x2={p2.x}
                y2={p2.y}
                stroke={isHighlighted ? '#38bdf8' : '#334155'}
                strokeWidth={isHighlighted ? 2.5 : 1.2}
                strokeOpacity={isHighlighted ? 0.75 : 0.3}
              />
            );
          })
        )}

        {comps.map((c, idx) => {
          const p = positions[idx];
          const isSelected = selectedNodeId === c.id;
          return (
            <g
              key={c.id}
              onClick={() => onSelectNode(isSelected ? null : c.id)}
              className="cursor-pointer"
            >
              <circle
                cx={p.x}
                cy={p.y}
                r={isSelected ? 34 : 28}
                fill="#0b1326"
                stroke={c.accentHex}
                strokeWidth={isSelected ? 3 : 1.6}
              />
              <text
                x={p.x}
                y={p.y + 4}
                textAnchor="middle"
                fill="#f8fafc"
                fontSize="10"
                fontFamily="monospace"
                fontWeight={isSelected ? '700' : '500'}
              >
                {c.shortLabel}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

export function ExhibitionViewport({ exhibit, selectedNodeId, onSelectNode }) {
  const containerRef = useRef(null);
  const [webglFailed, setWebglFailed] = useState(() => {
    try {
      const c = document.createElement('canvas');
      return !(window.WebGLRenderingContext && (c.getContext('webgl2') || c.getContext('webgl')));
    } catch {
      return true;
    }
  });
  const [hoveredNodeId, setHoveredNodeId] = useState(null);

  const selectedNodeRef = useRef(selectedNodeId);
  const controlsRef = useRef(null);
  const cameraRef = useRef(null);
  const cameraAnimRef = useRef({
    active: false,
    camGoal: new THREE.Vector3(),
    targetGoal: new THREE.Vector3(),
  });

  useEffect(() => {
    selectedNodeRef.current = selectedNodeId;

    const targetComp = selectedNodeId
      ? exhibit.components.find((c) => c.id === selectedNodeId)
      : null;
    const camSrc = targetComp ? targetComp.focusCam : exhibit.overviewCam;
    const tgtSrc = targetComp ? targetComp.focusTarget : exhibit.overviewTarget;

    cameraAnimRef.current = {
      active: true,
      camGoal: new THREE.Vector3(camSrc.x, camSrc.y, camSrc.z),
      targetGoal: new THREE.Vector3(tgtSrc.x, tgtSrc.y, tgtSrc.z),
    };
  }, [exhibit, selectedNodeId]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || webglFailed) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      queueMicrotask(() => setWebglFailed(true));
      return;
    }

    const w = Math.max(container.clientWidth, 300);
    const h = Math.max(container.clientHeight, 300);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x030712);
    scene.fog = new THREE.FogExp2(0x030712, 0.022);

    // Realistic PBR Studio Environment Map (gives brushed metal, gold & glass real specular reflections)
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTexture = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTexture;
    scene.environmentIntensity = 0.72;

    const camera = new THREE.PerspectiveCamera(42, w / h, 0.1, 200);
    camera.position.set(exhibit.overviewCam.x, exhibit.overviewCam.y, exhibit.overviewCam.z);
    cameraRef.current = camera;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(w, h);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.enablePan = true;
    controls.enableZoom = true;
    controls.minDistance = 4.2;
    controls.maxDistance = 26;
    controls.maxPolarAngle = Math.PI / 1.9;
    controls.target.set(exhibit.overviewTarget.x, exhibit.overviewTarget.y, exhibit.overviewTarget.z);
    controls.update();
    controlsRef.current = controls;

    const stopAutoCamera = () => {
      cameraAnimRef.current.active = false;
    };
    controls.addEventListener('start', stopAutoCamera);

    // Controlled 3-Point Studio Lighting
    const hemiLight = new THREE.HemisphereLight(0xdbeafe, 0x0f172a, 0.55);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xf0f9ff, 1.8);
    keyLight.position.set(8, 13, 9);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x818cf8, 0.95);
    rimLight.position.set(-10, 5, -9);
    scene.add(rimLight);

    const underFill = new THREE.DirectionalLight(0x38bdf8, 0.35);
    underFill.position.set(0, -8, 6);
    scene.add(underFill);

    // Subtle Dark Architectural Studio Floor & Reference Grid
    const floorGeo = new THREE.CircleGeometry(22, 64);
    const floorMat = new THREE.MeshStandardMaterial({
      color: 0x040916,
      metalness: 0.4,
      roughness: 0.72,
    });
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -3.25;
    scene.add(floor);

    const grid = new THREE.GridHelper(24, 24, 0x1e293b, 0x0f172a);
    grid.position.y = -3.23;
    grid.material.transparent = true;
    grid.material.opacity = 0.42;
    scene.add(grid);

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    const nodesMap = new Map();
    const edgesList = [];
    const pulsesList = [];
    buildRealisticExhibit(exhibit.id, rootGroup, nodesMap, edgesList, pulsesList);

    // Store each mesh's baseline emissive intensity so selection elevates rather than flattens contrast
    nodesMap.forEach((entry) => {
      entry.group.traverse((child) => {
        if (child.isMesh && child.material && typeof child.material.emissiveIntensity === 'number') {
          child.userData.baseEmissive = child.material.emissiveIntensity;
        }
      });
    });

    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let downPos = null;

    const getHitNodeId = (clientX, clientY) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const targets = Array.from(nodesMap.values()).map((n) => n.group);
      const hits = raycaster.intersectObjects(targets, true);
      return hits.length > 0 ? hits[0].object.userData.nodeId || null : null;
    };

    const handlePointerDown = (e) => {
      downPos = { x: e.clientX, y: e.clientY };
    };

    const handlePointerMove = (e) => {
      const hitId = getHitNodeId(e.clientX, e.clientY);
      setHoveredNodeId(hitId);
      renderer.domElement.style.cursor = hitId ? 'pointer' : 'grab';
    };

    const handlePointerUp = (e) => {
      if (!downPos) return;
      const dist = Math.hypot(e.clientX - downPos.x, e.clientY - downPos.y);
      downPos = null;
      if (dist < 6) {
        const hitId = getHitNodeId(e.clientX, e.clientY);
        onSelectNode(hitId || null);
      }
    };

    renderer.domElement.addEventListener('pointerdown', handlePointerDown);
    renderer.domElement.addEventListener('pointermove', handlePointerMove);
    renderer.domElement.addEventListener('pointerup', handlePointerUp);

    const handleContextLost = (e) => {
      e.preventDefault();
      setWebglFailed(true);
    };
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost);

    const resizeObserver = new ResizeObserver(() => {
      if (!container) return;
      const nw = Math.max(container.clientWidth, 300);
      const nh = Math.max(container.clientHeight, 300);
      camera.aspect = nw / nh;
      camera.updateProjectionMatrix();
      renderer.setSize(nw, nh);
    });
    resizeObserver.observe(container);

    const clock = new THREE.Clock();
    let frameId = null;

    const animate = () => {
      const delta = clock.getDelta();
      const activeId = selectedNodeRef.current;

      if (cameraAnimRef.current.active) {
        camera.position.lerp(cameraAnimRef.current.camGoal, prefersReduced ? 1 : 0.08);
        controls.target.lerp(cameraAnimRef.current.targetGoal, prefersReduced ? 1 : 0.09);
        if (camera.position.distanceTo(cameraAnimRef.current.camGoal) < 0.05) {
          cameraAnimRef.current.active = false;
        }
      }

      nodesMap.forEach((entry, id) => {
        const isSelected = activeId === id;
        const activeComp = activeId ? exhibit.components.find((c) => c.id === activeId) : null;
        const isNeighbor = activeComp && activeComp.connectedIds?.includes(id);

        entry.group.traverse((child) => {
          if (child.isMesh && child.material && typeof child.material.emissiveIntensity === 'number') {
            const base = child.userData.baseEmissive ?? 0.2;
            const multiplier = isSelected ? 2.1 : isNeighbor ? 1.25 : activeId ? 0.32 : 1.0;
            const targetEmissive = Math.min(1.0, base * multiplier);
            child.material.emissiveIntensity += (targetEmissive - child.material.emissiveIntensity) * 0.12;
          }
        });

        const targetScale = isSelected ? 1.045 : 1.0;
        const nextScale = entry.group.scale.x + (targetScale - entry.group.scale.x) * 0.12;
        entry.group.scale.setScalar(nextScale);
      });

      edgesList.forEach((edge) => {
        const isRelevant = !activeId || edge.from === activeId || edge.to === activeId;
        const targetOpacity = isRelevant ? (activeId ? 0.88 : 0.5) : 0.12;
        edge.mat.opacity += (targetOpacity - edge.mat.opacity) * 0.12;
      });

      pulsesList.forEach((p) => {
        if (!prefersReduced) {
          p.offset = (p.offset + delta * p.speed) % 1;
        }
        const pt = p.curve.getPoint(p.offset);
        p.mesh.position.copy(pt);
        const isRelevant = !activeId || p.from === activeId || p.to === activeId;
        p.mat.opacity = isRelevant ? 0.92 : 0.14;
      });

      controls.update();
      renderer.render(scene, camera);
      frameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      if (frameId) cancelAnimationFrame(frameId);
      resizeObserver.disconnect();
      controls.removeEventListener('start', stopAutoCamera);
      controls.dispose();
      renderer.domElement.removeEventListener('pointerdown', handlePointerDown);
      renderer.domElement.removeEventListener('pointermove', handlePointerMove);
      renderer.domElement.removeEventListener('pointerup', handlePointerUp);
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
      scene.traverse((obj) => {
        if (obj.geometry) obj.geometry.dispose();
        if (obj.material) {
          const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
          mats.forEach((m) => {
            if (m.map) m.map.dispose();
            m.dispose();
          });
        }
      });
      envTexture.dispose();
      pmremGenerator.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, [exhibit, onSelectNode, webglFailed]);

  const adjustZoom = (factor) => {
    const cam = cameraRef.current;
    const ctrl = controlsRef.current;
    if (!cam || !ctrl) return;
    cameraAnimRef.current.active = false;
    const offset = new THREE.Vector3().subVectors(cam.position, ctrl.target);
    const nextDist = Math.max(4.5, Math.min(25, offset.length() * factor));
    offset.setLength(nextDist);
    cam.position.copy(ctrl.target).add(offset);
    ctrl.update();
  };

  const resetCamera = () => {
    onSelectNode(null);
    cameraAnimRef.current = {
      active: true,
      camGoal: new THREE.Vector3(exhibit.overviewCam.x, exhibit.overviewCam.y, exhibit.overviewCam.z),
      targetGoal: new THREE.Vector3(exhibit.overviewTarget.x, exhibit.overviewTarget.y, exhibit.overviewTarget.z),
    };
  };

  const hoveredComp = hoveredNodeId
    ? exhibit.components.find((c) => c.id === hoveredNodeId)
    : null;

  if (webglFailed) {
    return (
      <StaticExhibitionFallback
        exhibit={exhibit}
        selectedNodeId={selectedNodeId}
        onSelectNode={onSelectNode}
      />
    );
  }

  return (
    <div className="relative w-full h-full bg-[#030712]">
      <div ref={containerRef} className="w-full h-full" />

      {hoveredComp && (
        <div className="pointer-events-none absolute top-4 left-4 px-3 py-1.5 rounded-full bg-zinc-950/85 backdrop-blur-xl border border-white/15 text-[11px] font-mono text-zinc-200 shadow-lg">
          <span className="text-sky-400 font-semibold">{hoveredComp.label}</span>
          <span className="text-zinc-400"> · Click to focus</span>
        </div>
      )}

      <div className="absolute bottom-4 right-4 flex items-center gap-1.5 p-1.5 rounded-full bg-zinc-950/85 backdrop-blur-xl border border-white/15 shadow-xl">
        <button
          type="button"
          onClick={() => adjustZoom(0.82)}
          aria-label="Zoom in 3D view"
          title="Zoom in"
          className="w-8 h-8 rounded-full hover:bg-white/10 text-zinc-300 hover:text-white flex items-center justify-center transition-colors"
        >
          <Plus size={14} />
        </button>
        <button
          type="button"
          onClick={() => adjustZoom(1.22)}
          aria-label="Zoom out 3D view"
          title="Zoom out"
          className="w-8 h-8 rounded-full hover:bg-white/10 text-zinc-300 hover:text-white flex items-center justify-center transition-colors"
        >
          <Minus size={14} />
        </button>
        <button
          type="button"
          onClick={resetCamera}
          aria-label="Return to full system overview"
          title="Overview & Reset Camera"
          className="flex items-center gap-1.5 px-3 h-8 rounded-full bg-white/5 hover:bg-white/15 text-xs font-mono text-zinc-200 transition-colors"
        >
          <Maximize2 size={12} className="text-sky-400" />
          <span className="hidden sm:inline">Overview</span>
        </button>
        <button
          type="button"
          onClick={resetCamera}
          aria-label="Reset camera angle"
          title="Reset camera"
          className="w-8 h-8 rounded-full hover:bg-white/10 text-zinc-300 hover:text-white flex items-center justify-center transition-colors"
        >
          <RotateCcw size={13} />
        </button>
      </div>

      <div className="pointer-events-none hidden sm:flex absolute bottom-4 left-4 px-3 py-1.5 rounded-full bg-zinc-950/75 border border-white/10 text-[10px] font-mono text-zinc-400">
        Drag to orbit · Right-drag to pan · Scroll to zoom · Click component to inspect
      </div>
    </div>
  );
}
