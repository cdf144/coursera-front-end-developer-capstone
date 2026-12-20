import { Route, Routes } from "react-router-dom";
import HomePage from "../pages/HomePage";
import BookingPage from "../pages/BookingPage";
import PlaceholderPage from "../pages/PlaceholderPage";

function Main() {
    return (
        <main id="main-content" className="app-main">
            <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/about" element={<PlaceholderPage title="About" />} />
                <Route path="/menu" element={<PlaceholderPage title="Menu" />} />
                <Route path="/booking" element={<BookingPage />} />
                <Route path="/order-online" element={<PlaceholderPage title="Order Online" />} />
                <Route path="/login" element={<PlaceholderPage title="Login" />} />
                <Route path="*" element={<PlaceholderPage title="Page Not Found" />} />
            </Routes>
        </main>
    );
}

export default Main;
