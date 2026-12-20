import { describe, expect, it } from "vite-plus/test";
import { isValidDate, isValidGuests, isValidOccasion, isValidTime, OCCASIONS } from "./validation";
import { toDateKey } from "./bookings";

describe("form validation", () => {
    it("isValidDate accepts today/future dates and rejects empty, malformed, or past dates", () => {
        const today = new Date();
        const tomorrow = new Date(today);
        tomorrow.setDate(today.getDate() + 1);
        const yesterday = new Date(today);
        yesterday.setDate(today.getDate() - 1);

        expect(isValidDate(toDateKey(today))).toBe(true);
        expect(isValidDate(toDateKey(tomorrow))).toBe(true);
        expect(isValidDate("")).toBe(false);
        expect(isValidDate("20-12-2026")).toBe(false);
        expect(isValidDate(toDateKey(yesterday))).toBe(false);
    });

    it("isValidTime accepts available times and rejects empty or unavailable times", () => {
        const availableTimes = ["17:00", "18:00"];

        expect(isValidTime("17:00", availableTimes)).toBe(true);
        expect(isValidTime("", availableTimes)).toBe(false);
        expect(isValidTime("23:30", availableTimes)).toBe(false);
    });

    it("isValidGuests accepts integers from 1 to 10 and rejects other values", () => {
        expect(isValidGuests(1)).toBe(true);
        expect(isValidGuests(10)).toBe(true);
        expect(isValidGuests(5)).toBe(true);
        expect(isValidGuests("")).toBe(false);
        expect(isValidGuests(0)).toBe(false);
        expect(isValidGuests(11)).toBe(false);
        expect(isValidGuests(2.5)).toBe(false);
        expect(isValidGuests(-1)).toBe(false);
    });

    it("isValidOccasion accepts the defined occasions and rejects empty or unknown values", () => {
        for (const occasion of OCCASIONS) {
            expect(isValidOccasion(occasion)).toBe(true);
        }

        expect(isValidOccasion("")).toBe(false);
        expect(isValidOccasion("Other")).toBe(false);
    });
});
