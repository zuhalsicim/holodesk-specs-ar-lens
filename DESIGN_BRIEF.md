# HoloDesk AR — Snap SPECS Spatial Design Brief

> **Target Challenge:** Learn AR with SPECS (Round 3 — Devpost)  
> **Repository (MIT):** https://github.com/zuhalsicim/holodesk-specs-ar-lens  
> **Live 6DoF Waveguide Simulator:** https://specs-ar-coach.sicimzuhal.workers.dev  
> **Recorded Demo (`v1.0.0`):** https://github.com/zuhalsicim/holodesk-specs-ar-lens/releases/tag/v1.0.0

---

## 1. Why Glasses — Not a Floating Laptop Screen

Good AR for Snap SPECS does three things a monitor or phone cannot do. **HoloDesk AR** is designed explicitly around all three SPECS spatial principles:

1. **It shares your view:** While you code, solder, or read physical notes at your desk, HoloDesk AR sits peripherally at **85 cm world depth** inside the **46° waveguide FOV** without competing for monitor real estate or forcing you to alt-tab.
2. **It draws in the world:** Using `World-Locked` mode (anchored to desk space in `SpatialWorkspaceController.ts`), your active focus card, 20-20-20 distant-focus horizon ring, posture alignment guide, and live GPU/NPU thermal HUD stay anchored above your physical desk — or switch with one pinch to `Lazy Head-Follow` when you walk away to stretch.
3. **It leaves your body free:** Zero keyboard shortcuts, zero phone pickups, zero controller dependencies. Your hands remain on your keyboard, soldering iron, or sketchbook; a single natural **SPECS hand-pinch gesture** cycles between spatial modes cleanly.

---

## 2. User Journey & Spatial Modes

| Mode | Depth & Ergonomics | Real-World Problem Solved |
|---|---|---|
| **1. Deep Focus Spatial Timer** | World-locked 85 cm above monitor bezel, muted dark-glass luminance | Eliminates distracting taskbar clocks and phone checks during deep engineering sprints |
| **2. 20-20-20 Eye-Strain Shield** | Automatic gentle peripheral halo every 20 minutes prompting 20-second gaze at 20 ft (6 m) | Prevents digital eye fatigue without interrupting active windows on your desktop |
| **3. Posture & Ergonomics Anchor** | Spatial horizon reference line calibrated to neutral eye level | Detects head-pitch slouching passively in your visual field so you self-correct naturally |
| **4. Spatial Thermal HUD** | Compact telemetry pill floating beside your physical PC tower/rig | Glanceable real-time CPU/GPU/NPU thermal & VRAM status while benchmarking local AI workloads |

---

## 3. Lens Studio 5.x + CLAD Implementation Architecture

- **`lens-studio-scripts/SpatialWorkspaceController.ts`**: `@component` TypeScript controller implementing Snap Lens Studio 5.x spatial anchoring (`World-Locked` vs. damped `Lazy Head-Follow` lerp), hand-pinch gesture state machine, and 20-20-20 timer progression.
- **`lens-studio-scripts/SpatialTelemetryCard.ts`**: High-contrast additive waveguide UI card component designed specifically for transparent optical see-through optics (pure black = transparent, crisp cyan/amber accents for legibility against bright rooms).
- **`web-simulator/`**: Interactive 6DoF browser waveguide simulator (React + TypeScript + Vitest) letting judges experience the exact 46° FOV optical parallax, pinch gesture mode cycling, and World-Locked vs. Head-Follow behavior directly in Chrome without owning physical SPECS hardware.

---

## 4. Optical Comfort & Safety Guardrails

- **No Center-FOV Occlusion:** Primary text and rings stay offset in the upper-peripheral comfort zone so the user's central workspace remains unobstructed.
- **Additive Waveguide Palette:** Avoids large opaque white fills that cause eye glare or waveguide bloom; relies on high-contrast hairline borders and minimal typographic hierarchy.
- **Damped Motion:** Head-follow interpolation uses critically damped exponential smoothing to eliminate vestibular discomfort.
