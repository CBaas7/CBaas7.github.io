export const ASSEMBLY = {
  introHeightVh: 430,
  board: [0.02, 0.29] as const,
  battery: [0.07, 0.34] as const,
  cooling: [0.14, 0.39] as const,
  keyboard: [0.22, 0.48] as const,
  display: [0.31, 0.55] as const,
  opening: [0.55, 0.74] as const,
  power: [0.74, 0.86] as const,
  camera: [0.85, 1] as const,
} as const;

export function clamp01(value: number) {
  return Math.min(1, Math.max(0, value));
}

export function smoothstep(value: number) {
  const t = clamp01(value);
  return t * t * (3 - 2 * t);
}

export function segment(progress: number, start: number, end: number) {
  return smoothstep((progress - start) / (end - start));
}

export function lerp(start: number, end: number, amount: number) {
  return start + (end - start) * amount;
}
