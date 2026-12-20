const navLinks = [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Menu", href: "/menu" },
    { label: "Reservations", href: "/reservations" },
    { label: "Order Online", href: "/order-online" },
    { label: "Login", href: "/login" },
];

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
