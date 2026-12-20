import heroImg from "../assets/icons_assets/restaurant.jpg";
import Specials from "./Specials";
import Testimonials from "./Testimonials";
import About from "./About";

function Main() {
    return (
        <main id="main-content" className="app-main">
            <section className="hero" aria-labelledby="hero-title">
                <div className="container grid hero__inner">
                    <div className="hero__content">
                        <h1 id="hero-title">Little Lemon</h1>
                        <p className="hero__location">Chicago</p>
                        <p className="hero__description">
                            We are a family owned Mediterranean restaurant, focused on traditional recipes served with a
                            modern twist.
                        </p>
                        <a className="hero__cta" href="/reservations">
                            Reserve a Table
                        </a>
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

            <Specials />
            <Testimonials />
            <About />
        </main>
    );
}

export default Main;
