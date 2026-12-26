import React, { useEffect, useState } from "react";
import { Anchor, Eye, Glasses, Hand, Pause, Play, RefreshCw } from "lucide-react";
import { formatClock, nextModeIndex, SPATIAL_MODES } from "./spatial";

export default function App() {
  const [modeIdx, setModeIdx] = useState(0);
  const [secLeft, setSecLeft] = useState(1500);
  const [paused, setPaused] = useState(false);
  const [anchored, setAnchored] = useState(true);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [pinchCount, setPinchCount] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      if (!paused) setSecLeft((s) => (s > 0 ? s - 1 : 1500));
    }, 1000);
    return () => clearInterval(id);
  }, [paused]);

  const mode = SPATIAL_MODES[modeIdx];

  const handlePinchCycle = () => {
    setPinchCount((c) => c + 1);
    setModeIdx((i) => nextModeIndex(i));
  };

  return (
    <div className="wrap">
      <header className="hdr">
        <div style={{ display: "flex", alignItems: "center", gap: 11 }}>
          <div style={{ width: 40, height: 40, borderRadius: 10, background: "#fffc00", display: "grid", placeItems: "center", color: "#08090c" }}>
            <Glasses size={22} />
          </div>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 9, flexWrap: "wrap" }}>
              <h1 style={{ margin: 0, fontSize: 19 }}>HoloDesk AR — Spatial Workspace Lens for Snap SPECS</h1>
              <span className="pill">Learn AR with SPECS · Devpost ($2,500 Cash)</span>
            </div>
            <div style={{ fontSize: 12, color: "var(--muted)" }}>
              Move mouse inside visor to simulate 6DoF SPECS head-tracking parallax · Pinch to cycle spatial cards · Full Lens Studio 5.x TypeScript scripts included in repo
            </div>
          </div>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <button className="btn btn-snap" onClick={handlePinchCycle}><Hand size={14} /> Pinch Gesture (Cycle Mode)</button>
          <button className="btn" onClick={() => setAnchored((a) => !a)}><Anchor size={14} /> {anchored ? "World-Locked" : "Lazy-Follow"}</button>
          <button className="btn" onClick={() => setPaused((p) => !p)}>{paused ? <Play size={14} /> : <Pause size={14} />} {paused ? "Resume" : "Pause"}</button>
        </div>
      </header>

      <div
        className="visor"
        onMouseMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          const nx = (e.clientX - r.left) / r.width - 0.5;
          const ny = (e.clientY - r.top) / r.height - 0.5;
          setTilt({ rx: -ny * (anchored ? 18 : 7), ry: nx * (anchored ? 22 : 9) });
        }}
        onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
      >
        {/* Waveguide optical corner reticles */}
        <div className="mono" style={{ position: "absolute", top: 16, left: 22, fontSize: 11, color: "rgba(255,252,0,0.75)" }}>
          SNAP SPECS WAVEGUIDE SIM · 46° FOV · 85cm DEPTH
        </div>
        <div className="mono" style={{ position: "absolute", top: 16, right: 22, fontSize: 11, color: "rgba(56,189,248,0.85)" }}>
          HAND TRACKING: {pinchCount} PINCHES · {anchored ? "ANCHORED" : "LAZY-FOLLOW"}
        </div>

        <div className="holo-deck" style={{ transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)` }}>
          <div className="holo-card" style={{ borderColor: mode.accent }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
              <span className="pill" style={{ color: mode.accent, borderColor: mode.accent }}>{mode.name}</span>
              <span className="mono" style={{ fontSize: 12, color: "var(--muted)" }}><Eye size={13} /> Spatial Lens v1.0</span>
            </div>
            <div className="mono" style={{ fontSize: 56, fontWeight: 900, letterSpacing: "-0.03em", color: "#fff", lineHeight: 1.05 }}>
              {mode.id === "focus" ? formatClock(secLeft) : mode.metricValue}
            </div>
            <div style={{ fontSize: 13, color: mode.accent, marginTop: 4, fontWeight: 700 }}>{mode.metricLabel}</div>
            <p style={{ fontSize: 14, color: "#cbd5e1", margin: "14px 0 18px", lineHeight: 1.55 }}>{mode.tip}</p>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              {SPATIAL_MODES.map((m, i) => (
                <button
                  key={m.id}
                  className="btn"
                  style={{ padding: "6px 10px", fontSize: 11.5, borderColor: i === modeIdx ? m.accent : undefined }}
                  onClick={() => setModeIdx(i)}
                >
                  {m.name}
                </button>
              ))}
              <button className="btn" style={{ padding: "6px 10px", fontSize: 11.5 }} onClick={() => setSecLeft(1500)}>
                <RefreshCw size={12} /> Reset
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
