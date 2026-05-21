import React, { useEffect, useState } from "react";
import api from "../../api/axiosClient.js";

function AdminAppointmentsPage() {
	const [appointments, setAppointments] = useState([]);
	const [status, setStatus] = useState({});
	const [scheduledDate, setScheduledDate] = useState({});
	const [remarks, setRemarks] = useState({});
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState(null);

	const load = async () => {
		setLoading(true);
		try {
			const res = await api.get("/api/appointments/admin");
			setAppointments(res.data || []);
			setError(null);
		} catch (err) {
			setError(err?.response?.data?.message ?? "Failed to load appointments");
		} finally {
			setLoading(false);
		}
	};

	useEffect(() => {
		load();
	}, []);

	const update = async (id) => {
		const st = status[id];
		if (!st) return;
		try {
			await api.put(`/api/appointments/admin/${id}`, {
				status: st,
				scheduledDate: scheduledDate[id],
				remarks: remarks[id],
			});
			await load();
		} catch (err) {
			alert(err?.response?.data?.message ?? "Failed to update appointment");
		}
	};

	return (
		<div className="space-y-4">
			<div className="rounded-2xl border border-secondary/20 bg-gradient-to-r from-secondary/10 via-primary/10 to-accent/10 p-4 shadow">
				<div className="flex items-center gap-3">
					<span className="text-4xl" aria-hidden>
						📅
					</span>
					<div>
						<p className="text-xs uppercase tracking-[0.2em] text-secondary font-semibold">Admin</p>
						<h2 className="text-2xl font-bold">Appointments</h2>
						<p className="text-sm opacity-70">Confirm, reschedule, and note remarks for citizen bookings.</p>
					</div>
				</div>
			</div>

			<div className="card bg-base-100 shadow">
				<div className="card-body">
					<h2 className="card-title">Appointments</h2>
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
										<th>Preferred Date</th>
										<th>Reason</th>
										<th>Scheduled Date</th>
										<th>Status</th>
										<th>Remarks</th>
										<th>Update</th>
									</tr>
								</thead>
								<tbody>
									{appointments.map((a) => (
										<tr key={a.id}>
											<td>{a.id}</td>
											<td>{a.preferredDate}</td>
											<td className="max-w-xs truncate" title={a.reason}>
												{a.reason || "-"}
											</td>
											<td>{a.scheduledDate ?? "-"}</td>
											<td>{a.status}</td>
											<td>{a.remarks ?? "-"}</td>
											<td>
												<select
													className="select select-xs select-bordered"
													value={status[a.id] ?? ""}
													onChange={(e) => setStatus((prev) => ({ ...prev, [a.id]: e.target.value }))}
												>
													<option value="">Select</option>
													<option value="PENDING">Pending</option>
													<option value="APPROVED">Approved</option>
													<option value="RESCHEDULED">Rescheduled</option>
													<option value="REJECTED">Rejected</option>
												</select>
												<input
													type="date"
													className="input input-xs input-bordered mt-1 w-full"
													value={scheduledDate[a.id] ?? ""}
													onChange={(e) => setScheduledDate((prev) => ({ ...prev, [a.id]: e.target.value }))}
												/>
												<input
													className="input input-xs input-bordered mt-1 w-full"
													placeholder="Remarks"
													value={remarks[a.id] ?? ""}
													onChange={(e) => setRemarks((prev) => ({ ...prev, [a.id]: e.target.value }))}
												/>
												<button className="btn btn-xs btn-primary mt-1" onClick={() => update(a.id)}>
													Save
												</button>
											</td>
										</tr>
									))}
									{appointments.length === 0 && (
										<tr>
											<td colSpan={7}>No appointments.</td>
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

export default AdminAppointmentsPage;
