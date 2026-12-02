import { calculateFine } from "./fine-calculator";

describe("calculateFine", () => {
  it("returns zero for an on-time return", () => {
    const fine = calculateFine(
      new Date("2026-12-01"),
      new Date("2026-12-01"),
      5,
    );

    expect(fine).toBe(0);
  });

  it("calculates a fine for a late return", () => {
    const fine = calculateFine(
      new Date("2026-12-01"),
      new Date("2026-12-04"),
      5,
    );

    expect(fine).toBe(15);
  });
});
