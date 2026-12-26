import { useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router";
import Button from "./Button";
import "./styles/AppHeader.css";

export type NavItem = {
	to: string;
	label: string;
};

type AppHeaderProps = {
	links?: NavItem[];
};

function AppHeader({ links = [] }: AppHeaderProps) {
	const { key } = useLocation();
	const [isOpen, setIsOpen] = useState(false);
	const [previousKey, setPreviousKey] = useState(key);
	const toggleRef = useRef<HTMLButtonElement>(null);

	// Close the menu on any navigation, including the back button.
	if (key !== previousKey) {
		setPreviousKey(key);
		setIsOpen(false);
	}

	return (
		<header className="app-header">
			<Link className="app-header__brand" to="/">
				Gather
			</Link>
			{links.length > 0 && (
				<>
					<Button
						ref={toggleRef}
						className="app-header__toggle"
						aria-expanded={isOpen}
						aria-controls="app-header-nav"
						onClick={() => setIsOpen((open) => !open)}>
						Menu
					</Button>
					<nav
						id="app-header-nav"
						className={`app-header__nav ${isOpen ? "app-header__nav--open" : ""}`.trim()}
						aria-label="Main">
						<ul className="app-header__list">
							{links.map(({ to, label }) => (
								<li key={to}>
									<NavLink
										className="app-header__link"
										to={to}
										end
										onClick={() => setIsOpen(false)}>
										{label}
									</NavLink>
								</li>
							))}
						</ul>
					</nav>
				</>
			)}
		</header>
	);
}

export default AppHeader;
