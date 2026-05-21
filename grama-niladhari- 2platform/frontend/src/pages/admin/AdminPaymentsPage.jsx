import React, { useEffect, useState } from "react";
import api from "../../api/axiosClient";

const AdminPaymentsPage = () => {
	const [items, setItems] = useState([]);
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState(null);

	const load = async () => {
		setLoading(true);
		setError(null);
		try {
			const res = await api.get("/api/payment-proofs/admin");
			setItems(res.data || []);
		} catch (e) {
			setError(e?.response?.data?.message || e?.message || "Failed to load");
		} finally {
			setLoading(false);
		}
	};

	useEffect(() => {
		load();
	}, []);

	const updateStatus = async (id, status) => {
		const adminRemarks = status === "REJECTED" ? prompt("Enter rejection reason (optional):") || "" : "";
		try {
			await api.put(`/api/payment-proofs/admin/${id}`, { status, adminRemarks });
			await load();
		} catch (e) {
			alert(e?.response?.data?.message || e?.message || "Failed to update status");
		}
	};

	const download = async (id, fileName) => {
		try {
			const res = await api.get(`/api/payment-proofs/${id}/file`, { responseType: "blob" });
			const blob = new Blob([res.data]);
			const url = window.URL.createObjectURL(blob);
			const a = document.createElement("a");
			a.href = url;
			a.download = fileName || `payment-proof-${id}`;
			document.body.appendChild(a);
			a.click();
			a.remove();
			window.URL.revokeObjectURL(url);
		} catch (e) {
			alert(e?.response?.data?.message || e?.message || "Failed to download file");
		}
	};

	return (
		<div className="space-y-4">
			<div className="flex items-center gap-2">
				<span className="text-3xl">💳</span>
				<h2 className="text-2xl font-bold">Payment Proofs</h2>
			</div>
			{error && (
				<div className="alert alert-error text-sm">
					<span>⚠️ {error}</span>
				</div>
			)}
			{loading && (
				<div className="alert alert-info text-sm">
					<span>Loading...</span>
				</div>
			)}

			<div className="overflow-x-auto">
				<table className="table table-zebra w-full">
					<thead>
						<tr>
							<th>ID</th>
							<th>Reference</th>
							<th>Description</th>
							<th>File</th>
							<th>Status</th>
							<th>Created</th>
							<th>Actions</th>
						</tr>
					</thead>
					<tbody>
						{items.map((p) => (
							<tr key={p.id}>
								<td>{p.id}</td>
								<td className="font-mono text-xs">{p.transactionReference}</td>
								<td className="text-sm">{p.description}</td>
								<td>
									{p.originalFileName ? (
										<button className="btn btn-xs" onClick={() => download(p.id, p.originalFileName)}>
											⬇️ {p.originalFileName}
										</button>
									) : (
										<span className="text-xs opacity-60">(no file)</span>
									)}
								</td>
								<td>
									{p.status === "PENDING" && <span className="badge badge-warning">Pending</span>}
									{p.status === "VERIFIED" && <span className="badge badge-success">Verified</span>}
									{p.status === "REJECTED" && <span className="badge badge-error">Rejected</span>}
								</td>
								<td className="text-xs">{new Date(p.createdAt).toLocaleString()}</td>
								<td className="flex gap-2">
									<button
										className="btn btn-xs btn-success"
										onClick={() => updateStatus(p.id, "VERIFIED")}
										disabled={p.status !== "PENDING"}
									>
										✅ Approve
									</button>
									<button
										className="btn btn-xs btn-error"
										onClick={() => updateStatus(p.id, "REJECTED")}
										disabled={p.status !== "PENDING"}
									>
										❌ Reject
									</button>
								</td>
							</tr>
						))}
						{items.length === 0 && !loading && (
							<tr>
								<td colSpan={7} className="text-center text-sm opacity-60 py-6">
									No payment proofs yet.
								</td>
							</tr>
						)}
					</tbody>
				</table>
			</div>
		</div>
	);
};

export default AdminPaymentsPage;
