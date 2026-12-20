import logo from "../assets/icons_assets/Logo.svg";
import Nav from "./Nav";

function Header() {
    return (
        <header className="app-header">
            <img src={logo} alt="Little Lemon" width={148} height={40} />
            <Nav />
        </header>
    );
}

export default Header;
