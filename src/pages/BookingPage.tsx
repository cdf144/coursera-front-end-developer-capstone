import type { Dispatch } from "react";
import BookingForm from "../components/BookingForm";
import type { BookingTimesAction } from "../lib/bookingTimes";

type BookingPageProps = {
    availableTimes: string[];
    dispatch: Dispatch<BookingTimesAction>;
    submitForm: (formData: FormData) => void;
};

function BookingPage({ availableTimes, dispatch, submitForm }: BookingPageProps) {
    return (
        <section className="page booking-page" aria-labelledby="booking-title">
            <div className="container">
                <h1 id="booking-title">Reserve a Table</h1>
                <p id="booking-description">Book your table at Little Lemon.</p>
                <BookingForm availableTimes={availableTimes} dispatch={dispatch} submitForm={submitForm} />
            </div>
        </section>
    );
}

export default BookingPage;
