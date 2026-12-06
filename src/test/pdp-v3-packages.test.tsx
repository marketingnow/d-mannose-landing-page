import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, expect, it } from "vitest";
import PdpV3 from "@/pages/PdpV3";

afterEach(cleanup);

it.each([
  { name: /^Buy 1\b/, servings: 100, perPouch: "49.00", total: "49.00" },
  { name: /^Buy 2 \+ Free Gift\b/, servings: 200, perPouch: "44.50", total: "89.00" },
  { name: /^Buy 3 \+ Free Gift\b/, servings: 300, perPouch: "39.67", total: "119.00" },
])("calculates the correct pouch quantity and price for $servings servings", ({ name, servings, perPouch, total }) => {
  render(<MemoryRouter><PdpV3 /></MemoryRouter>);
  const bundle = screen.getByRole("button", { name });
  expect(within(bundle).getByText(`${servings} Servings · $${perPouch} / pouch`)).toBeInTheDocument();
  fireEvent.click(bundle);
  expect(screen.getByRole("button", { name: `ADD TO CART · $${total}` })).toBeInTheDocument();
});