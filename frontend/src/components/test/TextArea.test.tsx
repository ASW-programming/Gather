// @vitest-environment jsdom
import { createRef } from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, test, vi } from "vitest";
import TextArea from "../TextArea";

describe("TextArea", () => {
	test("associates the label with the textarea", () => {
		render(<TextArea label="Message" />);

		const field = screen.getByLabelText("Message");

		expect(field.tagName).toBe("TEXTAREA");
		expect(screen.getByRole("textbox", { name: "Message" })).toBe(field);
	});

	test("defaults to 4 rows and accepts a custom row count", () => {
		const { rerender } = render(<TextArea label="Message" />);
		expect(screen.getByRole("textbox")).toHaveAttribute("rows", "4");

		rerender(<TextArea label="Message" rows={8} />);
		expect(screen.getByRole("textbox")).toHaveAttribute("rows", "8");
	});

	test("describes the field with help text", () => {
		render(
			<TextArea label="Message" helpText="Tell guests what to expect." />,
		);

		expect(screen.getByRole("textbox")).toHaveAccessibleDescription(
			"Tell guests what to expect.",
		);
		expect(screen.getByRole("textbox")).not.toHaveAttribute("aria-invalid");
		expect(screen.queryByRole("alert")).not.toBeInTheDocument();
	});

	test("shows the error instead of help text and marks the field invalid", () => {
		render(
			<TextArea
				label="Message"
				helpText="Tell guests what to expect."
				error="A message is required."
			/>,
		);

		const field = screen.getByRole("textbox");

		expect(field).toHaveAttribute("aria-invalid", "true");
		expect(screen.getByRole("alert")).toHaveTextContent(
			"A message is required.",
		);
		expect(field).toHaveAccessibleDescription("A message is required.");
		expect(
			screen.queryByText("Tell guests what to expect."),
		).not.toBeInTheDocument();
	});

	test("keeps a consumer-provided aria-describedby", () => {
		render(
			<>
				<p id="extra">Extra context</p>
				<TextArea
					label="Message"
					helpText="Help"
					aria-describedby="extra"
				/>
			</>,
		);

		expect(screen.getByRole("textbox")).toHaveAccessibleDescription(
			"Extra context Help",
		);
	});

	test("marks required fields without adding the asterisk to the name", () => {
		render(<TextArea label="Message" required />);

		const field = screen.getByRole("textbox", { name: "Message" });

		expect(field).toBeRequired();
	});

	test("calls onChange and forwards the ref, id, className and disabled", async () => {
		const user = userEvent.setup();
		const handleChange = vi.fn();
		const ref = createRef<HTMLTextAreaElement>();
		const { container, rerender } = render(
			<TextArea
				label="Message"
				id="invite-message"
				className="custom"
				ref={ref}
				onChange={handleChange}
			/>,
		);

		await user.type(screen.getByRole("textbox"), "Hi");

		expect(handleChange).toHaveBeenCalledTimes(2);
		expect(ref.current).toBeInstanceOf(HTMLTextAreaElement);
		expect(screen.getByRole("textbox")).toHaveAttribute(
			"id",
			"invite-message",
		);
		expect(container.firstElementChild).toHaveClass("custom");

		rerender(<TextArea label="Message" disabled />);
		expect(screen.getByRole("textbox")).toBeDisabled();
	});
});
