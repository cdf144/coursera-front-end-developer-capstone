import logo from "../assets/icons_assets/Logo.svg";

function Header() {
    return (
        <header className="app-header">
            <img src={logo} alt="Little Lemon" width={148} height={40} />
        </header>
    );
}

export default Header;
