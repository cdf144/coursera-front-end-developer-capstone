import { Link } from "react-router-dom";
import logo from "../assets/icons_assets/Logo.svg";
import { navLinks } from "../lib/navLinks";

const currentYear = new Date().getFullYear();

function Footer() {
    return (
        <footer className="app-footer">
            <div className="container grid footer__grid">
                <Link className="footer__brand" to="/">
                    <img src={logo} alt="Little Lemon" width={148} height={40} />
                </Link>

                <nav className="footer__col" aria-label="Footer navigation">
                    <h2>Doormat Navigation</h2>
                    <ul>
                        {navLinks.map(({ label, href }) => (
                            <li key={href}>
                                <Link to={href}>{label}</Link>
                            </li>
                        ))}
                    </ul>
                </nav>

                <section className="footer__col" aria-labelledby="footer-contact">
                    <h2 id="footer-contact">Contact</h2>
                    <address>
                        1234 W. Lemon Street
                        <br />
                        Chicago, IL 60601
                    </address>
                    <ul>
                        <li>
                            <a href="tel:+11234567890">(123) 456-7890</a>
                        </li>
                        <li>
                            <a href="mailto:contact@littlelemon.com">contact@littlelemon.com</a>
                        </li>
                    </ul>
                </section>

                <section className="footer__col" aria-labelledby="footer-social">
                    <h2 id="footer-social">Social Media Links</h2>
                    <ul>
                        <li>
                            <a href="https://www.facebook.com" target="_blank" rel="noreferrer">
                                Facebook
                            </a>
                        </li>
                        <li>
                            <a href="https://www.instagram.com" target="_blank" rel="noreferrer">
                                Instagram
                            </a>
                        </li>
                        <li>
                            <a href="https://www.x.com" target="_blank" rel="noreferrer">
                                X / Twitter
                            </a>
                        </li>
                    </ul>
                </section>

                <p className="copyright">&copy; {currentYear} Little Lemon. All rights reserved.</p>
            </div>
        </footer>
    );
}

export default Footer;
