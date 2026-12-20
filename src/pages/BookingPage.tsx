import type { Dispatch } from "react";
import { Link } from "react-router-dom";
import BookingForm from "../components/BookingForm";
import type { BookingTimesAction } from "../lib/bookingTimes";

type BookingPageProps = {
    availableTimes: string[];
    dispatch: Dispatch<BookingTimesAction>;
    submitForm: (formData: FormData) => boolean;
};

function BookingPage({ availableTimes, dispatch, submitForm }: BookingPageProps) {
    return (
        <section className="page booking-page" aria-labelledby="booking-title">
            <div className="container">
                <h1 id="booking-title">Reserve a Table</h1>
                <p id="booking-description">Book your table at Little Lemon.</p>
                <BookingForm availableTimes={availableTimes} dispatch={dispatch} submitForm={submitForm} />
                <p className="booking-form__help">
                    Need help? <Link to="/help">Read the booking guide</Link>.
                </p>
            </div>
        </section>
    );
}

export default BookingPage;
