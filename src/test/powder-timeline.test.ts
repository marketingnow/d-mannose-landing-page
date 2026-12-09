import { describe, expect, it } from "vitest";
import { powderTimelineMilestones } from "@/components/PowderTimeline";

describe("powder timeline milestones", () => {
  it("starts at 7 days", () => {
    expect(powderTimelineMilestones[0].days).toBe(7);
  });
  it("continues at 30 days", () => {
    expect(powderTimelineMilestones[1].days).toBe(30);
  });
  it("ends at 90 days", () => {
    expect(powderTimelineMilestones[2].days).toBe(90);
  });
});