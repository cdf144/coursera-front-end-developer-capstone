import { Link } from "react-router-dom";
import greekSaladImg from "../assets/icons_assets/greek salad.jpg";
import bruchettaImg from "../assets/icons_assets/bruchetta.svg";
import lemonDessertImg from "../assets/icons_assets/lemon dessert.jpg";
import basketIcon from "../assets/icons_assets/Basket.svg";

const specials = [
    {
        name: "Greek salad",
        price: "$12.99",
        image: greekSaladImg,
        alt: "Greek salad with tomatoes, cucumbers, olives and feta cheese",
        description:
            "The famous greek salad of crispy lettuce, peppers, olives and our Chicago style feta cheese, garnished with crunchy garlic and rosemary croutons.",
    },
    {
        name: "Bruchetta",
        price: "$5.99",
        image: bruchettaImg,
        alt: "Grilled bread topped with tomatoes, garlic and herbs",
        description:
            "Our Bruschetta is made from grilled bread that has been smeared with garlic and seasoned with salt and olive oil.",
    },
    {
        name: "Lemon Dessert",
        price: "$5.00",
        image: lemonDessertImg,
        alt: "Slice of layered lemon dessert",
        description:
            "This comes straight from grandma's recipe book, every last ingredient has been sourced and is as authentic as can be imagined.",
    },
];

function Specials() {
    return (
        <section className="specials" aria-labelledby="specials-title">
            <div className="container">
                <header className="specials__header">
                    <h2 id="specials-title">This weeks' specials!</h2>
                    <Link className="specials__menu-link" to="/menu">
                        Online Menu
                    </Link>
                </header>

                <div className="grid specials__grid">
                    {specials.map(({ name, price, image, alt, description }) => (
                        <article className="dish-card" key={name}>
                            <img className="dish-card__image" src={image} alt={alt} width="600" height="400" />
                            <div className="dish-card__body">
                                <header className="dish-card__heading">
                                    <h3>{name}</h3>
                                    <p className="dish-card__price">{price}</p>
                                </header>
                                <p className="dish-card__description">{description}</p>
                                <Link className="dish-card__order" to="/order-online">
                                    Order a delivery
                                    <img src={basketIcon} alt="" width="20" height="20" />
                                </Link>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Specials;
