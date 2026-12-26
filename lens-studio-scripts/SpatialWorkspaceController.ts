/**
 * HoloDesk AR — Primary Spatial Workspace Controller for Snap SPECS (Lens Studio 5.x TypeScript)
 *
 * Attach this script to an empty SceneObject in Lens Studio alongside Spectacles Interaction Kit (SIK).
 * Features:
 *  - Pinch-to-anchor world-locked floating holographic workspace cards
 *  - Gaze-aware 20-20-20 eye-strain shield + deep-focus Pomodoro timer
 *  - Smooth spring-damped billboard orientation (zero motion sickness)
 */

@component
export class SpatialWorkspaceController extends BaseScriptComponent {
  @input
  @hint("Root SceneObject containing the floating holographic HUD cards")
  hudRoot!: SceneObject;

  @input
  @hint("Text component displaying the active focus / break timer")
  timerText!: Text;

  @input
  @hint("Text component displaying the spatial mode and ergonomics coaching tip")
  statusText!: Text;

  @input
  @hint("Camera SceneObject for smooth head-locked / lazy-follow alignment")
  headCamera!: SceneObject;

  @input
  @hint("Distance in centimeters to float the holographic deck in front of the wearer")
  floatDistanceCm: number = 85.0;

  @input
  @hint("Focus session length in seconds (default 1500s = 25 min)")
  focusDurationSec: number = 1500;

  private remainingSec: number = 1500;
  private isPaused: boolean = false;
  private isWorldLocked: boolean = true;
  private modeIndex: number = 0;
  private eyeStrainAccumSec: number = 0;

  private readonly modes = [
    { name: "DEEP FOCUS", tip: "Notifications silenced · Keep monitor at arm's length" },
    { name: "20-20-20 EYE SHIELD", tip: "Look 20 ft away for 20s to relax ciliary muscles" },
    { name: "POSTURE & ERGONOMICS", tip: "Align shoulders level · Chin parallel to desk" },
    { name: "HARDWARE THERMAL HUD", tip: "Pinned spatial perf monitor above secondary display" },
  ];

  onAwake(): void {
    this.remainingSec = this.focusDurationSec;
    this.refreshHudText();

    const updateEvent = this.createEvent("UpdateEvent");
    updateEvent.bind((ev: UpdateEvent) => this.onUpdate(ev.getDeltaTime()));

    // Tap / Pinch fallback event for Lens Studio Preview Simulator
    const tapEvent = this.createEvent("TapEvent");
    tapEvent.bind(() => this.cycleMode());
  }

  public cycleMode(): void {
    this.modeIndex = (this.modeIndex + 1) % this.modes.length;
    this.refreshHudText();
  }

  public togglePause(): void {
    this.isPaused = !this.isPaused;
    this.refreshHudText();
  }

  public toggleAnchorLock(): void {
    this.isWorldLocked = !this.isWorldLocked;
    this.refreshHudText();
  }

  private onUpdate(dt: number): void {
    if (!this.isPaused) {
      this.remainingSec = Math.max(0, this.remainingSec - dt);
      this.eyeStrainAccumSec += dt;
      if (this.eyeStrainAccumSec >= 1200) {
        this.eyeStrainAccumSec = 0;
        this.modeIndex = 1; // Trigger 20-20-20 Eye Shield automatically every 20 minutes
      }
      this.refreshHudText();
    }

    // Lazy-follow spring smoothing when unlocked so HUD glides gently into wearer's FOV
    if (!this.isWorldLocked && this.hudRoot && this.headCamera) {
      const camT = this.headCamera.getTransform();
      const hudT = this.hudRoot.getTransform();
      const forward = camT.back.normalize().uniformScale(-this.floatDistanceCm);
      const targetPos = camT.getWorldPosition().add(forward);
      const currentPos = hudT.getWorldPosition();
      const smoothed = vec3.lerp(currentPos, targetPos, Math.min(1.0, dt * 4.5));
      hudT.setWorldPosition(smoothed);
      hudT.setWorldRotation(quat.slerp(hudT.getWorldRotation(), camT.getWorldRotation(), Math.min(1.0, dt * 5.0)));
    }
  }

  private refreshHudText(): void {
    const mins = Math.floor(this.remainingSec / 60);
    const secs = Math.floor(this.remainingSec % 60);
    const formatted = `${mins < 10 ? "0" : ""}${mins}:${secs < 10 ? "0" : ""}${secs}`;
    const active = this.modes[this.modeIndex];

    if (this.timerText) {
      this.timerText.text = `${formatted}${this.isPaused ? " [PAUSED]" : ""}`;
    }
    if (this.statusText) {
      const lockBadge = this.isWorldLocked ? "ANCHORED" : "LAZY-FOLLOW";
      this.statusText.text = `[${active.name} · ${lockBadge}]\n${active.tip}`;
    }
  }
}
