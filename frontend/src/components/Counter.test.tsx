import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect } from "vitest";
import Counter from "./Counter";

describe("Counter", () => {
	it("should increase the counter when clicked", async () => {
		const user = userEvent.setup();

		render(<Counter />);

		expect(screen.getByText("Count: 0")).toBeInTheDocument();

		await user.click(screen.getByRole("button", { name: /increase/i }));

		expect(screen.getByText("Count: 1")).toBeInTheDocument();
	});
});
