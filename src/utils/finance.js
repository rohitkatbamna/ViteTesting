// Helpers to compute monthly returns, equity curve and drawdown from a price series

export function monthKey(d) {
	return `${d.getFullYear()}-${(d.getMonth() + 1).toString().padStart(2, "0")}`;
}

export function computeFromPriceSeries(series) {
	console.log(series);
	// series: [{date: Date, price: Number}, ...]
	if (!series || series.length === 0)
		return { equityCurve: null, monthlyByYear: null };
	// compute month-end prices by monthKey
	const byMonth = new Map();

	for (const row of series) {
		const key = monthKey(row.date);
		// keep last price for the month
		byMonth.set(key, row);
	}
	const months = Array.from(byMonth.entries()).sort((a, b) =>
		a[0].localeCompare(b[0])
	);
	const monthData = months.map(([key, r]) => ({
		key,
		date: r.date instanceof Date ? r.date.toISOString().slice(0, 10) : "",
		price: r.price,
	}));

	// compute month-on-month returns
	const monthlyReturns = [];
	for (let i = 0; i < monthData.length; i++) {
		if (i === 0) monthlyReturns.push(null);
		else {
			monthlyReturns.push(monthData[i].price / monthData[i - 1].price - 1);
		}
	}

	// equity curve: assume starting capital 100
	const equity = [];
	let cap = 100;
	equity.push({ date: monthData[0].date, equity: cap, drawdownPct: 0 });
	for (let i = 1; i < monthData.length; i++) {
		cap = cap * (1 + monthlyReturns[i]);
		equity.push({
			date: monthData[i].date,
			equity: Number(cap.toFixed(4)),
			drawdownPct: 0,
		});
	}

	// compute drawdown (peak-to-trough)
	let peak = -Infinity;
	for (const e of equity) {
		if (e.equity > peak) peak = e.equity;
		e.drawdownPct = Number(((e.equity - peak) / peak).toFixed(4));
	}

	// monthlyByYear: map year -> array of 12 month returns (null if missing)
	const mapYear = {};
	for (let i = 0; i < monthData.length; i++) {
		const d = new Date(monthData[i].date);
		const y = d.getFullYear();
		if (!mapYear[y]) mapYear[y] = Array(12).fill(null);
		mapYear[y][d.getMonth()] = monthlyReturns[i];
	}

	return { equityCurve: equity, monthlyByYear: mapYear, equity: equity };
}
