import { NavLink } from "react-router-dom";
import { navLinks } from "../lib/navLinks";

function Nav() {
    return (
        <nav aria-label="Main navigation" className="app-nav">
            <ul>
                {navLinks.map(({ label, href }) => (
                    <li key={href}>
                        <NavLink to={href}>{label}</NavLink>
                    </li>
                ))}
            </ul>
        </nav>
    );
}

export default Nav;
