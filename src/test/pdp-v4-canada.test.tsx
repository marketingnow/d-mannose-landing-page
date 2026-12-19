import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, expect, it } from "vitest";
import PdpV4Canada from "@/pages/PdpV4Canada";

afterEach(cleanup);

it("shows the Canadian whole-dollar prices, per-bottle lines and CAD button", () => {
  const { container } = render(<MemoryRouter><PdpV4Canada /></MemoryRouter>);
  expect(screen.getByRole("button", { name: "ADD TO CART | $69 CAD" })).toBeInTheDocument();
  expect(container.textContent).toContain("$29.00 / bottle + shipping");
  expect(container.textContent).toContain("$23.00 / bottle + Free Shipping");
  expect(container.textContent).toContain("$19.83 / bottle + Free Shipping");
  expect(container.textContent).toContain("Save 23%");
  expect(container.textContent).toContain("Save 34%");
  fireEvent.click(screen.getByRole("button", { name: /6 Bottles/ }));
  expect(screen.getByRole("button", { name: "ADD TO CART | $119 CAD" })).toBeInTheDocument();
  expect(container.textContent).toContain("$179.94");
  fireEvent.click(screen.getByRole("button", { name: /1 Bottle/ }));
  expect(screen.getByRole("button", { name: "ADD TO CART | $29 CAD" })).toBeInTheDocument();
  expect(container.textContent).not.toMatch(/[—–]|scoop|\.99 CAD|PayPal/i);
});
