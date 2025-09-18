import React from "react";
import BlogList from "../components/BlogList";

const sampleBlogs = [
	{
		id: 1,
		title: "Why Diversification Matters",
		excerpt: "Diversification reduces risk — here is how we do it.",
	},
	{
		id: 2,
		title: "Understanding Drawdowns",
		excerpt: "Drawdown is a key metric for risk-aware investors.",
	},
	{
		id: 3,
		title: "Monthly Returns Explained",
		excerpt: "How to read and interpret month-on-month returns.",
	},
];

export default function Home() {
	return (
		<section>
			<h2 className="text-2xl font-bold mb-4">Latest Insights</h2>
			<BlogList items={sampleBlogs} />
		</section>
	);
}
