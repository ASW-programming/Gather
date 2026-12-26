import "./App.css";
import AppHeader from "./components/AppHeader";
import { Route, Routes } from "react-router";

function App() {
	const navLinks = [
		{ to: "/", label: "Home" },
		{ to: "/events", label: "Events" },
		{ to: "/events/new", label: "Create event" },
	];

	return (
		<>
			<AppHeader links={navLinks} />
			<main id="main-content" tabIndex={-1}>
				<Routes>
					<Route path="/" element={<h1>Home</h1>} />
					<Route path="/events" element={<h1>Events</h1>} />
					<Route path="/events/new" element={<h1>Create event</h1>} />
					<Route path="*" element={<h1>Page not found</h1>} />
				</Routes>
			</main>
		</>
	);
}

export default App;
