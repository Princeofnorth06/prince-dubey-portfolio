/**
 * Capability gate for a future BenchCanvas (WebGL).
 *
 * This HTML-first pass does not implement BenchCanvas, React Three Fiber,
 * three.js, or any 3D canvas. Do not import a canvas scene on the homepage.
 *
 * If a later phase adds BenchCanvas, mount it only when shouldMountBench()
 * returns true. HTML artifact cards remain the controls either way.
 */
export function shouldMountBench(): boolean {
  if (typeof window === "undefined" || typeof navigator === "undefined") {
    return false;
  }

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return false;
  }

  const coarsePointer = window.matchMedia("(pointer: coarse)").matches;
  const smallViewport = window.matchMedia("(max-width: 768px)").matches;
  if (coarsePointer || smallViewport) {
    return false;
  }

  const connection = (
    navigator as Navigator & {
      connection?: { saveData?: boolean };
    }
  ).connection;
  if (connection?.saveData) {
    return false;
  }

  if (
    typeof navigator.hardwareConcurrency === "number" &&
    navigator.hardwareConcurrency <= 4
  ) {
    return false;
  }

  if (!hasWebGL()) {
    return false;
  }

  return true;
}

function hasWebGL(): boolean {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      canvas.getContext("webgl") || canvas.getContext("experimental-webgl"),
    );
  } catch {
    return false;
  }
}
