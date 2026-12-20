import { afterEach, describe, expect, it, vi } from "vite-plus/test";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import BookingForm from "./BookingForm";
import { toDateKey } from "../lib/bookings";

function renderBookingForm(submitForm = vi.fn(() => true)) {
    return render(<BookingForm availableTimes={["17:00", "18:00"]} dispatch={vi.fn()} submitForm={submitForm} />);
}

describe("BookingForm", () => {
    afterEach(() => {
        cleanup();
    });

    it("renders the static form labels and submit button", () => {
        renderBookingForm();

        const labelControlPairs = [
            ["Choose date", "res-date"],
            ["Choose time", "res-time"],
            ["Number of guests", "guests"],
            ["Occasion", "occasion"],
        ];

        for (const [label, controlId] of labelControlPairs) {
            const labelElement = screen.getByText(label, { selector: "label" });
            expect(labelElement).toBeInstanceOf(HTMLLabelElement);
            expect(labelElement.isConnected).toBe(true);
            expect(labelElement.getAttribute("for")).toBe(controlId);
            expect(document.getElementById(controlId)).not.toBeNull();
        }

        const submitButton = screen.getByRole("button", { name: "Make Your reservation" });
        expect(submitButton).toBeInstanceOf(HTMLButtonElement);
        expect(submitButton.getAttribute("type")).toBe("submit");
        expect(submitButton.getAttribute("aria-label")).toBe("On Click");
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

    it("marks the custom dropdowns as required and keeps submit enabled", () => {
        renderBookingForm();

        const timeTrigger = screen.getByRole("button", { name: "Choose time" });
        expect(timeTrigger.getAttribute("aria-required")).toBe("true");
        expect(timeTrigger.getAttribute("aria-haspopup")).toBe("listbox");

        const occasionTrigger = screen.getByRole("button", { name: "Occasion" });
        expect(occasionTrigger.getAttribute("aria-required")).toBe("true");

        const submitButton = screen.getByRole("button", { name: "Make Your reservation" });
        expect(submitButton).toHaveProperty("disabled", false);
    });

    it("shows field errors only after an invalid submit attempt, and Cancel clears them", () => {
        const submitForm = vi.fn(() => true);
        renderBookingForm(submitForm);

        expect(screen.queryByText("Choose a date.")).toBeNull();
        expect(screen.queryByText("Choose an available time.")).toBeNull();
        expect(screen.queryByText("Choose an occasion.")).toBeNull();

        fireEvent.submit(document.querySelector("form")!);

        expect(submitForm).not.toHaveBeenCalled();
        expect(screen.getByText("Choose a date.")).toBeTruthy();
        expect(screen.getByText("Choose an available time.")).toBeTruthy();
        expect(screen.getByText("Choose an occasion.")).toBeTruthy();
        expect(screen.getByText("Please fix the highlighted fields and try again.")).toBeTruthy();
        expect(screen.getByLabelText("Choose date").getAttribute("aria-invalid")).toBe("true");
        expect(screen.getByRole("button", { name: "Choose time" }).getAttribute("aria-invalid")).toBe("true");

        fireEvent.click(screen.getByRole("button", { name: "Cancel" }));

        expect(screen.queryByText("Choose a date.")).toBeNull();
        expect(screen.queryByText("Please fix the highlighted fields and try again.")).toBeNull();
    });
});
