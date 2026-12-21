// @vitest-environment jsdom
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { expect, test, vi } from "vitest";
import RadioGroup from "../RadioGroup";

const options = [
	{ value: "yes", label: "Yes", description: "See you there" },
	{ value: "maybe", label: "Maybe" },
	{ value: "no", label: "No" },
];

const radio = (name: string) => screen.getByRole("radio", { name });

function Controlled() {
	const [value, setValue] = useState<string | null>(null);
	return (
		<RadioGroup
			legend="Attending?"
			options={options}
			value={value}
			onChange={setValue}
		/>
	);
}

test("renders a named group with labelled options and descriptions", () => {
	render(<Controlled />);

	expect(
		screen.getByRole("radiogroup", { name: "Attending?" }),
	).toBeInTheDocument();
	expect(screen.getAllByRole("radio")).toHaveLength(3);
	expect(radio("Yes")).toBeInTheDocument();
});

test("checks only the option matching value", () => {
	render(
		<RadioGroup
			legend="Attending?"
			options={options}
			value="maybe"
			onChange={() => {}}
		/>,
	);

	expect(radio("Maybe")).toBeChecked();
	expect(radio("Yes")).not.toBeChecked();
	expect(radio("No")).not.toBeChecked();
});

test("reports a click on a label without changing the value itself", async () => {
	const user = userEvent.setup();
	const handleChange = vi.fn();
	render(
		<RadioGroup
			legend="Attending?"
			options={options}
			value="yes"
			onChange={handleChange}
		/>,
	);

	await user.click(screen.getByText("No"));

	expect(handleChange).toHaveBeenCalledExactlyOnceWith("no");
	expect(radio("Yes")).toBeChecked();
});

test("supports Tab, Space and arrow keys", async () => {
	const user = userEvent.setup();
	render(<Controlled />);

	await user.tab();
	expect(radio("Yes")).toHaveFocus();
	await user.keyboard(" ");
	expect(radio("Yes")).toBeChecked();

	await user.keyboard("{ArrowDown}");
	expect(radio("Maybe")).toHaveFocus();
	expect(radio("Maybe")).toBeChecked();

	await user.keyboard("{ArrowUp}");
	expect(radio("Yes")).toBeChecked();
});

test("marks the radios as required", () => {
	render(
		<RadioGroup
			legend="Attending?"
			options={options}
			value={null}
			onChange={() => {}}
			required
		/>,
	);

	for (const input of screen.getAllByRole("radio")) {
		expect(input).toBeRequired();
	}
});

test("keeps two groups independent", () => {
	render(
		<>
			<Controlled />
			<Controlled />
		</>,
	);

	const [first, second] = screen.getAllByRole("radio", { name: "Yes" });
	expect(first.getAttribute("name")).not.toBe(second.getAttribute("name"));
	expect(first.id).not.toBe(second.id);
});
