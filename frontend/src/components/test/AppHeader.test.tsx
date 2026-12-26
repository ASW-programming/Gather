// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, useNavigate } from "react-router";
import { afterEach, describe, expect, test } from "vitest";
import AppHeader, { type NavItem } from "../AppHeader";

afterEach(cleanup);

const links: NavItem[] = [
	{ to: "/", label: "Home" },
	{ to: "/events", label: "Events" },
	{ to: "/events/new", label: "Create event" },
];

// Stands in for the browser's back button.
function BackButton() {
	const navigate = useNavigate();
	return <button onClick={() => navigate(-1)}>Back</button>;
}

function renderHeader({
	items = links,
	history = ["/"],
}: { items?: NavItem[]; history?: string[] } = {}) {
	render(
		<MemoryRouter initialEntries={history}>
			<AppHeader links={items} />
			<BackButton />
		</MemoryRouter>,
	);
	return userEvent.setup();
}

// `hidden: true` keeps the queries working if a stylesheet hides the menu.
const getLink = (name: string) =>
	screen.getByRole("link", { name, hidden: true });
const getToggle = () =>
	screen.getByRole("button", { name: "Menu", hidden: true });

describe("AppHeader", () => {
	test("shows only the brand when no links are given", () => {
		render(
			<MemoryRouter>
				<AppHeader />
			</MemoryRouter>,
		);

		expect(getLink("Gather")).toHaveAttribute("href", "/");
		expect(screen.queryByRole("navigation", { hidden: true })).toBeNull();
		expect(screen.queryByRole("button", { hidden: true })).toBeNull();
	});

	test("renders the given links in a navigation landmark", () => {
		renderHeader();

		const nav = screen.getByRole("navigation", { hidden: true });
		expect(nav).toHaveAttribute("aria-label", "Main");
		for (const { to, label } of links) {
			expect(getLink(label)).toHaveAttribute("href", to);
		}
	});

	test("marks only the current page", () => {
		renderHeader({ history: ["/events/new"] });

		expect(getLink("Create event")).toHaveAttribute("aria-current", "page");
		expect(getLink("Events")).not.toHaveAttribute("aria-current");
		expect(getLink("Home")).not.toHaveAttribute("aria-current");
	});

	test("opens and closes the menu with the Menu button", async () => {
		const user = renderHeader();

		expect(getToggle()).toHaveAttribute("aria-expanded", "false");
		await user.click(getToggle());
		expect(getToggle()).toHaveAttribute("aria-expanded", "true");
		await user.click(getToggle());
		expect(getToggle()).toHaveAttribute("aria-expanded", "false");
	});

	test("closes the menu when a link is chosen", async () => {
		const user = renderHeader();

		await user.click(getToggle());
		await user.click(getLink("Events"));

		expect(getToggle()).toHaveAttribute("aria-expanded", "false");
		expect(getLink("Events")).toHaveAttribute("aria-current", "page");
	});

	test("closes the menu when navigating back", async () => {
		const user = renderHeader({ history: ["/", "/events"] });

		await user.click(getToggle());
		await user.click(screen.getByRole("button", { name: "Back" }));

		expect(getToggle()).toHaveAttribute("aria-expanded", "false");
		expect(getLink("Home")).toHaveAttribute("aria-current", "page");
	});

	test("can be used with the keyboard", async () => {
		const user = renderHeader();

		await user.tab();
		expect(getLink("Gather")).toHaveFocus();
		await user.tab();
		expect(getToggle()).toHaveFocus();
		await user.keyboard("{Enter}");
		await user.tab();
		expect(getLink("Home")).toHaveFocus();
		await user.tab();
		await user.keyboard("{Enter}");

		expect(getLink("Events")).toHaveAttribute("aria-current", "page");
	});
});
