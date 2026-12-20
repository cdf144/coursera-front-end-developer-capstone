import { Link } from "react-router-dom";

function HelpPage() {
    return (
        <section className="page help-page" aria-labelledby="help-title">
            <div className="container">
                <h1 id="help-title">Help &amp; FAQ</h1>
                <p>Answers to common questions about reserving a table at Little Lemon.</p>

                <dl className="help-page__faq">
                    <dt>How do I make a reservation?</dt>
                    <dd>
                        Open the <Link to="/booking">Reserve a Table</Link> page, choose a date and an available time,
                        enter the number of guests and an occasion, then select “Make Your reservation”.
                    </dd>

                    <dt>Why can't I select some times?</dt>
                    <dd>
                        Available times depend on the selected date and any slots already reserved. Choose a different
                        date to see its available times.
                    </dd>

                    <dt>Why is the reservation button disabled?</dt>
                    <dd>
                        All fields are required: a date (today or later), an available time, 1–10 guests and an
                        occasion.
                    </dd>

                    <dt>How do I start over?</dt>
                    <dd>Select “Cancel” in the booking form to clear the fields and reload the available times.</dd>

                    <dt>Who can I contact?</dt>
                    <dd>
                        Call <a href="tel:+11234567890">(123) 456-7890</a> or email{" "}
                        <a href="mailto:contact@littlelemon.com">contact@littlelemon.com</a>.
                    </dd>
                </dl>

                <p>
                    <Link className="hero__cta" to="/booking">
                        Back to Booking
                    </Link>
                </p>
            </div>
        </section>
    );
}

export default HelpPage;
