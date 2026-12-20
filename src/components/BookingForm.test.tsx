import { describe, expect, it, vi } from "vite-plus/test";
import { render, screen } from "@testing-library/react";
import BookingForm from "./BookingForm";

describe("BookingForm", () => {
    it("renders the static form labels and submit button", () => {
        render(<BookingForm availableTimes={["17:00", "18:00"]} dispatch={vi.fn()} submitForm={vi.fn()} />);

        for (const label of ["Choose date", "Choose time", "Number of guests", "Occasion"]) {
            const labelElement = screen.getByText(label, { selector: "label" });
            expect(labelElement).toBeInstanceOf(HTMLLabelElement);
            expect(labelElement.isConnected).toBe(true);
        }

        const submitButton = screen.getByRole("button", { name: "Make Your reservation" });
        expect(submitButton).toBeInstanceOf(HTMLButtonElement);
        expect(submitButton.getAttribute("type")).toBe("submit");
    });
});
