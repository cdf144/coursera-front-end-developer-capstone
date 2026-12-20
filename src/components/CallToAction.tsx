import { Link } from "react-router-dom";
import heroImg from "../assets/icons_assets/restaurant.jpg";

function CallToAction() {
    return (
        <section className="hero" aria-labelledby="hero-title">
            <div className="container grid hero__inner">
                <div className="hero__content">
                    <h1 id="hero-title">Little Lemon</h1>
                    <p className="hero__location">Chicago</p>
                    <p className="hero__description">
                        We are a family owned Mediterranean restaurant, focused on traditional recipes served with a
                        modern twist.
                    </p>
                    <Link className="hero__cta" to="/booking">
                        Reserve a Table
                    </Link>
                </div>
                <figure className="hero__media">
                    <img
                        src={heroImg}
                        alt="A welcoming table at the Little Lemon restaurant in Chicago"
                        width="1387"
                        height="925"
                    />
                </figure>
            </div>
        </section>
    );
}

export default CallToAction;
