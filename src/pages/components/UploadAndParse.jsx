import * as XLSX from "xlsx";
import { computeFromPriceSeries } from "../../utils/finance";

export default function UploadAndParse({ onData }) {
	async function handleFile(e) {
		const f = e.target.files[0];
		if (!f) return;
		const data = await f.arrayBuffer();
		const wb = XLSX.read(data);
		const sheetName = wb.SheetNames[0];
		const ws = wb.Sheets[sheetName];

		// Get raw rows
		const json = XLSX.utils.sheet_to_json(ws, { header: 1 }); // get rows as arrays

		// Find the header row (contains "NAV Date")
		const headerIndex = json.findIndex((row) => row.includes("NAV Date"));
		const dataRows = json.slice(headerIndex + 1);

		// Convert to {date, price}
		const parsed = dataRows
			.filter((r) => r[0] && r[1]) // keep only rows with values
			.map((r) => {
				// Parse date in DD-MM-YYYY format
				const [day, month, year] = r[0].split("-");
				const parsedDate = new Date(`${year}-${month}-${day}`);
				return {
					date: parsedDate,
					price: Math.round(Number(r[1]) * 100) / 100,
				};
			})
			.filter((r) => !Number.isNaN(r.price));

		parsed.sort((a, b) => a.date - b.date);
		const computed = computeFromPriceSeries(parsed);
		onData(computed);
	}

	function loadSample() {
		// built-in sample (monthly prices)
		const sample = [
			{ date: new Date("2020-01-31"), price: 100 },
			{ date: new Date("2020-02-29"), price: 102 },
			{ date: new Date("2020-03-31"), price: 95 },
			{ date: new Date("2020-04-30"), price: 98 },
			{ date: new Date("2020-05-31"), price: 105 },
			{ date: new Date("2020-06-30"), price: 110 },
			{ date: new Date("2021-01-31"), price: 120 },
			{ date: new Date("2021-02-28"), price: 118 },
			{ date: new Date("2021-03-31"), price: 125 },
		];
		const computed = computeFromPriceSeries(sample);
		onData(computed);
	}

	return (
		<div className="bg-white p-4 rounded shadow-sm flex items-center gap-4">
			<div>
				<label className="flex items-center gap-2">
					<span className="text-sm">Upload NAV Excel:</span>
					<input type="file" accept=".xlsx,.xls" onChange={handleFile} />
				</label>
				<p className="text-xs text-gray-500 mt-2">
					The parser is adapted for your provided NAV report (columns: NAV Date,
					NAV Rs).
				</p>
			</div>
			<button
				onClick={loadSample}
				className="ml-4 px-3 py-1 border rounded text-sm"
			>
				Load sample
			</button>
		</div>
	);
}
