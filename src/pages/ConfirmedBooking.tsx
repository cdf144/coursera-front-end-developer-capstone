import { Link } from "react-router-dom";

function ConfirmedBooking() {
    return (
        <section className="page booking-page" aria-labelledby="confirmed-title">
            <div className="container">
                <h1 id="confirmed-title">Booking Confirmed</h1>
                <p>Thank you! Your table at Little Lemon has been successfully reserved.</p>
                <Link className="hero__cta" to="/">
                    Back to Home
                </Link>
            </div>
        </section>
    );
}

export default ConfirmedBooking;
