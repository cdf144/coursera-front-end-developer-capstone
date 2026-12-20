const testimonials = [
    {
        name: "Sara L.",
        initials: "SL",
        rating: 5,
        quote: "The Greek salad was fresh and full of flavour, and the staff made us feel right at home. We'll definitely be back!",
    },
    {
        name: "Marcus T.",
        initials: "MT",
        rating: 5,
        quote: "A cozy neighborhood spot with amazing food. The lemon dessert is a must-try — it tastes just like homemade.",
    },
    {
        name: "Priya N.",
        initials: "PN",
        rating: 4,
        quote: "Lovely atmosphere and friendly service. The bruchetta was perfectly seasoned and the portions were generous.",
    },
    {
        name: "Daniel K.",
        initials: "DK",
        rating: 5,
        quote: "One of my favourite restaurants in Chicago. Great Mediterranean dishes and a warm, welcoming vibe every time.",
    },
];

function CustomersSay() {
    return (
        <section className="testimonials" aria-labelledby="testimonials-title">
            <div className="container">
                <h2 id="testimonials-title">Testimonials</h2>
                <div className="grid testimonials__grid">
                    {testimonials.map(({ name, initials, rating, quote }) => (
                        <figure className="testimonial-card" key={name}>
                            <p
                                className="testimonial-card__rating"
                                role="img"
                                aria-label={`Rated ${rating} out of 5 stars`}
                            >
                                {"★".repeat(rating)}
                            </p>
                            <figcaption className="testimonial-card__author">
                                <span className="testimonial-card__avatar" aria-hidden="true">
                                    {initials}
                                </span>
                                <span>{name}</span>
                            </figcaption>
                            <blockquote className="testimonial-card__quote">
                                <p>{quote}</p>
                            </blockquote>
                        </figure>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default CustomersSay;
