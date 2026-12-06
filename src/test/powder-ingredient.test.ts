import { expect, it } from "vitest";
import { powderFormula } from "@/components/PowderIngredientSection";

it("the powder formula contains only D-Mannose", () => {
  expect(powderFormula.ingredients).toEqual(["D-Mannose"]);
});