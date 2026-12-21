// @vitest-environment jsdom
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, test } from "vitest";
import Checkbox from "../Checkbox";

test("toggles when the label is clicked", async () => {
	const user = userEvent.setup();
	render(<Checkbox label="Allow plus one" />);

	await user.click(screen.getByText("Allow plus one"));

	expect(
		screen.getByRole("checkbox", { name: "Allow plus one" }),
	).toBeChecked();
});

test("can be focused with Tab and toggled with Space", async () => {
	const user = userEvent.setup();
	render(<Checkbox label="Allow plus one" />);

	await user.tab();
	await user.keyboard(" ");

	expect(screen.getByRole("checkbox")).toHaveFocus();
	expect(screen.getByRole("checkbox")).toBeChecked();
});
