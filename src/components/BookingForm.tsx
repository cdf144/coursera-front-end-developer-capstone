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
    submitForm: (formData: FormData) => boolean;
};

const todayKey = toDateKey(new Date());

function BookingForm({ availableTimes, dispatch, submitForm }: BookingFormProps) {
    const [date, setDate] = useState("");
    const [time, setTime] = useState("");
    const [guests, setGuests] = useState<number | "">(1);
    const [occasion, setOccasion] = useState("");
    const [submitError, setSubmitError] = useState("");
    const [showErrors, setShowErrors] = useState(false);

    const dateError = isValidDate(date) ? "" : date ? "Choose today or a future date." : "Choose a date.";
    const timeError = isValidTime(time, availableTimes) ? "" : "Choose an available time.";
    const guestsError = isValidGuests(guests) ? "" : "Enter between 1 and 10 guests.";
    const occasionError = isValidOccasion(occasion) ? "" : "Choose an occasion.";
    const isFormValid = !dateError && !timeError && !guestsError && !occasionError;

    const visibleDateError = showErrors ? dateError : "";
    const visibleTimeError = showErrors ? timeError : "";
    const visibleGuestsError = showErrors ? guestsError : "";
    const visibleOccasionError = showErrors ? occasionError : "";

    function handleDateChange(event: ChangeEvent<HTMLInputElement>) {
        const selectedDate = event.target.value;
        setDate(selectedDate);
        setTime("");
        setSubmitError("");
        dispatch({ type: "UPDATE_TIMES", date: selectedDate });
    }

    function handleReset() {
        setDate("");
        setTime("");
        setGuests(1);
        setOccasion("");
        setSubmitError("");
        setShowErrors(false);
        dispatch({ type: "UPDATE_TIMES", date: todayKey });
    }

    function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
        event.preventDefault();

        if (!isFormValid) {
            setShowErrors(true);
            setSubmitError("");
            const firstInvalidId = dateError
                ? "res-date"
                : timeError
                  ? "res-time"
                  : guestsError
                    ? "guests"
                    : "occasion";
            document.getElementById(firstInvalidId)?.focus();
            return;
        }

        setShowErrors(false);
        const formData = new FormData(event.currentTarget);
        const submitted = submitForm(formData);

        if (!submitted) {
            setSubmitError("We couldn't submit your reservation. Please try again or contact us.");
        }
    }

    return (
        <form
            className="booking-form"
            noValidate
            onSubmit={handleSubmit}
            aria-labelledby="booking-title"
            aria-describedby="booking-description booking-form-status"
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
                    aria-invalid={Boolean(visibleDateError) || undefined}
                    aria-describedby={visibleDateError ? "res-date-error" : undefined}
                    onChange={handleDateChange}
                />
                {visibleDateError && (
                    <p id="res-date-error" className="booking-form__error">
                        {visibleDateError}
                    </p>
                )}
            </div>

            <div className="booking-form__field">
                <label htmlFor="res-time">Choose time</label>
                <Dropdown
                    id="res-time"
                    value={time}
                    options={availableTimes}
                    onChange={(value) => {
                        setTime(value);
                        setSubmitError("");
                    }}
                    placeholder="Choose time"
                    icon={<Clock size={18} aria-hidden="true" />}
                    required
                    invalid={Boolean(visibleTimeError)}
                    describedBy={visibleTimeError ? "res-time-error" : undefined}
                />
                {visibleTimeError && (
                    <p id="res-time-error" className="booking-form__error">
                        {visibleTimeError}
                    </p>
                )}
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
                    aria-invalid={Boolean(visibleGuestsError) || undefined}
                    aria-describedby={visibleGuestsError ? "guests-error" : undefined}
                    value={guests}
                    onChange={(event) => {
                        setGuests(event.target.value === "" ? "" : Number(event.target.value));
                        setSubmitError("");
                    }}
                />
                {visibleGuestsError && (
                    <p id="guests-error" className="booking-form__error">
                        {visibleGuestsError}
                    </p>
                )}
            </div>

            <div className="booking-form__field">
                <label htmlFor="occasion">Occasion</label>
                <Dropdown
                    id="occasion"
                    value={occasion}
                    options={OCCASIONS}
                    onChange={(value) => {
                        setOccasion(value);
                        setSubmitError("");
                    }}
                    placeholder="Occasion"
                    icon={<PartyPopper size={18} aria-hidden="true" />}
                    required
                    invalid={Boolean(visibleOccasionError)}
                    describedBy={visibleOccasionError ? "occasion-error" : undefined}
                />
                {visibleOccasionError && (
                    <p id="occasion-error" className="booking-form__error">
                        {visibleOccasionError}
                    </p>
                )}
                <input type="hidden" name="occasion" value={occasion} />
            </div>

            <p id="booking-form-status" className="booking-form__status" role="status">
                {showErrors && !isFormValid ? "Please fix the highlighted fields and try again." : ""}
            </p>

            {submitError && (
                <p className="booking-form__error booking-form__error--submit" role="alert">
                    {submitError}
                </p>
            )}

            <div className="booking-form__actions">
                <button className="booking-form__cancel" type="button" onClick={handleReset}>
                    Cancel
                </button>
                <button
                    className="booking-form__submit"
                    type="submit"
                    aria-label="On Click"
                    aria-labelledby="booking-submit-label"
                >
                    <span id="booking-submit-label">Make Your reservation</span>
                </button>
            </div>
        </form>
    );
}

export default BookingForm;
