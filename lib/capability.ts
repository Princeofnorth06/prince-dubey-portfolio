/**
 * Capability gate for BenchCanvas (WebGL / R3F).
 *
 * Mount the workstation only when shouldMountBench() is true.
 * CSS fallback covers mobile, reduced motion, Save-Data, and missing WebGL.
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
    navigator.hardwareConcurrency <= 2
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
