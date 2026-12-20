import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, expect, it, vi } from "vitest";
import PdpV4Canada from "@/pages/PdpV4Canada";

afterEach(cleanup);

it("returns shoppers to the Canada packages from the bottom guarantee offer", () => {
  const { container } = render(<MemoryRouter><PdpV4Canada /></MemoryRouter>);
  const scroll = vi.fn();
  const packages = container.querySelector("#packages")!;
  Object.defineProperty(packages, "scrollIntoView", { value: scroll });
  fireEvent.click(screen.getByRole("button", { name: "BUY NOW AND SAVE" }));
  expect(scroll).toHaveBeenCalledWith({ behavior: "smooth", block: "start" });
});

it("shows every Canadian price with two decimals and CAD", () => {
  const { container } = render(<MemoryRouter><PdpV4Canada /></MemoryRouter>);
  expect(screen.getByRole("button", { name: "ADD TO CART | $69.00 CAD" })).toBeInTheDocument();
  expect(container.textContent).toContain("$29.00 CAD / bottle + shipping");
  expect(container.textContent).toContain("$23.00 CAD / bottle + Free Shipping");
  expect(container.textContent).toContain("$19.83 CAD / bottle + Free Shipping");
  expect(container.textContent).toContain("Save 23%");
  expect(container.textContent).toContain("Save 34%");
  fireEvent.click(screen.getByRole("button", { name: /6 Bottles/ }));
  expect(screen.getByRole("button", { name: "ADD TO CART | $119.00 CAD" })).toBeInTheDocument();
  expect(container.querySelector(".line-through")).toHaveTextContent("$179.94 CAD");
  fireEvent.click(screen.getByRole("button", { name: /1 Bottle/ }));
  expect(screen.getByRole("button", { name: "ADD TO CART | $29.00 CAD" })).toBeInTheDocument();
  expect(container.querySelector(".line-through")).toHaveTextContent("$39.99 CAD");
  expect(container.textContent).not.toMatch(/[—–]|scoop|PayPal/i);
  const prices = container.textContent!.match(/\$[\d.]+(?: CAD)?/g)!;
  expect(prices.length).toBeGreaterThan(0);
  prices.forEach((price) => expect(price).toMatch(/^\$\d+\.\d{2} CAD$/));
});

it("shows 1,000 mg per serving in the summary and supplement facts", () => {
  const { container } = render(<MemoryRouter><PdpV4Canada /></MemoryRouter>);
  expect(container.textContent).toContain("1,000 mg of pure D-Mannose per serving.");
  fireEvent.click(screen.getByRole("button", { name: /Supplement Facts & Ingredients/ }));
  expect(screen.getByText(/Each serving \(2 capsules\) provides 1,000 mg/)).toBeInTheDocument();
  expect(container.textContent).not.toMatch(/2,000 mg|1,000 mg[^.]*per capsule/);
});
