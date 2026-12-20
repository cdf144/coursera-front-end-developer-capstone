const currentYear = new Date().getFullYear();

function Footer() {
    return (
        <footer className="app-footer">
            <section aria-labelledby="footer-address">
                <h2 id="footer-address">Address</h2>
                <address>
                    1234 W. Lemon Street
                    <br />
                    Chicago, IL 60601
                </address>
            </section>

            <section aria-labelledby="footer-hours">
                <h2 id="footer-hours">Opening Hours</h2>
                <ul>
                    <li>Monday - Friday: 11:00 AM - 10:00 PM</li>
                    <li>Saturday - Sunday: 10:00 AM - 11:00 PM</li>
                </ul>
            </section>

            <section aria-labelledby="footer-contact">
                <h2 id="footer-contact">Contact</h2>
                <ul>
                    <li>
                        <a href="tel:+11234567890">(123) 456-7890</a>
                    </li>
                    <li>
                        <a href="mailto:contact@littlelemon.com">contact@littlelemon.com</a>
                    </li>
                </ul>
            </section>

            <section aria-labelledby="footer-social">
                <h2 id="footer-social">Follow Us</h2>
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
        </footer>
    );
}

export default Footer;
