"use client";

import { useEffect, useRef } from "react";

const COUNT = 16;
const PUSH_RADIUS = 150;

export function PortfolioShapes() {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    const ok = window.matchMedia("(min-width: 1024px) and (hover: hover) and (prefers-reduced-motion: no-preference)").matches;
    if (!ok) return;

    let stop = () => {};
    let cancelled = false;

    (async () => {
      const THREE = await import("three");
      if (cancelled) return;

      const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "low-power" });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      el.appendChild(renderer.domElement);
      renderer.domElement.style.cssText = "display:block;width:100%;height:100%";

      const scene = new THREE.Scene();
      const camera = new THREE.OrthographicCamera(0, 1, 1, 0, -500, 500);
      camera.position.z = 100;
      scene.add(new THREE.AmbientLight(0xffffff, 0.9));
      const sun = new THREE.DirectionalLight(0xffffff, 2.4);
      sun.position.set(-1, 1.4, 2);
      scene.add(sun);

      const geos = [
        new THREE.BoxGeometry(1, 1, 1),
        new THREE.SphereGeometry(0.55, 32, 24),
        new THREE.TorusGeometry(0.45, 0.17, 20, 48),
        new THREE.IcosahedronGeometry(0.6, 0),
      ];
      const colors = [0x0b0b0c, 0x2b2b2e, 0x6a6a6e, 0xf4f4f0, 0x0b0b0c, 0xbdbdb8];
      const mats = colors.map((c) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.38, metalness: 0.12 }));

      type Item = { mesh: InstanceType<typeof THREE.Mesh>; nx: number; ny: number; r: number; x: number; y: number; vx: number; vy: number; spin: number };
      const items: Item[] = [];
      for (let i = 0; i < COUNT; i++) {
        const r = 14 + Math.random() * 20;
        const mesh = new THREE.Mesh(geos[i % geos.length], mats[Math.floor(Math.random() * mats.length)]);
        mesh.scale.setScalar(r * 2);
        mesh.rotation.set(Math.random() * 3, Math.random() * 3, Math.random() * 3);
        scene.add(mesh);
        items.push({ mesh, nx: 0.04 + (i / (COUNT - 1)) * 0.92 + (Math.random() - 0.5) * 0.04, ny: Math.random() ** 2, r, x: 0, y: 0, vx: 0, vy: 0, spin: 0.002 + Math.random() * 0.004 });
      }

      let w = 1, h = 1, ready = false;
      const resize = () => {
        w = el.clientWidth; h = el.clientHeight;
        renderer.setSize(w, h, false);
        camera.right = w; camera.top = h; camera.updateProjectionMatrix();
        for (const it of items) {
          const rx = it.nx * w, ry = it.r + it.ny * Math.max(0, h * 0.55 - it.r);
          if (!ready) { it.x = rx; it.y = ry; }
        }
        ready = true;
      };
      resize();
      const ro = new ResizeObserver(resize);
      ro.observe(el);

      let mx = -9999, my = -9999;
      const onMove = (e: PointerEvent) => {
        const b = el.getBoundingClientRect();
        const inside = e.clientY > b.top - 60 && e.clientY < b.bottom + 60;
        mx = inside ? e.clientX - b.left : -9999;
        my = inside ? b.height - (e.clientY - b.top) : -9999;
      };
      window.addEventListener("pointermove", onMove, { passive: true });

      let frame = 0, visible = true;
      const loop = () => {
        for (const a of items) {
          const rx = a.nx * w, ry = a.r + a.ny * Math.max(0, h * 0.55 - a.r);
          a.vx += (rx - a.x) * 0.012;
          a.vy += (ry - a.y) * 0.012;

          const dx = a.x - mx, dy = a.y - my, d = Math.hypot(dx, dy);
          if (d < PUSH_RADIUS + a.r && d > 0.01) {
            const f = (1 - d / (PUSH_RADIUS + a.r)) * 2.2;
            a.vx += (dx / d) * f;
            a.vy += (dy / d) * f;
          }
          for (const b of items) {
            if (a === b) continue;
            const ex = a.x - b.x, ey = a.y - b.y, ed = Math.hypot(ex, ey), min = a.r + b.r;
            if (ed < min && ed > 0.01) {
              const p = (min - ed) * 0.06;
              a.vx += (ex / ed) * p; a.vy += (ey / ed) * p;
            }
          }
          a.vx *= 0.9; a.vy *= 0.9;
          a.x += a.vx; a.y += a.vy;
          a.y = Math.max(a.r, Math.min(h - a.r, a.y));
          a.mesh.position.set(a.x, a.y, 0);
          a.mesh.rotation.x += a.spin + a.vy * 0.012;
          a.mesh.rotation.y += a.spin + a.vx * 0.012;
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
        window.removeEventListener("pointermove", onMove);
        geos.forEach((g) => g.dispose());
        mats.forEach((m) => m.dispose());
        renderer.dispose();
        renderer.domElement.remove();
      };
    })();

    return () => { cancelled = true; stop(); };
  }, []);

  return <div ref={host} aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 z-0 hidden h-44 lg:block" />;
}