import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, expect, it, vi } from "vitest";
import PdpV3 from "@/pages/PdpV3";

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

it.each([
  { reducedMotion: false, behavior: "smooth" },
  { reducedMotion: true, behavior: "instant" },
])("returns shoppers to the powder packages with $behavior scrolling", ({ reducedMotion, behavior }) => {
  vi.stubGlobal("matchMedia", vi.fn(() => ({ matches: reducedMotion })));
  render(<MemoryRouter><PdpV3 /></MemoryRouter>);
  const packages = document.getElementById("packages");
  if (!packages) throw new Error("Package selector is missing");
  const scroll = vi.fn();
  packages.scrollIntoView = scroll;
  fireEvent.click(screen.getByRole("button", { name: "BUY NOW AND SAVE UP TO 60%" }));
  expect(scroll).toHaveBeenCalledWith({ behavior, block: "start" });
});