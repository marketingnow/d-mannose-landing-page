import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import PowderBenefitsVariation from "@/components/PowderBenefitsVariation";

afterEach(() => { cleanup(); vi.unstubAllGlobals(); });

it.each([
  { reducedMotion: false, behavior: "smooth" },
  { reducedMotion: true, behavior: "instant" },
])("the variation returns shoppers to their pouch choices using $behavior scrolling", ({ reducedMotion, behavior }) => {
  vi.stubGlobal("matchMedia", vi.fn(() => ({ matches: reducedMotion })));
  render(<><div id="packages" /><PowderBenefitsVariation pouchUrl="/pouch.png" /></>);
  const packages = document.getElementById("packages");
  if (!packages) throw new Error("Missing package selector");
  const scroll = vi.fn();
  packages.scrollIntoView = scroll;
  fireEvent.click(screen.getByRole("link", { name: "Shop D-Mannose Powder" }));
  expect(scroll).toHaveBeenCalledWith({ behavior, block: "start" });
});