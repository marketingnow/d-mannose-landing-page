import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, expect, it } from "vitest";
import PdpV3 from "@/pages/PdpV3";

afterEach(cleanup);

it.each([
  { name: /^Buy 1\b/, total: "49.00", savings: "10.99", compare: "59.99" },
  { name: /^Buy 2 \+ Free Gift\b/, total: "89.00", savings: "30.97", compare: "119.97" },
  { name: /^Buy 3 \+ Free Gift\b/, total: "119.00", savings: "60.94", compare: "179.94" },
])("preserves the price and calculated dollar savings for $name", ({ name, total, savings, compare }) => {
  render(<MemoryRouter><PdpV3 /></MemoryRouter>);
  const bundle = screen.getByRole("button", { name });
  expect(within(bundle).getByText(`$${total}`)).toBeInTheDocument();
  expect(within(bundle).getByText(`$${compare}`)).toBeInTheDocument();
  expect(within(bundle).getByText(`You save $${savings}`)).toBeInTheDocument();
  fireEvent.click(bundle);
  expect(screen.getByRole("button", { name: new RegExp(`^ADD TO CART · \\$${total.replace(".", "\\.")}`) })).toBeInTheDocument();
});

it.each([
  { name: "Buy 1", freeShipping: false },
  { name: "Buy 2 + Free Gift", freeShipping: true },
  { name: "Buy 3 + Free Gift", freeShipping: true },
])("preserves free shipping eligibility for $name", ({ name, freeShipping }) => {
  render(<MemoryRouter><PdpV3 /></MemoryRouter>);
  const bundle = screen.getByRole("button", { name });
  expect(within(bundle).queryByText("Free Shipping") !== null).toBe(freeShipping);
});

it.each([
  { name: "Buy 1", badge: "Save $10" },
  { name: "Buy 2 + Free Gift", badge: "Save $30" },
  { name: "Buy 3 + Free Gift", badge: "Save $60" },
])("shows the whole-dollar savings badge for $name", ({ name, badge }) => {
  render(<MemoryRouter><PdpV3 /></MemoryRouter>);
  fireEvent.click(screen.getByRole("button", { name }));
  expect(screen.getByText(badge)).toBeInTheDocument();
});
