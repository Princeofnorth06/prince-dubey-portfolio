"use client";

import { useEffect, useRef } from "react";

const SRC = "/mascot/portfolio-mascot.mp4";
const ASPECT = 1280 / 720;

type Pose = {
  x: number;
  y: number;
  rx: number;
  ry: number;
  rz: number;
  z: number;
  s: number;
};

function rand(min: number, max: number) {
  return min + Math.random() * (max - min);
}

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

function easeInOut(t: number) {
  return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
}

function mix(a: Pose, b: Pose, t: number): Pose {
  return {
    x: lerp(a.x, b.x, t),
    y: lerp(a.y, b.y, t),
    rx: lerp(a.rx, b.rx, t),
    ry: lerp(a.ry, b.ry, t),
    rz: lerp(a.rz, b.rz, t),
    z: lerp(a.z, b.z, t),
    s: lerp(a.s, b.s, t),
  };
}

export function FloatingMascot() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const video = videoRef.current;
    if (!wrap || !video) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const coarse = window.matchMedia("(pointer: coarse)");
    const narrow = window.matchMedia("(max-width: 767px)");

    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
    let width = 168;
    let height = width * ASPECT;
    let raf = 0;
    let hidden = document.hidden;

    const measure = () => {
      const mobile = coarse.matches || narrow.matches;
      width = mobile ? 108 : 168;
      height = width * ASPECT;
      wrap.style.width = `${width}px`;
    };

    const safeBox = () => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const mobile = coarse.matches || narrow.matches;
      const pad = 18;
      const nav = 72;
      if (mobile) {
        return {
          left: vw - width - pad,
          right: vw - width - pad,
          top: Math.max(nav + 8, vh * 0.62),
          bottom: Math.max(nav + 8, vh * 0.62),
        };
      }
      return {
        left: Math.min(vw * 0.54, vw - width - pad),
        right: vw - width - pad,
        top: nav,
        bottom: vh - height - pad,
      };
    };

    const randomPose = (): Pose => {
      const box = safeBox();
      const left = Math.min(box.left, box.right);
      const right = Math.max(box.left, box.right);
      const top = Math.min(box.top, box.bottom);
      const bottom = Math.max(box.top, box.bottom);
      return {
        x: rand(left, right),
        y: rand(top, bottom),
        rx: rand(-7, 7),
        ry: rand(-8, 8),
        rz: rand(-6, 6),
        z: rand(-28, 36),
        s: rand(0.94, 1.06),
      };
    };

    const parked = (): Pose => {
      const box = safeBox();
      return {
        x: box.right,
        y: box.top,
        rx: 0,
        ry: 0,
        rz: 0,
        z: 0,
        s: 1,
      };
    };

    let from = parked();
    let to = parked();
    let pose = parked();
    let start = performance.now();
    let duration = 8000;
    let pausing = false;
    let pauseUntil = 0;

    const apply = (p: Pose) => {
      const mx = mouse.x * 6;
      const my = mouse.y * 5;
      wrap.style.transform = `translate3d(${p.x}px, ${p.y}px, ${p.z}px) rotateX(${p.rx - my}deg) rotateY(${p.ry + mx}deg) rotateZ(${p.rz}deg) scale(${p.s})`;
    };

    const onPointer = (event: PointerEvent) => {
      if (reduce.matches || coarse.matches || narrow.matches) return;
      mouse.tx = (event.clientX / window.innerWidth) * 2 - 1;
      mouse.ty = (event.clientY / window.innerHeight) * 2 - 1;
    };

    const onVis = () => {
      hidden = document.hidden;
      if (hidden) {
        video.pause();
      } else {
        void video.play().catch(() => {});
      }
    };

    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      if (hidden) return;

      mouse.x += (mouse.tx - mouse.x) * 0.06;
      mouse.y += (mouse.ty - mouse.y) * 0.06;

      if (reduce.matches) {
        pose = parked();
        apply(pose);
        return;
      }

      if (coarse.matches || narrow.matches) {
        const rest = parked();
        const bob = Math.sin(now / 1400) * 8;
        pose = { ...rest, y: rest.y + bob, rz: Math.sin(now / 1800) * 2 };
        apply(pose);
        return;
      }

      if (pausing) {
        if (now >= pauseUntil) {
          pausing = false;
          from = pose;
          to = randomPose();
          start = now;
          duration = rand(5000, 12000);
        }
        apply(pose);
        return;
      }

      const t = Math.min(1, (now - start) / duration);
      pose = mix(from, to, easeInOut(t));
      apply(pose);
      if (t >= 1) {
        pausing = true;
        pauseUntil = now + rand(1000, 3000);
      }
    };

    measure();
    from = parked();
    to = randomPose();
    pose = from;
    apply(pose);
    raf = requestAnimationFrame(tick);

    window.addEventListener("pointermove", onPointer, { passive: true });
    window.addEventListener("resize", measure);
    document.addEventListener("visibilitychange", onVis);
    void video.play().catch(() => {});

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("resize", measure);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  return (
    <div ref={wrapRef} className="floating-mascot" aria-hidden="true">
      <span className="floating-mascot-glow" />
      <video
        ref={videoRef}
        className="floating-mascot-video"
        src={SRC}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
      />
    </div>
  );
}
