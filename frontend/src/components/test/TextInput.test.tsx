import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import "@testing-library/jest-dom/vitest";
import TextInput from "../TextInput";

describe("TextInput", () => {
	it("associates the label with the input and shows the placeholder", () => {
		render(<TextInput label="Email" placeholder="you@example.com" />);
		expect(screen.getByLabelText("Email")).toHaveAttribute(
			"placeholder",
			"you@example.com",
		);
	});

	it("focuses the input when the label is clicked", async () => {
		const user = userEvent.setup();
		render(<TextInput label="Name" />);

		await user.click(screen.getByText("Name"));
		expect(screen.getByLabelText("Name")).toHaveFocus();
	});

	it("is disabled and skipped by Tab when disabled", async () => {
		const user = userEvent.setup();
		render(
			<>
				<TextInput label="Name" disabled />
				<button type="button">Next</button>
			</>,
		);

		expect(screen.getByLabelText("Name")).toBeDisabled();
		await user.tab();
		expect(screen.getByRole("button", { name: "Next" })).toHaveFocus();
	});
});
