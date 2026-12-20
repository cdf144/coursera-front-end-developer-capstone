import { Link } from "react-router-dom";
import { navLinks } from "../lib/navLinks";

function Nav() {
    return (
        <nav aria-label="Main navigation" className="app-nav">
            <ul>
                {navLinks.map(({ label, href }) => (
                    <li key={href}>
                        <Link to={href}>{label}</Link>
                    </li>
                ))}
            </ul>
        </nav>
    );
}

export default Nav;
