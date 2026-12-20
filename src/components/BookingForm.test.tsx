import { afterEach, describe, expect, it, vi } from "vite-plus/test";
import { cleanup, render, screen } from "@testing-library/react";
import BookingForm from "./BookingForm";
import { toDateKey } from "../lib/bookings";

function renderBookingForm() {
    return render(<BookingForm availableTimes={["17:00", "18:00"]} dispatch={vi.fn()} submitForm={vi.fn()} />);
}

describe("BookingForm", () => {
    afterEach(() => {
        cleanup();
    });

    it("renders the static form labels and submit button", () => {
        renderBookingForm();

        for (const label of ["Choose date", "Choose time", "Number of guests", "Occasion"]) {
            const labelElement = screen.getByText(label, { selector: "label" });
            expect(labelElement).toBeInstanceOf(HTMLLabelElement);
            expect(labelElement.isConnected).toBe(true);
        }

        const submitButton = screen.getByRole("button", { name: "Make Your reservation" });
        expect(submitButton).toBeInstanceOf(HTMLButtonElement);
        expect(submitButton.getAttribute("type")).toBe("submit");
    });

    it("applies HTML5 validation attributes to the native inputs", () => {
        renderBookingForm();

        const dateInput = screen.getByLabelText("Choose date");
        expect(dateInput).toBeInstanceOf(HTMLInputElement);
        expect(dateInput.getAttribute("type")).toBe("date");
        expect(dateInput.hasAttribute("required")).toBe(true);
        expect(dateInput.getAttribute("min")).toBe(toDateKey(new Date()));

        const guestsInput = screen.getByLabelText("Number of guests");
        expect(guestsInput).toBeInstanceOf(HTMLInputElement);
        expect(guestsInput.getAttribute("type")).toBe("number");
        expect(guestsInput.hasAttribute("required")).toBe(true);
        expect(guestsInput.getAttribute("min")).toBe("1");
        expect(guestsInput.getAttribute("max")).toBe("10");
        expect(guestsInput.getAttribute("step")).toBe("1");
    });

    it("marks the custom dropdowns as required and disables submit until valid", () => {
        renderBookingForm();

        const timeTrigger = screen.getByRole("button", { name: "Choose time" });
        expect(timeTrigger.getAttribute("aria-required")).toBe("true");
        expect(timeTrigger.getAttribute("aria-haspopup")).toBe("listbox");

        const occasionTrigger = screen.getByRole("button", { name: "Occasion" });
        expect(occasionTrigger.getAttribute("aria-required")).toBe("true");

        const submitButton = screen.getByRole("button", { name: "Make Your reservation" });
        expect(submitButton).toHaveProperty("disabled", true);
    });
});
