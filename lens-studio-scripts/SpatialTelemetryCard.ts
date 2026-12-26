/**
 * SpatialTelemetryCard — Reusable spring-damped holographic panel for Snap SPECS.
 * Supports pinch-to-scale and subtle hover glow when wearer's gaze ray intersects the card.
 */

@component
export class SpatialTelemetryCard extends BaseScriptComponent {
  @input
  @hint("Base scale when idle")
  idleScale: number = 1.0;

  @input
  @hint("Scale boost when gazed at or pinched")
  focusedScale: number = 1.08;

  private isFocused: boolean = false;
  private currentScale: number = 1.0;

  onAwake(): void {
    const update = this.createEvent("UpdateEvent");
    update.bind((ev: UpdateEvent) => {
      const target = this.isFocused ? this.focusedScale : this.idleScale;
      this.currentScale += (target - this.currentScale) * Math.min(1.0, ev.getDeltaTime() * 10.0);
      this.getSceneObject().getTransform().setLocalScale(new vec3(this.currentScale, this.currentScale, this.currentScale));
    });
  }

  public setFocused(focused: boolean): void {
    this.isFocused = focused;
  }
}
