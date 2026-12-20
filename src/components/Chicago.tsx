import marioAdrianA from "../assets/icons_assets/Mario and Adrian A.jpg";
import marioAdrianB from "../assets/icons_assets/Mario and Adrian b.jpg";

function Chicago() {
    return (
        <section className="about" aria-labelledby="about-title">
            <div className="container grid grid--2 about__inner">
                <div className="about__content">
                    <h2 id="about-title">Little Lemon</h2>
                    <p className="about__location">Chicago</p>
                    <p>
                        Little Lemon is owned by two Italian brothers, Mario and Adrian, who moved to the United States
                        to pursue their shared dream of owning a restaurant. To craft the menu, Mario relies on family
                        recipes and his experience as a chef in Italy. Adrian does all the marketing for the restaurant
                        and led the effort to expand the menu beyond classic Italian to incorporate additional cuisines
                        from the Mediterranean region.
                    </p>
                </div>

                <figure className="about__media">
                    <img
                        src={marioAdrianA}
                        alt="Mario and Adrian preparing dishes in the Little Lemon kitchen"
                        width="480"
                        height="600"
                    />
                    <img
                        src={marioAdrianB}
                        alt="Mario and Adrian smiling together at the restaurant"
                        width="480"
                        height="600"
                    />
                </figure>
            </div>
        </section>
    );
}

export default Chicago;
