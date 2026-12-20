import { afterEach, describe, expect, it, vi } from "vite-plus/test";
import { initializeTimes, updateTimes } from "./bookingTimes";

describe("booking times reducer", () => {
    afterEach(() => {
        vi.unstubAllGlobals();
    });

    it("initializeTimes returns the times fetched by the API for today", () => {
        const fetchAPIMock = vi.fn<(date: Date) => string[]>().mockReturnValue(["17:00", "18:00"]);
        vi.stubGlobal("fetchAPI", fetchAPIMock);

        expect(initializeTimes()).toEqual(["17:00", "18:00"]);
        expect(fetchAPIMock).toHaveBeenCalledTimes(1);
        expect(fetchAPIMock.mock.calls[0][0]).toBeInstanceOf(Date);
    });

    it("updateTimes returns the times fetched by the API for the selected date", () => {
        const fetchAPIMock = vi.fn<(date: Date) => string[]>().mockReturnValue(["18:30", "19:00"]);
        vi.stubGlobal("fetchAPI", fetchAPIMock);

        const result = updateTimes(["17:00"], { type: "UPDATE_TIMES", date: "2026-12-20" });

        expect(result).toEqual(["18:30", "19:00"]);
        expect(fetchAPIMock).toHaveBeenCalledTimes(1);

        const passedDate = fetchAPIMock.mock.calls[0][0];
        expect(passedDate).toBeInstanceOf(Date);
        expect(passedDate.getFullYear()).toBe(2026);
        expect(passedDate.getMonth()).toBe(11);
        expect(passedDate.getDate()).toBe(20);
    });
});
