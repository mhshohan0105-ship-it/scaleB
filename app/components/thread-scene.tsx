"use client";

import { useEffect, useRef } from "react";

// Background colour and light colour moods, blended as the page scrolls.
const moods: [number, number][] = [[0x050302, 0xffa83a], [0x060403, 0xffb347], [0x08050a, 0xffc066], [0x05070a, 0xd8dfe8], [0x0b0603, 0xff8a1f], [0x140703, 0xff7a18]];

// The amber thread background behind every page: the camera flies along it as the page scrolls.
export default function ThreadScene() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    let disposed = false;
    let cleanup = () => {};

    (async () => {
      const THREE = await import("three");
      const { EffectComposer } = await import("three/addons/postprocessing/EffectComposer.js");
      const { RenderPass } = await import("three/addons/postprocessing/RenderPass.js");
      const { UnrealBloomPass } = await import("three/addons/postprocessing/UnrealBloomPass.js");
      const { OutputPass } = await import("three/addons/postprocessing/OutputPass.js");
      if (disposed) return;

      const small = window.innerWidth < 760;
      const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const renderer = new THREE.WebGLRenderer({ canvas, antialias: !small, powerPreference: "high-performance" });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, small ? 1 : 1.5));
      renderer.setSize(window.innerWidth, window.innerHeight);
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.1;

      const scene = new THREE.Scene();
      const bg = new THREE.Color(moods[0][0]);
      scene.background = bg;
      const fog = new THREE.FogExp2(moods[0][0], 0.045);
      scene.fog = fog;
      const camera = new THREE.PerspectiveCamera(52, window.innerWidth / window.innerHeight, 0.05, 220);

      // Seeded random so the scene looks the same on every visit.
      let seed = 7;
      const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

      const camPts: InstanceType<typeof THREE.Vector3>[] = [];
      const threadPts: InstanceType<typeof THREE.Vector3>[] = [];
      for (let i = 0; i <= 30; i++) {
        const z = -i * 7, x = Math.sin(i * 0.55) * 4.5, y = Math.cos(i * 0.42) * 2.2;
        camPts.push(new THREE.Vector3(x, y, z));
        threadPts.push(new THREE.Vector3(x + Math.sin(i * 1.3) * 0.9, y - 1.15 + Math.cos(i * 0.9) * 0.35, z - 2));
      }
      const path = new THREE.CatmullRomCurve3(camPts);
      const coreP = path.getPointAt(0.04).add(new THREE.Vector3(3.2, 0.2, 0));
      const threadCurve = new THREE.CatmullRomCurve3([coreP.clone(), ...threadPts.slice(2)]);
      scene.add(new THREE.Mesh(new THREE.TubeGeometry(threadCurve, small ? 700 : 1400, 0.028, 8), new THREE.MeshBasicMaterial({ color: new THREE.Color(2.3, 1.25, 0.32) })));
      const thread2 = new THREE.CatmullRomCurve3(threadPts.map((p, i) => p.clone().add(new THREE.Vector3(Math.cos(i) * 0.5, 0.25 + Math.sin(i * 1.7) * 0.3, 0))));
      scene.add(new THREE.Mesh(new THREE.TubeGeometry(thread2, small ? 500 : 1000, 0.01, 6), new THREE.MeshBasicMaterial({ color: new THREE.Color(1.6, 0.7, 0.15), transparent: true, opacity: 0.55 })));

      scene.add(new THREE.AmbientLight(0x4a3828, 2));
      const lights = Array.from({ length: 9 }, (_, i) => {
        const light = new THREE.PointLight(0xffa83a, 60, 26, 1.6);
        light.position.copy(threadCurve.getPointAt(i / 8)).add(new THREE.Vector3(0, 0.6, 0));
        scene.add(light);
        return light;
      });
      const camLight = new THREE.PointLight(0xfff0e0, 6, 10, 2);
      scene.add(camLight);

      const core = new THREE.Mesh(new THREE.SphereGeometry(0.55, 48, 48), new THREE.MeshBasicMaterial({ color: new THREE.Color(4, 2.4, 0.8) }));
      core.position.copy(coreP);
      const halo = new THREE.Mesh(new THREE.SphereGeometry(1.4, 32, 32), new THREE.MeshBasicMaterial({ color: 0xf2a922, transparent: true, opacity: 0.08, blending: THREE.AdditiveBlending, depthWrite: false }));
      halo.position.copy(coreP);
      const coreLight = new THREE.PointLight(0xffb040, 140, 30, 1.4);
      coreLight.position.copy(coreP);
      scene.add(core, halo, coreLight);

      // Rocks: a slow belt around the core and a field along the journey.
      const rockMat = new THREE.MeshStandardMaterial({ color: 0x3d352d, roughness: 0.9, metalness: 0.05, flatShading: true });
      const makeRock = (size: number) => {
        const geo = new THREE.IcosahedronGeometry(1, 2), pos = geo.attributes.position, v = new THREE.Vector3(), s = rnd() * 10;
        for (let i = 0; i < pos.count; i++) {
          v.fromBufferAttribute(pos, i);
          v.multiplyScalar(1 + 0.28 * Math.sin(v.x * 2.7 + s) * Math.cos(v.y * 2.3 + s) * Math.sin(v.z * 3.1 + s) + 0.1 * Math.sin(v.x * 7 + v.y * 5 + s));
          pos.setXYZ(i, v.x, v.y, v.z);
        }
        geo.computeVertexNormals();
        const mesh = new THREE.Mesh(geo, rockMat);
        mesh.scale.set(size * (0.8 + rnd() * 0.5), size * (0.6 + rnd() * 0.5), size * (0.8 + rnd() * 0.5));
        mesh.rotation.set(rnd() * 6, rnd() * 6, rnd() * 6);
        mesh.userData.spin = [(rnd() - 0.5) * 0.3, (rnd() - 0.5) * 0.3];
        scene.add(mesh);
        return mesh;
      };
      const rocks = Array.from({ length: 16 }, (_, i) => {
        const mesh = makeRock(0.35 + rnd() * 0.5);
        mesh.userData.orbit = { a: (i / 16) * Math.PI * 2, r: 3.2 + rnd() * 1.2, y: (rnd() - 0.5) * 1.6, speed: 0.05 + rnd() * 0.04 };
        return mesh;
      });
      for (let i = 0; i < (small ? 45 : 90); i++) {
        const base = path.getPointAt(0.08 + rnd() * 0.9), a = rnd() * Math.PI * 2, r = 3.2 + rnd() * 8;
        const mesh = makeRock(0.25 + rnd() * rnd() * 2.2);
        mesh.position.copy(base).add(new THREE.Vector3(Math.cos(a) * r, Math.sin(a) * r * 0.7, (rnd() - 0.5) * 4));
        rocks.push(mesh);
      }

      // Dust.
      const dotCanvas = document.createElement("canvas");
      dotCanvas.width = dotCanvas.height = 64;
      const dc = dotCanvas.getContext("2d")!, grad = dc.createRadialGradient(32, 32, 0, 32, 32, 32);
      grad.addColorStop(0, "rgba(255,255,255,1)"); grad.addColorStop(0.3, "rgba(255,220,170,.5)"); grad.addColorStop(1, "rgba(255,200,120,0)");
      dc.fillStyle = grad; dc.fillRect(0, 0, 64, 64);
      const dotTex = new THREE.CanvasTexture(dotCanvas);
      const dust = (count: number, size: number, opacity: number, color: number) => {
        const pos = new Float32Array(count * 3);
        for (let i = 0; i < count; i++) {
          const b = path.getPointAt(rnd());
          pos[i * 3] = b.x + (rnd() - 0.5) * 34; pos[i * 3 + 1] = b.y + (rnd() - 0.5) * 20; pos[i * 3 + 2] = b.z + (rnd() - 0.5) * 14;
        }
        const geo = new THREE.BufferGeometry();
        geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
        const points = new THREE.Points(geo, new THREE.PointsMaterial({ size, map: dotTex, color, transparent: true, opacity, depthWrite: false, blending: THREE.AdditiveBlending }));
        scene.add(points);
        return points;
      };
      const dustA = dust(small ? 2000 : 5000, 0.07, 0.8, 0xffe2b8);
      const dustB = dust(small ? 200 : 500, 0.32, 0.35, 0xffb347);

      // A glowing portal at the end of the journey.
      const portal = new THREE.Group();
      const metal = new THREE.MeshStandardMaterial({ color: 0x1a1512, roughness: 0.4, metalness: 0.8 });
      const W = 3.2, H = 5.6, T = 0.22;
      [[0, H / 2, W + T, T], [0, -H / 2, W + T, T], [-W / 2, 0, T, H], [W / 2, 0, T, H]].forEach(([x, y, w, h]) => {
        const bar = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.4), metal);
        bar.position.set(x, y, 0);
        portal.add(bar);
      });
      const pc = document.createElement("canvas");
      pc.width = 64; pc.height = 256;
      const px = pc.getContext("2d")!, pg = px.createLinearGradient(0, 0, 0, 256);
      pg.addColorStop(0, "#ffcf7a"); pg.addColorStop(0.5, "#ff9a1f"); pg.addColorStop(1, "#c2410c");
      px.fillStyle = pg; px.fillRect(0, 0, 64, 256);
      const glow = new THREE.Mesh(new THREE.PlaneGeometry(W, H), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(pc), color: new THREE.Color(1.1, 1.1, 1.1), transparent: true, opacity: 0.6, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, depthWrite: false }));
      portal.add(glow);
      const portalLight = new THREE.PointLight(0xff9a1f, 120, 30, 1.3);
      portalLight.position.z = 1.5;
      portal.add(portalLight);
      const endP = path.getPointAt(0.985), endT = path.getTangentAt(0.985);
      portal.position.copy(endP).addScaledVector(endT, 6).add(new THREE.Vector3(0, -0.2, 0));
      portal.lookAt(portal.position.clone().add(endT));
      scene.add(portal);

      const composer = new EffectComposer(renderer);
      composer.addPass(new RenderPass(scene, camera));
      if (!small) composer.addPass(new UnrealBloomPass(new THREE.Vector2(window.innerWidth, window.innerHeight), 0.8, 0.6, 0.45));
      composer.addPass(new OutputPass());

      let target = 0, prog = 0, mx = 0, my = 0, frame = 0, running = true;
      const maxScroll = () => Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const onScroll = () => { target = Math.min(1, window.scrollY / maxScroll()); };
      const onMove = (e: PointerEvent) => { mx = e.clientX / window.innerWidth - 0.5; my = e.clientY / window.innerHeight - 0.5; };
      const onResize = () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
        composer.setSize(window.innerWidth, window.innerHeight);
      };
      // Pause in light mode and while the tab is hidden.
      const isLight = () => document.documentElement.dataset.theme === "light";
      const sync = () => {
        const run = !isLight() && !document.hidden;
        if (run && !running) { running = true; frame = requestAnimationFrame(tick); }
        if (!run) { running = false; cancelAnimationFrame(frame); }
      };
      const themeWatch = new MutationObserver(sync);
      themeWatch.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("pointermove", onMove, { passive: true });
      window.addEventListener("resize", onResize);
      document.addEventListener("visibilitychange", sync);
      onScroll();

      const bgTarget = new THREE.Color(), lightCol = new THREE.Color(), lightTarget = new THREE.Color(), look = new THREE.Vector3(), clock = new THREE.Clock();
      function tick() {
        if (!running) return;
        const t = still ? 0 : clock.getElapsedTime();
        prog += (target - prog) * (still ? 1 : 0.05);
        const pcam = Math.min(prog * 0.96, 0.96);
        camera.position.copy(path.getPointAt(pcam));
        camera.position.x += mx * 0.7; camera.position.y -= my * 0.45;
        look.copy(path.getPointAt(Math.min(pcam + 0.02, 1)));
        look.x += mx * 0.4; look.y -= my * 0.3;
        camera.lookAt(look);
        camLight.position.copy(camera.position);

        const m = prog * (moods.length - 1), i = Math.min(Math.floor(m), moods.length - 2), k = m - i;
        bgTarget.set(moods[i][0]).lerp(new THREE.Color(moods[i + 1][0]), k);
        lightTarget.set(moods[i][1]).lerp(new THREE.Color(moods[i + 1][1]), k);
        bg.lerp(bgTarget, 0.05); fog.color.copy(bg);
        lightCol.lerp(lightTarget, 0.05);
        lights.forEach((l) => l.color.copy(lightCol));

        if (!still) {
          rocks.forEach((r) => {
            r.rotation.x += r.userData.spin[0] * 0.01;
            r.rotation.y += r.userData.spin[1] * 0.01;
            const o = r.userData.orbit;
            if (o) {
              const a = o.a + t * o.speed;
              r.position.set(coreP.x + Math.cos(a) * o.r, coreP.y + o.y + Math.sin(a * 2) * 0.2, coreP.z + Math.sin(a) * o.r);
            }
          });
          core.scale.setScalar(1 + Math.sin(t * 2.2) * 0.06);
          halo.scale.setScalar(1 + Math.sin(t * 1.4) * 0.15);
          dustA.rotation.z = Math.sin(t * 0.05) * 0.05;
          dustB.position.y = Math.sin(t * 0.3) * 0.4;
          glow.material.opacity = 0.5 + Math.sin(t * 3) * 0.08;
        }
        composer.render();
        frame = requestAnimationFrame(tick);
      }
      // Start the belt in place even before the first frame.
      rocks.forEach((r) => { const o = r.userData.orbit; if (o) r.position.set(coreP.x + Math.cos(o.a) * o.r, coreP.y + o.y, coreP.z + Math.sin(o.a) * o.r); });
      running = false;
      sync();
      canvas.classList.add("is-ready");

      cleanup = () => {
        running = false;
        cancelAnimationFrame(frame);
        themeWatch.disconnect();
        window.removeEventListener("scroll", onScroll);
        window.removeEventListener("pointermove", onMove);
        window.removeEventListener("resize", onResize);
        document.removeEventListener("visibilitychange", sync);
        scene.traverse((obj) => {
          const mesh = obj as InstanceType<typeof THREE.Mesh>;
          mesh.geometry?.dispose();
          const mat = mesh.material;
          (Array.isArray(mat) ? mat : mat ? [mat] : []).forEach((x) => x.dispose());
        });
        composer.dispose();
        renderer.dispose();
      };
    })();

    return () => { disposed = true; cleanup(); };
  }, []);

  return <canvas className="thread-canvas" ref={canvasRef} aria-hidden="true" />;
}
