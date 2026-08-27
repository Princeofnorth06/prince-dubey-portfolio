"use client";

import { useEffect, useRef } from "react";
import { shouldMountBench } from "@/lib/capability";

/**
 * Page-wide WebGL artifact: floating nodes.
 * Pointer-events none. Hidden on mobile / reduced motion via shouldMountBench.
 */
export function SpatialField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !shouldMountBench()) return;

    let disposed = false;
    let renderer: any;
    let frame = 0;
    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
    const scroll = { t: 0, v: 0 };

    const onPointer = (event: PointerEvent) => {
      mouse.tx = (event.clientX / window.innerWidth) * 2 - 1;
      mouse.ty = (event.clientY / window.innerHeight) * 2 - 1;
    };
    const onScroll = () => {
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      scroll.t = window.scrollY / max;
    };

    window.addEventListener("pointermove", onPointer, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    const boot = async () => {
      const THREE = await import("three");
      if (disposed || !canvas) return;

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 40);
      camera.position.set(0, 0, 8);

      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
      });
      renderer.setClearColor(0x000000, 0);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.6));
      renderer.outputColorSpace = THREE.SRGBColorSpace;

      const artifact = new THREE.Group();
      scene.add(artifact);

      const warm = new THREE.MeshPhysicalMaterial({
        color: 0xe8a54b,
        metalness: 0.15,
        roughness: 0.35,
        emissive: 0x4a3010,
        emissiveIntensity: 0.2,
      });

      const nodeGeo = new THREE.SphereGeometry(0.07, 16, 16);
      const nodes = [
        [0.9, 0.7, 0.2],
        [-0.9, 0.55, -0.15],
        [0.15, -1.15, 0.35],
        [0.7, -0.85, -0.55],
      ] as const;
      for (const [x, y, z] of nodes) {
        const node = new THREE.Mesh(nodeGeo, warm);
        node.position.set(x, y, z);
        artifact.add(node);
      }

      const hemi = new THREE.HemisphereLight(0x9ad7ff, 0x0b1220, 1.1);
      scene.add(hemi);
      const key = new THREE.DirectionalLight(0xe8fbff, 1.35);
      key.position.set(3, 4, 6);
      scene.add(key);
      const rim = new THREE.DirectionalLight(0x8b6cff, 0.55);
      rim.position.set(-4, 1, -2);
      scene.add(rim);

      const resize = () => {
        const w = canvas.clientWidth || window.innerWidth;
        const h = canvas.clientHeight || window.innerHeight;
        renderer?.setSize(w, h, false);
        camera.aspect = w / Math.max(1, h);
        camera.updateProjectionMatrix();
      };
      resize();
      window.addEventListener("resize", resize);

      const clock = new THREE.Clock();
      const loop = () => {
        if (disposed) return;
        const t = clock.getElapsedTime();
        mouse.x += (mouse.tx - mouse.x) * 0.05;
        mouse.y += (mouse.ty - mouse.y) * 0.05;
        scroll.v += (scroll.t - scroll.v) * 0.06;

        artifact.rotation.y = t * 0.18 + mouse.x * 0.35;
        artifact.rotation.x = 0.22 + mouse.y * 0.22;
        artifact.rotation.z = Math.sin(t * 0.35) * 0.06;

        artifact.position.x = 2.35 - scroll.v * 4.6 + mouse.x * 0.15;
        artifact.position.y = 0.55 - scroll.v * 1.7 - mouse.y * 0.12;
        artifact.position.z = -0.4 - scroll.v * 0.8;
        artifact.scale.setScalar(1.05 - scroll.v * 0.28);

        renderer?.render(scene, camera);
        frame = requestAnimationFrame(loop);
      };
      frame = requestAnimationFrame(loop);

      cleanupExtras = () => {
        window.removeEventListener("resize", resize);
        cancelAnimationFrame(frame);
        warm.dispose();
        nodeGeo.dispose();
        renderer?.dispose();
      };
    };

    let cleanupExtras = () => {};
    void boot();

    return () => {
      disposed = true;
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("scroll", onScroll);
      cleanupExtras();
    };
  }, []);

  return <canvas ref={canvasRef} className="spatial-field" aria-hidden="true" />;
}
