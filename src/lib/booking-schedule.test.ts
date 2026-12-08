import { describe, expect, it } from "vitest";
import { bookingEnd, bookingStarts } from "./booking-schedule";

describe("demo salon opening hours", () => {
  it("includes a service ending exactly at closing time", () => {
    expect(bookingEnd("14:00", 240)).toBe("18:00");
    expect(bookingStarts(0, 240)).toContain("14:00");
    expect(bookingStarts(0, 240)).not.toContain("14:30");
  });

  it("filters the same start time by service duration and day", () => {
    expect(bookingStarts(1, 240)).toContain("16:00");
    expect(bookingStarts(0, 240)).not.toContain("16:00");
    expect(bookingStarts(0, 30)).toContain("17:30");
    expect(bookingStarts(0, 30)).not.toContain("08:30");
    expect(bookingStarts(1, 30)).toContain("08:30");
    expect(bookingStarts(1, 240)).not.toContain("19:30");
  });
});
