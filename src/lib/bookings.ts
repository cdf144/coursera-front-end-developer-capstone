export type Booking = {
    date: string;
    time: string;
    guests: number;
    occasion: string;
};

const STORAGE_KEY = "littleLemonBookings";

function hasStorage(): boolean {
    return typeof localStorage !== "undefined";
}

export function toDateKey(date: Date): string {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
}

export function readBookings(): Booking[] {
    if (!hasStorage()) {
        return [];
    }

    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) {
            return [];
        }

        const parsed: unknown = JSON.parse(raw);
        if (!Array.isArray(parsed)) {
            return [];
        }

        return parsed.filter((item): item is Booking => {
            if (typeof item !== "object" || item === null) {
                return false;
            }
            const booking = item as Record<string, unknown>;
            return (
                typeof booking.date === "string" &&
                typeof booking.time === "string" &&
                typeof booking.guests === "number" &&
                typeof booking.occasion === "string"
            );
        });
    } catch {
        return [];
    }
}

export function saveBooking(booking: Booking): Booking[] {
    const existing = readBookings().filter((item) => !(item.date === booking.date && item.time === booking.time));
    const updated = [...existing, booking];

    if (hasStorage()) {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
        } catch {
            // Ignore storage failures (e.g. quota exceeded or private browsing).
        }
    }

    return updated;
}

export function getBookedTimes(date: string): string[] {
    return readBookings()
        .filter((booking) => booking.date === date)
        .map((booking) => booking.time);
}
