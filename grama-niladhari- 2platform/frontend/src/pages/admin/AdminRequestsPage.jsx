import React, { useEffect, useState } from "react";
import api from "../../api/axiosClient.js";

function AdminRequestsPage() {
	const [requests, setRequests] = useState([]);
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState(null);
	const [selectedStatus, setSelectedStatus] = useState({});
	const [remarks, setRemarks] = useState({});
	const [certificateFiles, setCertificateFiles] = useState({});

	const load = async () => {
		setLoading(true);
		try {
			const res = await api.get("/api/certificate-requests/admin");
			setRequests(res.data || []);
		} catch (err) {
			setError(err?.response?.data?.message ?? "Failed to load requests");
		} finally {
			setLoading(false);
		}
	};

	useEffect(() => {
		load();
	}, []);

	const updateStatus = async (id) => {
		const status = selectedStatus[id];
		const remark = remarks[id];
		if (!status) return;
		try {
			await api.put(`/api/certificate-requests/admin/${id}/status`, { status, remarks: remark });
			await load();
		} catch (err) {
			alert(err?.response?.data?.message ?? "Failed to update status");
		}
	};

	const uploadCertificate = async (id) => {
		const file = certificateFiles[id];
		if (!file) return;
		const formData = new FormData();
		formData.append("file", file);
		try {
			await api.post(`/api/certificate-requests/admin/${id}/approved-certificate`, formData);
			await load();
		} catch (err) {
			alert(err?.response?.data?.message ?? "Failed to upload certificate");
		}
	};

	const downloadDocument = async (requestId, documentId, name) => {
		const res = await api.get(`/api/certificate-requests/${requestId}/documents/${documentId}`, { responseType: "blob" });
		const url = window.URL.createObjectURL(res.data);
		const a = document.createElement("a");
		a.href = url;
		a.download = name;
		a.click();
		window.URL.revokeObjectURL(url);
	};

	return (
		<div className="space-y-4">
			<div className="rounded-2xl border border-primary/20 bg-gradient-to-r from-primary/10 via-secondary/10 to-accent/10 p-4 shadow">
				<div className="flex items-center gap-3">
					<span className="text-4xl" aria-hidden>
						📋
					</span>
					<div>
						<p className="text-xs uppercase tracking-[0.2em] text-primary font-semibold">Admin</p>
						<h2 className="text-2xl font-bold">Certificate Requests</h2>
						<p className="text-sm opacity-70">Approve, reject, and upload certificates for citizen requests.</p>
					</div>
				</div>
			</div>

			<div className="card bg-base-100 shadow">
				<div className="card-body">
					<h2 className="card-title">All Certificate Requests</h2>
					{loading ? (
						<span className="loading loading-spinner" />
					) : error ? (
						<div className="alert alert-error text-sm">{error}</div>
					) : (
						<div className="overflow-x-auto">
							<table className="table table-sm">
								<thead>
									<tr>
										<th>ID</th>
										<th>Type</th>
										<th>Status</th>
										<th>Remarks</th>
										<th>Documents</th>
										<th>Update</th>
										<th>Approved Certificate</th>
									</tr>
								</thead>
								<tbody>
									{requests.map((r) => (
										<tr key={r.id}>
											<td>{r.id}</td>
											<td>{r.type === "OTHER" ? r.otherTypeDescription ?? "Other" : r.type}</td>
											<td>{r.status}</td>
											<td>{r.remarks ?? "-"}</td>
											<td>
												<ul className="text-xs space-y-1">
													{r.documents.map((d) => (
														<li key={d.id}>
															<button className="link link-primary" onClick={() => downloadDocument(r.id, d.id, d.originalFileName || "document")}>
																{d.originalFileName}
															</button>
														</li>
													))}
													{r.documents.length === 0 && <span>-</span>}
												</ul>
											</td>
											<td>
												<select className="select select-xs select-bordered" value={selectedStatus[r.id] ?? ""} onChange={(e) => setSelectedStatus((prev) => ({ ...prev, [r.id]: e.target.value }))}>
													<option value="">Select</option>
													<option value="PENDING">Pending</option>
													<option value="PROCESSING">Processing</option>
													<option value="APPROVED">Approved</option>
													<option value="REJECTED">Rejected</option>
												</select>
												<input className="input input-xs input-bordered mt-1 w-full" placeholder="Remarks" value={remarks[r.id] ?? ""} onChange={(e) => setRemarks((prev) => ({ ...prev, [r.id]: e.target.value }))} />
												<button className="btn btn-xs btn-primary mt-1" onClick={() => updateStatus(r.id)}>
													Save
												</button>
											</td>
											<td>
												<input type="file" className="file-input file-input-xs file-input-bordered w-full" onChange={(e) => setCertificateFiles((prev) => ({ ...prev, [r.id]: e.target.files?.[0] ?? null }))} />
												<button className="btn btn-xs btn-outline mt-1" onClick={() => uploadCertificate(r.id)}>
													Upload
												</button>
												{r.hasApprovedCertificate && <span className="badge badge-success ml-1">Uploaded</span>}
											</td>
										</tr>
									))}
									{requests.length === 0 && (
										<tr>
											<td colSpan={7}>No requests.</td>
										</tr>
									)}
								</tbody>
							</table>
						</div>
					)}
				</div>
			</div>
		</div>
	);
}

export default AdminRequestsPage;
