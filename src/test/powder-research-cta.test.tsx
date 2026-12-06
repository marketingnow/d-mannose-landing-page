import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import PowderIngredientSection from "@/components/PowderIngredientSection";

afterEach(() => { cleanup(); vi.unstubAllGlobals(); });

it.each([false, true])("the research CTA returns to packages with reduced motion %s", (reduced) => {
  vi.stubGlobal("matchMedia", vi.fn(() => ({ matches: reduced })));
  render(<><div id="packages" /><PowderIngredientSection /></>);
  const packages = document.getElementById("packages");
  if (!packages) throw new Error("Missing package selector");
  const scroll = vi.fn();
  packages.scrollIntoView = scroll;
  fireEvent.click(screen.getByRole("button", { name: "CHOOSE YOUR PACKAGE" }));
  expect(scroll).toHaveBeenCalledWith({ behavior: reduced ? "instant" : "smooth", block: "start" });
});