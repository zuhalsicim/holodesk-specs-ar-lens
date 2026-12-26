export interface SpatialMode {
  id: string;
  name: string;
  accent: string;
  tip: string;
  metricLabel: string;
  metricValue: string;
}

export const SPATIAL_MODES: SpatialMode[] = [
  { id: "focus", name: "DEEP FOCUS", accent: "#fffc00", tip: "Notifications silenced · Floating timer anchored 85cm above desk", metricLabel: "Focus Streak", metricValue: "25:00" },
  { id: "eye", name: "20-20-20 EYE SHIELD", accent: "#38bdf8", tip: "Look 20 ft away for 20s to relax ciliary eye muscles", metricLabel: "Eye Rest Countdown", metricValue: "00:20" },
  { id: "posture", name: "POSTURE & ERGONOMICS", accent: "#34d399", tip: "Head pitch -4° optimal · Shoulders level with horizon bar", metricLabel: "Neck Alignment", metricValue: "96% Optimal" },
  { id: "hw", name: "SPATIAL THERMAL HUD", accent: "#fb7185", tip: "Pinned holographic GPU/CPU monitor floating above physical screen", metricLabel: "RX 6950 XT", metricValue: "61°C · 428 t/s" },
];

export function formatClock(sec: number): string {
  const s = Math.max(0, Math.floor(sec));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${m < 10 ? "0" : ""}${m}:${r < 10 ? "0" : ""}${r}`;
}

export function nextModeIndex(current: number): number {
  return (current + 1) % SPATIAL_MODES.length;
}
