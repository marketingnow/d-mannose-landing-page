import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import PowderPublishedResearch from "@/components/PowderPublishedResearch";

afterEach(() => { cleanup(); vi.unstubAllGlobals(); });

it.each([false, true])("research shopping returns to packages with reduced motion %s", (reduced) => {
  vi.stubGlobal("matchMedia", vi.fn(() => ({ matches: reduced })));
  render(<><div id="packages" /><PowderPublishedResearch /></>);
  const packages = document.getElementById("packages");
  if (!packages) throw new Error("Missing package selector");
  const scroll = vi.fn();
  packages.scrollIntoView = scroll;
  fireEvent.click(screen.getByRole("button", { name: "Shop D-Mannose Powder" }));
  expect(scroll).toHaveBeenCalledWith({ behavior: reduced ? "instant" : "smooth", block: "start" });
});