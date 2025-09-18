import React from "react";
import { Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import Portfolio from "./pages/Portfolio";

export default function App() {
	return (
		<div className="min-h-screen bg-gray-50 text-gray-800">
			<header className="bg-white shadow-sm">
				<div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
					<h1 className="text-xl font-semibold">QodeInvest - Portfolio</h1>
					<nav className="space-x-4">
						<Link to="/" className="text-sm hover:underline">
							Home
						</Link>
						<Link to="/portfolio" className="text-sm hover:underline">
							Portfolio
						</Link>
					</nav>
				</div>
			</header>
			<main className="max-w-6xl mx-auto p-4">
				<Routes>
					<Route path="/" element={<Home />} />
					<Route path="/portfolio" element={<Portfolio />} />
				</Routes>
			</main>
		</div>
	);
}
