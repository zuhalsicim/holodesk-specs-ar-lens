---
status: ready-for-submission
---

# Design brief: HoloDesk AR — Spatial Workspace, Eye-Strain Shield & Thermal HUD

## The one spatial moment
While coding, soldering, or benchmarking local AI models at a physical desk, you glance slightly above your monitor bezel and see a translucent, additive-light focus ring and live GPU/NPU thermal pill anchored calmly in physical space 85 cm away — then pinch once in mid-air to trigger a 20-20-20 distant-focus halo without lifting your hands off your work or alt-tabbing.

## Why it belongs on glasses
- Uses: **shares your view**, **draws in the world**, and **leaves your body free**
- Why it's better than the phone or laptop version: On a laptop or phone, timers, posture reminders, and hardware monitors compete for window space, break flow via pop-up notifications, or vanish when you stand up from your desk. On Snap SPECS, HoloDesk AR sits peripherally in real physical space above your desk at 85 cm depth, stays visible hands-free, and uses additive waveguide optics so only crisp typography and thin status rings float over your real workspace.

## Product or overlay
- Type: **overlay** (responds to your desk workspace, gaze/head pitch ergonomics, and session elapsed time)
- What the real version would sense: Physical desk/monitor plane anchor (6DoF world tracking), head-pitch posture angle, hand-pinch gesture, and optional LAN/WebSocket telemetry from a local workstation GPU/NPU.
- Stand-in for the preview: Inside Lens Studio Interactive Preview (and our companion 6DoF Web Waveguide Simulator at https://specs-ar-coach.sicimzuhal.workers.dev), clicking acts as a SPECS pinch gesture, mouse/WASD simulates 6DoF head movement and posture tilt, and deterministic telemetry pulses simulate live GPU/NPU sensor readings.

## Where things live
- Where the user is looking during the main task: Straight ahead at a desk monitor or physical workbench (approx. 60–90 cm distance, neutral horizontal eye level).
- **Primary Spatial Status Card (`SpatialTelemetryCard.ts`)**: Anchored 85 cm forward and +18 cm above center desk sightline (upper-peripheral comfort zone, zero center-FOV occlusion), real-world size ~26 cm × 13 cm.
- **20-20-20 Eye-Strain Horizon Halo**: Soft cyan perimeter ring at 120 cm perceived depth around the upper 46° waveguide boundary, prompting a 20-second gaze past the monitor every 20 minutes.
- **Posture Alignment Horizon Bar**: Thin horizontal hairline indicator at neutral eye pitch (0° ± 6°); subtly shifts amber only when sustained downward neck pitch is detected.
- **Mode / Anchor Controls (`SpatialWorkspaceController.ts`)**: Compact pinch-friendly floating pill directly below the status card (75 cm reach depth, large hit target highlighting on gaze/cursor hover).

## Hands and input
- **Cycle Spatial Mode**: Single hand **pinch** (or click in Lens Studio Interactive Preview) cycles cleanly through `DEEP FOCUS` → `20-20-20 EYE SHIELD` → `POSTURE & ERGONOMICS` → `SPATIAL THERMAL HUD`.
- **Toggle Spatial Anchor**: Pinch on the `World-Locked / Lazy Head-Follow` toggle switches between desk-anchored world coordinates and critically damped exponential lazy-follow (`vec3.lerp` / `quat.slerp`) when walking around the room.
- Targets are oversized (~6 cm × 3 cm in world space) and highlight clearly when aimed at via Spectacles Interaction Kit (SIK) / pointer hover.
- Voice (optional future): `"Next mode"` / `"Lock to desk"` — exact parity with the single-pinch button.

## When things show
- **Deep Focus Card**: Shows quietly in the upper-peripheral zone during active sprint; dims non-essential labels after 10 seconds to stay unobtrusive.
- **20-20-20 Eye-Strain Shield**: Auto-activates at the 20-minute boundary (or immediately via pinch preview) with a gentle 20-second countdown, then hides automatically when complete.
- **Posture Bar**: Remains hidden while posture is neutral; gently fades in only after sustained slouching pitch.
- **Out-of-view attention cue**: Subtle directional chevron + soft chime if the user walks > 45° away from a World-Locked card.

## Done criteria
Each one can be checked in Lens Studio's Interactive Preview and verified in the automated Vitest spatial math suite:
1. Launching the Lens spawns the spatial workspace card at 85 cm depth in `World-Locked` mode with crisp additive-friendly light text on transparent black (`logic proven`).
2. Performing a pinch/click cycles through all 4 spatial modes (`DEEP FOCUS`, `20-20-20 EYE SHIELD`, `POSTURE & ERGONOMICS`, `SPATIAL THERMAL HUD`) and updates telemetry/copy immediately (`logic proven`).
3. Toggling `World-Locked` vs. `Lazy Head-Follow` smoothly interpolates position/rotation via damped lerp without snapping or blocking center vision (`logic proven`).
4. Triggering the 20-20-20 Eye Shield counts down cleanly and resets without overlapping active focus state (`logic proven`).

## Out of scope
- Recording camera video, facial recognition, or tracking/identifying other people (strictly prohibited; zero camera recording).
- Full browser/email notifications floating over your face (deliberately avoided — SPECS is for calm spatial context, not notification spam).

## Risks and open questions
- Long-duration waveguide optical comfort (> 45 min wear) and real outdoor sunlight contrast against bright white walls (`feel unproven` — requires physical SPECS hardware).
- Real-world hand-pinch false-positive rejection while typing rapidly on a mechanical keyboard (`feel unproven` — tunable via SIK pinch confidence threshold on hardware).

## Build notes for CLAD
- Built for Snap SPECS using Lens Studio 5.x TypeScript (`@component` / `BaseScriptComponent`) in `lens-studio-scripts/SpatialWorkspaceController.ts` and `lens-studio-scripts/SpatialTelemetryCard.ts`.
- Uses additive-display-safe palette (pure black = transparent, high-contrast cyan/emerald/amber typography, no solid opaque white boxes).
- Real-world centimeter spacing (85 cm default depth, upper-peripheral offset inside 46° waveguide FOV).
- Companion 6DoF Web Waveguide Simulator (`web-simulator/`) provides deterministic Vitest coverage (`npm test`) and an instant browser judge preview at https://specs-ar-coach.sicimzuhal.workers.dev.

## After the build: judge it
1. **Logic proven**:
   - Mode cycling state machine, 20-20-20 countdown logic, World-Locked vs. Lazy Head-Follow interpolation math, and 6DoF parallax projection (`logic proven` via Vitest suite + interactive Chrome QA + Lens Studio TypeScript components).
2. **Feel unproven** (honest hardware boundary):
   - True binocular vergence-accommodation comfort at 85 cm over a 2-hour coding session (`feel unproven` without physical SPECS glasses).
   - Real-hand micro-pinch ergonomics while hands rest on a physical keyboard (`feel unproven` without physical SPECS glasses).
3. **Three AR questions check**:
   - Uses what I'm looking at? Yes — aligns peripherally to desk workspace & eye horizon.
   - Puts something in my space where it belongs? Yes — world-locked 85 cm above monitor bezel.
   - Frees my hands & keeps eyes up? Yes — zero phone/window switching, single-pinch control.
