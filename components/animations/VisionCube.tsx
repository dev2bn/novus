"use client";

import { useEffect, useRef } from "react";

const LABELS: Record<string, string> = { "1,0,0": "Base", "-1,0,0": "Suivi", "0,0,1": "Rapports", "0,0,-1": "Automatisation" };
const SHADES = [0xf2f2ee, 0xcfcfca, 0x9a9a9e, 0x5a5a5f];
type Axis = "x" | "y" | "z";
type Move = { axis: Axis; index: number; dir: 1 | -1 };

function labelTexture(THREE: typeof import("three"), text: string) {
  const c = document.createElement("canvas");
  c.width = c.height = 256;
  const g = c.getContext("2d")!;
  g.fillStyle = "#f2f2ee";
  g.fillRect(0, 0, 256, 256);
  g.fillStyle = "#171a20";
  g.font = "600 34px ui-monospace, monospace";
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.fillText(text.toUpperCase(), 128, 128);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

export function VisionCube() {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    if (!window.matchMedia("(min-width: 1024px) and (hover: hover) and (prefers-reduced-motion: no-preference)").matches) return;

    let cancelled = false;
    let stop = () => {};

    (async () => {
      const THREE = await import("three");
      const { RoundedBoxGeometry } = await import("three/examples/jsm/geometries/RoundedBoxGeometry.js");
      if (cancelled) return;

      const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "low-power" });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.domElement.style.cssText = "display:block;width:100%;height:100%;touch-action:none";
      el.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
      camera.position.set(0, 0, 11);
      scene.add(new THREE.AmbientLight(0xffffff, 1.1));
      const sun = new THREE.DirectionalLight(0xffffff, 2.2);
      sun.position.set(-3, 5, 6);
      scene.add(sun);

      const group = new THREE.Group();
      group.rotation.set(0.55, -0.7, 0);
      scene.add(group);
      const pivot = new THREE.Group();
      group.add(pivot);

      const bodyGeo = new RoundedBoxGeometry(0.96, 0.96, 0.96, 3, 0.09);
      const stickerGeo = new THREE.PlaneGeometry(0.8, 0.8);
      const bodyMat = new THREE.MeshStandardMaterial({ color: 0x14161a, roughness: 0.5, metalness: 0.2 });
      const mats = SHADES.map((c) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.45, metalness: 0.05 }));
      const textures: { dispose: () => void }[] = [];
      const extraMats: { dispose: () => void }[] = [];

      const cubies: InstanceType<typeof THREE.Mesh>[] = [];
      const forward = new THREE.Vector3(0, 0, 1);
      for (let x = -1; x <= 1; x++)
        for (let y = -1; y <= 1; y++)
          for (let z = -1; z <= 1; z++) {
            const cubie = new THREE.Mesh(bodyGeo, bodyMat);
            cubie.position.set(x, y, z);
            const dirs: [number, number, number][] = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]];
            dirs.forEach((d, fi) => {
              if (d[0] !== x && d[1] !== y && d[2] !== z) return;
              if (d[0] && d[0] !== x) return;
              if (d[1] && d[1] !== y) return;
              if (d[2] && d[2] !== z) return;
              const dir = new THREE.Vector3(...d);
              const label = LABELS[d.join(",")];
              const isCenter = Math.abs(x) + Math.abs(y) + Math.abs(z) === 1;
              let mat = mats[Math.abs(x * 7 + y * 3 + z * 5 + fi) % 4];
              if (label && isCenter) {
                const tex = labelTexture(THREE, label);
                textures.push(tex);
                mat = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.45 });
                extraMats.push(mat);
              }
              const s = new THREE.Mesh(stickerGeo, mat);
              s.position.copy(dir).multiplyScalar(0.483);
              s.quaternion.setFromUnitVectors(forward, dir);
              cubie.add(s);
            });
            group.add(cubie);
            cubies.push(cubie);
          }

      const resize = () => {
        const w = el.clientWidth, h = el.clientHeight;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
      };
      resize();
      const ro = new ResizeObserver(resize);
      ro.observe(el);

      // Quarts de tour
      let anim: { axis: Axis; angle: number; sel: typeof cubies; start: number } | null = null;
      let nextMove = performance.now() + 1500;
      const history: Move[] = [];

      const startMove = (m: Move, record: boolean) => {
        if (anim) return;
        const sel = cubies.filter((c) => Math.round(c.position[m.axis]) === m.index);
        sel.forEach((c) => pivot.attach(c));
        anim = { axis: m.axis, angle: (Math.PI / 2) * m.dir, sel, start: performance.now() };
        if (record) history.push(m);
      };
      const finish = () => {
        if (!anim) return;
        pivot.updateMatrixWorld(true);
        anim.sel.forEach((c) => {
          group.attach(c);
          c.position.set(Math.round(c.position.x), Math.round(c.position.y), Math.round(c.position.z));
        });
        pivot.rotation.set(0, 0, 0);
        anim = null;
        nextMove = performance.now() + 1400;
      };
      const autoMove = () => {
        if (history.length >= 3) {
          const last = history.pop()!;
          startMove({ ...last, dir: (-last.dir) as 1 | -1 }, false);
        } else {
          const axis = (["x", "y", "z"] as const)[Math.floor(Math.random() * 3)];
          startMove({ axis, index: Math.floor(Math.random() * 3) - 1, dir: Math.random() < 0.5 ? 1 : -1 }, true);
        }
      };

      // Interaction
      let dragging = false, moved = 0, lastX = 0, lastY = 0, velY = 0;
      const raycaster = new THREE.Raycaster();
      const onDown = (e: PointerEvent) => {
        dragging = true; moved = 0; lastX = e.clientX; lastY = e.clientY;
        renderer.domElement.setPointerCapture(e.pointerId);
      };
      const onMove = (e: PointerEvent) => {
        if (!dragging) return;
        const dx = e.clientX - lastX, dy = e.clientY - lastY;
        moved += Math.abs(dx) + Math.abs(dy);
        lastX = e.clientX; lastY = e.clientY;
        group.rotation.y += dx * 0.01;
        group.rotation.x = Math.max(-1.2, Math.min(1.2, group.rotation.x + dy * 0.01));
        velY = dx * 0.01;
      };
      const onUp = (e: PointerEvent) => {
        if (!dragging) return;
        dragging = false;
        if (moved > 5 || anim) return;
        const r = renderer.domElement.getBoundingClientRect();
        raycaster.setFromCamera(new THREE.Vector2(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1), camera);
        const hit = raycaster.intersectObjects(cubies, true)[0];
        if (!hit || !hit.face) return;
        let cubie: any = hit.object;
        while (cubie && !cubies.includes(cubie)) cubie = cubie.parent;
        if (!cubie) return;
        const n = hit.face.normal.clone().transformDirection(hit.object.matrixWorld).applyQuaternion(group.quaternion.clone().invert());
        const ax: Axis = Math.abs(n.x) > Math.abs(n.y) && Math.abs(n.x) > Math.abs(n.z) ? "x" : Math.abs(n.y) > Math.abs(n.z) ? "y" : "z";
        startMove({ axis: ax, index: Math.round(cubie.position[ax]), dir: n[ax] > 0 ? -1 : 1 }, true);
      };
      const dom = renderer.domElement;
      dom.addEventListener("pointerdown", onDown);
      dom.addEventListener("pointermove", onMove);
      dom.addEventListener("pointerup", onUp);

      let frame = 0, visible = true;
      const loop = (t: number) => {
        if (!dragging) {
          velY *= 0.94;
          group.rotation.y += 0.003 + velY;
        }
        if (anim) {
          const k = Math.min(1, (t - anim.start) / 520);
          const e = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
          pivot.rotation[anim.axis] = anim.angle * e;
          if (k >= 1) finish();
        } else if (!dragging && t > nextMove) {
          autoMove();
        }
        renderer.render(scene, camera);
        frame = visible ? requestAnimationFrame(loop) : 0;
      };
      const io = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        if (visible && !frame) frame = requestAnimationFrame(loop);
      });
      io.observe(el);
      frame = requestAnimationFrame(loop);

      stop = () => {
        cancelAnimationFrame(frame);
        io.disconnect(); ro.disconnect();
        dom.removeEventListener("pointerdown", onDown);
        dom.removeEventListener("pointermove", onMove);
        dom.removeEventListener("pointerup", onUp);
        bodyGeo.dispose(); stickerGeo.dispose(); bodyMat.dispose();
        mats.forEach((m) => m.dispose());
        extraMats.forEach((m) => m.dispose());
        textures.forEach((t) => t.dispose());
        renderer.dispose();
        dom.remove();
      };
    })();

    return () => { cancelled = true; stop(); };
  }, []);

  return <div ref={host} className="mx-auto mt-4 hidden h-64 w-full lg:block" />;
}