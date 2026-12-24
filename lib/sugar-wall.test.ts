import { describe, expect, it } from "vitest";
import { cubeParts, sugarWall } from "@/lib/sugar-wall";

describe("cubeParts", () => {
  it("splits the cube that crosses the daily limit", () => {
    expect(cubeParts(15, 17.7, 50 / 3)).toEqual({ below: 1, above: 0 });
    expect(cubeParts(16, 17.7, 50 / 3)).toEqual({ below: 0.67, above: 0.33 });
    expect(cubeParts(17, 17.7, 50 / 3)).toEqual({ below: 0, above: 0.7 });
  });

  it("colors nothing without a limit", () => {
    expect(cubeParts(20, 21, null)).toEqual({ below: 1, above: 0 });
  });
});

describe("sugarWall", () => {
  const cubesIn = (markup: string) => markup.split('class="cube"').length - 1;

  it("draws one cube per started 3 g", () => {
    expect(cubesIn(sugarWall({ cubes: 17.7, limit: null }).markup)).toBe(18);
    expect(cubesIn(sugarWall({ cubes: 0, limit: null }).markup)).toBe(0);
  });

  it("keeps the size of the wall when a swap has less sugar", () => {
    const before = sugarWall({ cubes: 17.7, limit: null });
    const after = sugarWall({ cubes: 0, ghost: 17.7, limit: null });
    expect([after.width, after.height]).toEqual([before.width, before.height]);
    expect(after.markup.split("<rect").length - 1).toBe(18);
  });
});
