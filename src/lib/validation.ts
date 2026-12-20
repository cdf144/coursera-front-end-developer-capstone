import { toDateKey } from "./bookings";

export const OCCASIONS = ["Birthday", "Engagement", "Anniversary"];

export function isValidDate(date: string): boolean {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
        return false;
    }

    return date >= toDateKey(new Date());
}

export function isValidTime(time: string, availableTimes: string[]): boolean {
    return time !== "" && availableTimes.includes(time);
}

export function isValidGuests(guests: number | ""): boolean {
    return typeof guests === "number" && Number.isInteger(guests) && guests >= 1 && guests <= 10;
}

export function isValidOccasion(occasion: string): boolean {
    return OCCASIONS.includes(occasion);
}
