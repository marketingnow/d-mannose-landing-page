import { describe, expect, it } from "vitest";
import { powderTimelineMilestones } from "@/components/PowderTimeline";

describe("powder timeline milestones", () => {
  it("starts with weeks 1 to 2", () => {
    expect(powderTimelineMilestones[0]).toMatchObject({ unit: "Weeks", start: 1, end: 2 });
  });
  it("continues with weeks 3 to 4", () => {
    expect(powderTimelineMilestones[1]).toMatchObject({ unit: "Weeks", start: 3, end: 4 });
  });
  it("moves to month 2", () => {
    expect(powderTimelineMilestones[2]).toMatchObject({ unit: "Month", start: 2, end: 2 });
  });
  it("ends with month 3", () => {
    expect(powderTimelineMilestones[3]).toMatchObject({ unit: "Month", start: 3, end: 3 });
    expect(powderTimelineMilestones).toHaveLength(4);
  });
});