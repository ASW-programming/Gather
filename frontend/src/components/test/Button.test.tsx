// @vitest-environment jsdom
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, test, vi } from "vitest";
import Button from "../Button";

test("calls onClick when the button is pressed", async () => {
	const user = userEvent.setup();
	const handleClick = vi.fn();
	render(<Button onClick={handleClick}>Send invite</Button>);

	await user.click(screen.getByRole("button", { name: "Send invite" }));

	expect(handleClick).toHaveBeenCalledTimes(1);
});
