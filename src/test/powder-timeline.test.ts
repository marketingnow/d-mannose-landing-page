import { describe, expect, it } from "vitest";
import { powderTimelineMilestones } from "@/components/PowderTimeline";

describe("powder timeline milestones", () => {
  it("starts with the first hour", () => {
    expect(powderTimelineMilestones[0]).toMatchObject({ unit: "Hour", start: 1, end: 1 });
  });
  it("continues with week 1", () => {
    expect(powderTimelineMilestones[1]).toMatchObject({ unit: "Week", start: 1, end: 1 });
  });
  it("moves to month 1", () => {
    expect(powderTimelineMilestones[2]).toMatchObject({ unit: "Month", start: 1, end: 1 });
  });
  it("covers months 2 to 3", () => {
    expect(powderTimelineMilestones[3]).toMatchObject({ unit: "Months", start: 2, end: 3 });
  });
  it("ends with months 4 to 6", () => {
    expect(powderTimelineMilestones[4]).toMatchObject({ unit: "Months", start: 4, end: 6 });
    expect(powderTimelineMilestones).toHaveLength(5);
  });
});