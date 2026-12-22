import { NavLink } from "react-router-dom";
import { navLinks } from "../lib/navLinks";

type NavProps = {
    id: string;
    open?: boolean;
    onNavigate?: () => void;
};

function Nav({ id, open = false, onNavigate }: NavProps) {
    return (
        <nav id={id} aria-label="Main navigation" className={`app-nav${open ? " app-nav--open" : ""}`}>
            <ul>
                {navLinks.map(({ label, href }) => (
                    <li key={href}>
                        <NavLink to={href} onClick={onNavigate}>
                            {label}
                        </NavLink>
                    </li>
                ))}
            </ul>
        </nav>
    );
}

export default Nav;
