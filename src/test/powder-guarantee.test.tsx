import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import PowderGuarantee, { powderGuaranteeDays } from "@/components/PowderGuarantee";

afterEach(() => { cleanup(); vi.restoreAllMocks(); vi.unstubAllGlobals(); });

it("keeps the guarantee at 180 days", () => {
  expect(powderGuaranteeDays).toBe(180);
});

it.each([true, false])("returns shoppers to their package choice with reduced motion %s", (reducedMotion) => {
  vi.stubGlobal("matchMedia", vi.fn(() => ({ matches: reducedMotion })));
  render(<><div id="packages" /><PowderGuarantee /></>);
  const packages = document.getElementById("packages");
  if (!packages) throw new Error("Missing package selector");
  const scroll = vi.fn();
  packages.scrollIntoView = scroll;
  fireEvent.click(screen.getByRole("button", { name: /Choose Your Risk-Free Package/ }));
  expect(scroll).toHaveBeenCalledWith({ behavior: reducedMotion ? "instant" : "smooth", block: "start" });
});