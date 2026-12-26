# 🕶️ HoloDesk AR — Spatial Workspace & Ergonomics Lens for Snap SPECS

> **Learn AR with SPECS Hackathon (Snap Inc. / Devpost — $2,500 Real Cash, Deadline Jan 25, 2027)**  
> **Live Browser SPECS Waveguide Simulator**: https://specs-ar-coach.sicimzuhal.workers.dev  
> **Spatial AR Design Brief (SPECS `plan-lens` template)**: [devpost/design-brief.md](https://github.com/zuhalsicim/holodesk-specs-ar-lens/blob/main/devpost/design-brief.md)  
> **Recorded Demo Video (`v1.0.0`)**: https://github.com/zuhalsicim/holodesk-specs-ar-lens/releases/tag/v1.0.0  
> Built for Snap SPECS smart glasses using **Lens Studio 5.x TypeScript (`@component` / `BaseScriptComponent`)** — floating world-locked or lazy-follow holographic productivity cards featuring Deep Focus timing, automatic 20-20-20 Eye-Strain Shields, Posture Ergonomics, and a Spatial Hardware Thermal HUD.

![HoloDesk AR SPECS Simulator](docs/screenshot.png)

## Repository Layout
- `lens-studio-scripts/SpatialWorkspaceController.ts` — Drop-in Snap Lens Studio TypeScript component (World-Lock vs Lazy-Follow `vec3.lerp`/`quat.slerp`, Tap/Pinch cycling, auto 20-20-20 eye-break trigger).
- `lens-studio-scripts/SpatialTelemetryCard.ts` — Spring-damped gaze-focus holographic card component.
- `web-simulator/` — Interactive 6DoF browser SPECS waveguide simulator with automated Vitest tests.

## 5-Minute Lens Studio Preview (For Devpost Video!)
1. Download free **Snap Lens Studio** (https://ar.snap.com/lens-studio) and select the **Spectacles / SPECS** template.
2. Drag `lens-studio-scripts/SpatialWorkspaceController.ts` and `SpatialTelemetryCard.ts` into the **Asset Browser**.
3. Attach `SpatialWorkspaceController` to an empty SceneObject, bind `hudRoot`, `timerText`, `statusText`, and `headCamera` in the Inspector, and record a 2-minute clip inside the **Lens Studio Preview Simulator** (no physical glasses required!).
