import { describe, expect, it } from "vitest";
import { formatClock, nextModeIndex, SPATIAL_MODES } from "./spatial";

describe("HoloDesk SPECS Spatial Logic", () => {
  it("formats timer cleanly", () => {
    expect(formatClock(1500)).toBe("25:00");
    expect(formatClock(65)).toBe("01:05");
    expect(formatClock(0)).toBe("00:00");
  });

  it("cycles across all 4 spatial waveguide modes", () => {
    let idx = 0;
    for (let i = 0; i < SPATIAL_MODES.length; i++) idx = nextModeIndex(idx);
    expect(idx).toBe(0);
  });
});
