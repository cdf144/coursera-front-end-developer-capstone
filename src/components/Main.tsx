import { useReducer } from "react";
import { Route, Routes, useNavigate } from "react-router-dom";
import HomePage from "../pages/HomePage";
import BookingPage from "../pages/BookingPage";
import ConfirmedBooking from "../pages/ConfirmedBooking";
import HelpPage from "../pages/HelpPage";
import PlaceholderPage from "../pages/PlaceholderPage";
import { initializeTimes, updateTimes } from "../lib/bookingTimes";
import { saveBooking } from "../lib/bookings";

function getFormField(formData: FormData, name: string): string {
    const value = formData.get(name);
    return typeof value === "string" ? value : "";
}

function Main() {
    const [availableTimes, dispatch] = useReducer(updateTimes, initializeTimes());
    const navigate = useNavigate();

    function submitForm(formData: FormData): boolean {
        if (!submitAPI(formData)) {
            return false;
        }

        const date = getFormField(formData, "date");
        const time = getFormField(formData, "time");
        const guests = Number(getFormField(formData, "guests"));
        const occasion = getFormField(formData, "occasion");

        if (date && time) {
            saveBooking({ date, time, guests, occasion });
            dispatch({ type: "UPDATE_TIMES", date });
        }

        void navigate("/confirmed");
        return true;
    }

    return (
        <main id="main-content" className="app-main">
            <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/about" element={<PlaceholderPage title="About" />} />
                <Route path="/menu" element={<PlaceholderPage title="Menu" />} />
                <Route
                    path="/booking"
                    element={
                        <BookingPage availableTimes={availableTimes} dispatch={dispatch} submitForm={submitForm} />
                    }
                />
                <Route path="/confirmed" element={<ConfirmedBooking />} />
                <Route path="/help" element={<HelpPage />} />
                <Route path="/order-online" element={<PlaceholderPage title="Order Online" />} />
                <Route path="/login" element={<PlaceholderPage title="Login" />} />
                <Route path="*" element={<PlaceholderPage title="Page Not Found" />} />
            </Routes>
        </main>
    );
}

export default Main;
