// @vitest-environment jsdom
import { createRef } from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, test, vi } from "vitest";
import TextArea from "../TextArea";

test("associates the label with the textarea", () => {
	render(<TextArea label="Message" />);

	expect(screen.getByLabelText("Message").tagName).toBe("TEXTAREA");
});

test("calls onChange when the user types", async () => {
	const user = userEvent.setup();
	const handleChange = vi.fn();
	render(<TextArea label="Message" onChange={handleChange} />);

	await user.type(screen.getByRole("textbox", { name: "Message" }), "Hi");

	expect(handleChange).toHaveBeenCalledTimes(2);
});

test("forwards the ref, id, className and native attributes", () => {
	const ref = createRef<HTMLTextAreaElement>();
	const { container } = render(
		<TextArea
			label="Message"
			id="invite-message"
			className="custom"
			ref={ref}
			rows={6}
			disabled
		/>,
	);

	expect(ref.current).toBeInstanceOf(HTMLTextAreaElement);
	expect(ref.current).toHaveAttribute("id", "invite-message");
	expect(ref.current).toHaveAttribute("rows", "6");
	expect(ref.current).toBeDisabled();
	expect(container.firstElementChild).toHaveClass("custom");
});
