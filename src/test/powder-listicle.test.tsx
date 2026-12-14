import { cleanup, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, expect, it } from "vitest";
import PowderListicle, { shopUrl } from "@/pages/PowderListicle";

afterEach(cleanup);

it.each(["mistakes", "things", "mistakes-corrected"])("sends every %s button to the Health Labs Nutra shop and never says scoop", (style) => {
  const { container } = render(<MemoryRouter initialEntries={[`/7-mistakes?style=${style}`]}><PowderListicle /></MemoryRouter>);
  expect(shopUrl).toBe("https://ca.healthlabsnutra.com/product/d-mannose-powder/");
  const buttons = screen.getAllByRole("link");
  expect(buttons.length).toBeGreaterThanOrEqual(3);
  buttons.forEach(button => {
    expect(button).toHaveAttribute("href", shopUrl);
    expect(button).not.toHaveAttribute("target");
  });
  expect(container.textContent).not.toMatch(/scoop|UriRose|—/i);
});
