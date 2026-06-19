import { useEffect, useState } from "react";
import api from "./api/api";

function App() {
	const [url, setUrl] = useState("");
	const [urls, setUrls] = useState([]);

	const fetchUrls = async () => {
		const res = await api.get("/urls");

		setUrls(res.data);
	};

	const handleSubmit = async (e) => {
		e.preventDefault();

		await api.post("/urls", {
			url,
		});

		setUrl("");

		fetchUrls();
	};

	useEffect(() => {
		fetchUrls();

		const interval = setInterval(fetchUrls, 30000);

		return () => clearInterval(interval);
	}, []);

	return (
		<div style={{ padding: "20px" }}>
			<h1>Uptime Monitor</h1>

			<form onSubmit={handleSubmit}>
				<input
					value={url}
					onChange={(e) => setUrl(e.target.value)}
					placeholder="https://example.com"
				/>

				<button>Add URL</button>
			</form>

			<table>
				<thead>
					<tr className="p-5 text-center">
						<th>URL</th>
						<th>Status</th>
						<th>Response Time</th>
						<th className="pl-5">Last Checked</th>
					</tr>
				</thead>

				<tbody>
					{urls.map((item) => (
						<tr key={item._id}>
							<td>{item.url}</td>
							<td>{item.currentStatus}</td>
							<td className="pr-5">{item.lastResponseTime} ms</td>
							<td className="pl-5">
								{item.lastChecked
									? new Date(item.lastChecked).toLocaleString()
									: "-"}
							</td>
						</tr>
					))}
				</tbody>
			</table>


		</div>
	);
}

export default App;