import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, expect, it, vi } from "vitest";
import PdpV2 from "@/pages/PdpV2";

afterEach(() => vi.restoreAllMocks());

it("returns from the bottom offer to the top package selector", () => {
  const scroll = vi.fn();
  vi.stubGlobal("matchMedia", vi.fn(() => ({ matches: false })));
  render(<MemoryRouter><PdpV2 /></MemoryRouter>);
  const packages = document.getElementById("packages");
  expect(packages).not.toBeNull();
  if (!packages) throw new Error("Package selector is missing");
  packages.scrollIntoView = scroll;
  fireEvent.click(screen.getByRole("button", { name: "BUY NOW AND SAVE" }));
  expect(scroll).toHaveBeenCalledWith({ behavior: "smooth", block: "start" });
  vi.unstubAllGlobals();
});