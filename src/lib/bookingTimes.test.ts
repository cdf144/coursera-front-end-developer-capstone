import { describe, expect, it } from "vite-plus/test";
import { initializeTimes, updateTimes } from "./bookingTimes";

describe("booking times reducer", () => {
    it("initializeTimes returns the expected initial available times", () => {
        expect(initializeTimes()).toEqual(["17:00", "18:00", "19:00", "20:00", "21:00", "22:00"]);
    });

    it("updateTimes returns the same available times regardless of the selected date", () => {
        const state = ["17:00", "18:00", "19:00"];

        expect(updateTimes(state, { type: "UPDATE_TIMES", date: "2026-12-20" })).toEqual(state);
    });
});
