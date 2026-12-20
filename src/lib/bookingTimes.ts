import { getBookedTimes, toDateKey } from "./bookings";

export type BookingTimesAction = {
    type: "UPDATE_TIMES";
    date: string;
};

export function initializeTimes(): string[] {
    const today = new Date();
    const bookedTimes = getBookedTimes(toDateKey(today));

    return fetchAPI(today).filter((time) => !bookedTimes.includes(time));
}

export function updateTimes(state: string[], action: BookingTimesAction): string[] {
    if (!action.date) {
        return state;
    }

    const bookedTimes = getBookedTimes(action.date);
    return fetchAPI(new Date(`${action.date}T00:00:00`)).filter((time) => !bookedTimes.includes(time));
}
