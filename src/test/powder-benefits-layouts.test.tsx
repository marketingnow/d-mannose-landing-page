import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import PowderBenefitsLayouts from "@/components/PowderBenefitsLayouts";

afterEach(() => { cleanup(); vi.unstubAllGlobals(); });

it.each(["split", "bento", "center", "editorial-center"] as const)("the %s benefits layout returns shoppers to their pouch choices", (layout) => {
  vi.stubGlobal("matchMedia", vi.fn(() => ({ matches: false })));
  render(<><div id="packages" /><PowderBenefitsLayouts layout={layout} pouchUrl="/pouch.png" photoUrl="/photo.png" /></>);
  const packages = document.getElementById("packages");
  if (!packages) throw new Error("Missing package selector");
  const scroll = vi.fn();
  packages.scrollIntoView = scroll;
  fireEvent.click(screen.getByRole("link", { name: layout === "editorial-center" ? "CHOOSE YOUR PACKAGE" : "Shop D-Mannose Powder" }));
  expect(scroll).toHaveBeenCalledWith({ behavior: "smooth", block: "start" });
});
