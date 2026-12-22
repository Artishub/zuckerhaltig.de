import { describe, expect, it } from "vitest";
import { sugarTaxCaveat, sugarTaxCentsPerLiter, sugarTaxPerPackageCents, sugarTaxRate } from "./sugar-tax";

describe("sugar tax", () => {
  it("applies no tax below 5 g per 100 ml", () => {
    expect(sugarTaxCentsPerLiter(0)).toBe(0);
    expect(sugarTaxCentsPerLiter(4.9)).toBe(0);
    expect(sugarTaxRate(4.9)).toBeUndefined();
  });

  it("uses 25 ct from 5 g, 30 ct from 7 g and 35 ct from 9 g", () => {
    expect(sugarTaxCentsPerLiter(5)).toBe(25);
    expect(sugarTaxCentsPerLiter(6.9)).toBe(25);
    expect(sugarTaxCentsPerLiter(7)).toBe(30);
    expect(sugarTaxCentsPerLiter(8.9)).toBe(30);
    expect(sugarTaxCentsPerLiter(9)).toBe(35);
    expect(sugarTaxRate(10.6)?.centsPerLiter).toBe(35);
  });

  it("calculates tax per package", () => {
    expect(sugarTaxPerPackageCents(10.6, 500)).toBe(17.5);
    expect(sugarTaxPerPackageCents(10.6, 330)).toBe(11.6);
    expect(sugarTaxPerPackageCents(7, 1500)).toBe(45);
    expect(sugarTaxPerPackageCents(11, 250)).toBe(8.8);
    expect(sugarTaxPerPackageCents(4, 1000)).toBe(0);
  });

  it("flags juice, spritzers and milk drinks as open cases", () => {
    expect(sugarTaxCaveat({ categoryId: "juice" })).toBe("juice");
    expect(sugarTaxCaveat({ categoryId: "schorle" })).toBe("schorle");
    expect(sugarTaxCaveat({ categoryId: "milk-drink" })).toBe("milk");
    expect(sugarTaxCaveat({ categoryId: "cola" })).toBeNull();
  });
});
