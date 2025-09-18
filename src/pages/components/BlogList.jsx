export default function BlogList({ items }) {
	return (
		<div className="grid grid-cols-1 md:grid-cols-3 gap-4">
			{items?.map((b) => (
				<article key={b.id} className="bg-white p-4 rounded-lg shadow-sm">
					<h3 className="font-semibold mb-2">{b.title}</h3>
					<p className="text-sm text-gray-600">{b.excerpt}</p>
					<div className="mt-3 text-right">
						<button className="px-3 py-1 text-sm border rounded">Read</button>
					</div>
				</article>
			))}
		</div>
	);
}
