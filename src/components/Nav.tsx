import { navLinks } from "../lib/navLinks";

function Nav() {
    return (
        <nav aria-label="Main navigation" className="app-nav">
            <ul>
                {navLinks.map(({ label, href }) => (
                    <li key={href}>
                        <a href={href}>{label}</a>
                    </li>
                ))}
            </ul>
        </nav>
    );
}

export default Nav;
