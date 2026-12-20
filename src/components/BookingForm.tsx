import { useState } from "react";
import type { ChangeEvent, Dispatch, SubmitEvent } from "react";
import { Clock, PartyPopper } from "lucide-react";
import Dropdown from "./Dropdown";
import type { BookingTimesAction } from "../lib/bookingTimes";
import { isValidDate, isValidGuests, isValidOccasion, isValidTime, OCCASIONS } from "../lib/validation";
import { toDateKey } from "../lib/bookings";

type BookingFormProps = {
    availableTimes: string[];
    dispatch: Dispatch<BookingTimesAction>;
    submitForm: (formData: FormData) => void;
};

const todayKey = toDateKey(new Date());

function BookingForm({ availableTimes, dispatch, submitForm }: BookingFormProps) {
    const [date, setDate] = useState("");
    const [time, setTime] = useState("");
    const [guests, setGuests] = useState<number | "">(1);
    const [occasion, setOccasion] = useState("");

    const isFormValid =
        isValidDate(date) && isValidTime(time, availableTimes) && isValidGuests(guests) && isValidOccasion(occasion);

    function handleDateChange(event: ChangeEvent<HTMLInputElement>) {
        const selectedDate = event.target.value;
        setDate(selectedDate);
        setTime("");
        dispatch({ type: "UPDATE_TIMES", date: selectedDate });
    }

    function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
        event.preventDefault();

        if (!isFormValid) {
            return;
        }

        const formData = new FormData(event.currentTarget);
        submitForm(formData);
    }

    return (
        <form
            className="booking-form"
            onSubmit={handleSubmit}
            aria-labelledby="booking-title"
            aria-describedby="booking-description"
        >
            <div className="booking-form__field">
                <label htmlFor="res-date">Choose date</label>
                <input
                    type="date"
                    id="res-date"
                    name="date"
                    value={date}
                    min={todayKey}
                    required
                    onChange={handleDateChange}
                />
            </div>

            <div className="booking-form__field">
                <label htmlFor="res-time">Choose time</label>
                <Dropdown
                    id="res-time"
                    value={time}
                    options={availableTimes}
                    onChange={setTime}
                    placeholder="Choose time"
                    icon={<Clock size={18} aria-hidden="true" />}
                    required
                />
                <input type="hidden" name="time" value={time} />
            </div>

            <div className="booking-form__field">
                <label htmlFor="guests">Number of guests</label>
                <input
                    type="number"
                    id="guests"
                    name="guests"
                    placeholder="1"
                    min="1"
                    max="10"
                    step="1"
                    required
                    value={guests}
                    onChange={(event) => setGuests(event.target.value === "" ? "" : Number(event.target.value))}
                />
            </div>

            <div className="booking-form__field">
                <label htmlFor="occasion">Occasion</label>
                <Dropdown
                    id="occasion"
                    value={occasion}
                    options={OCCASIONS}
                    onChange={setOccasion}
                    placeholder="Occasion"
                    icon={<PartyPopper size={18} aria-hidden="true" />}
                    required
                />
                <input type="hidden" name="occasion" value={occasion} />
            </div>

            <button
                className="booking-form__submit"
                type="submit"
                disabled={!isFormValid}
                aria-label="On Click"
                aria-labelledby="booking-submit-label"
            >
                <span id="booking-submit-label">Make Your reservation</span>
            </button>
        </form>
    );
}

export default BookingForm;
