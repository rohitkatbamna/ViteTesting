import React, { useState } from "react";
import UploadAndParse from "../components/UploadAndParse";
import {
	LineChart,
	Line,
	XAxis,
	YAxis,
	Tooltip,
	CartesianGrid,
	Area,
	AreaChart,
} from "recharts";

export default function Portfolio() {
	const [data, setData] = useState(null);
	const [monthlyByYear, setMonthlyByYear] = useState(null);
	function decideChartWidth() {
		return window.innerWidth < 700
			? window.innerWidth - 80
			: window.innerWidth - 1050;
	}
	return (
		<section>
			<h2 className="text-2xl font-bold mb-4">Portfolio Statistics</h2>
			<UploadAndParse
				onData={(parsed) => {
					setData(parsed.equityCurve);
					setMonthlyByYear(parsed.monthlyByYear);
				}}
			/>

			{data && (
				<div className="mt-6 flex flex-col gap-6">
					<div className="bg-white p-4 rounded shadow-sm">
						<h3 className="font-semibold mb-3">Equity Curve</h3>
						<LineChart width={decideChartWidth()} height={300} data={data}>
							<CartesianGrid strokeDasharray="3 3" />
							<XAxis dataKey="date" />
							<YAxis />
							<Tooltip />
							<Line
								type="monotone"
								dataKey="equity"
								stroke="#8884d8"
								dot={false}
							/>
						</LineChart>
					</div>
					<div className="bg-white p-4 rounded shadow-sm">
						<h3 className="font-semibold mb-3">Drawdown</h3>
						<AreaChart width={decideChartWidth()} height={300} data={data}>
							<CartesianGrid strokeDasharray="3 3" />
							<XAxis dataKey="date" />
							<YAxis />
							<Tooltip />
							<Area type="monotone" dataKey="drawdownPct" fillOpacity={0.2} />
						</AreaChart>
					</div>
				</div>
			)}
			{monthlyByYear && (
				<div className="mt-6 bg-white p-4 rounded shadow-sm">
					<h3 className="font-semibold mb-3">Month-on-month Returns by Year</h3>
					<div className="overflow-auto">
						{Object.keys(monthlyByYear).map((year) => (
							<div key={year} className="mb-4">
								<h4 className="font-medium">{year}</h4>
								<div className="grid grid-cols-6 gap-2 text-sm mt-2 lg:grid-cols-12 sm:grid-cols-4 xs:grid-cols-3">
									{monthlyByYear[year].map((m, i) => (
										<div key={i} className="p-2 border rounded text-center">
											{m === null ? "-" : (m * 100).toFixed(2) + "%"}
										</div>
									))}
								</div>
							</div>
						))}
					</div>
				</div>
			)}
		</section>
	);
}
