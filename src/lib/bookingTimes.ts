export type BookingTimesAction = {
    type: "UPDATE_TIMES";
    date: string;
};

const initialTimes = ["17:00", "18:00", "19:00", "20:00", "21:00", "22:00"];

export function initializeTimes(): string[] {
    return [...initialTimes];
}

export function updateTimes(state: string[], _action: BookingTimesAction): string[] {
    return state;
}
