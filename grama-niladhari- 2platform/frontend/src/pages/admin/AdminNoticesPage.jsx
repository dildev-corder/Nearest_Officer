import React, { useEffect, useState } from "react";
import api from "../../api/axiosClient.js";

function AdminNoticesPage() {
	const [notices, setNotices] = useState([]);
	const [title, setTitle] = useState("");
	const [content, setContent] = useState("");
	const [editingId, setEditingId] = useState(null);
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState(null);

	const load = async () => {
		setLoading(true);
		try {
			const res = await api.get("/api/notices");
			setNotices(res.data || []);
			setError(null);
		} catch (err) {
			setError(err?.response?.data?.message ?? "Failed to load notices");
		} finally {
			setLoading(false);
		}
	};

	useEffect(() => {
		load();
	}, []);

	const resetForm = () => {
		setEditingId(null);
		setTitle("");
		setContent("");
	};

	const submit = async (e) => {
		e.preventDefault();
		try {
			if (editingId) {
				await api.put(`/api/notices/${editingId}`, { title, content });
			} else {
				await api.post("/api/notices", { title, content });
			}
			resetForm();
			await load();
		} catch (err) {
			alert(err?.response?.data?.message ?? "Failed to save notice");
		}
	};

	const edit = (n) => {
		setEditingId(n.id);
		setTitle(n.title);
		setContent(n.content);
	};

	const remove = async (id) => {
		if (!confirm("Delete this notice?")) return;
		try {
			await api.delete(`/api/notices/${id}`);
			await load();
		} catch (err) {
			alert(err?.response?.data?.message ?? "Failed to delete notice");
		}
	};

	return (
		<div className="space-y-6">
			<div className="rounded-2xl border border-success/20 bg-gradient-to-r from-success/10 via-primary/10 to-accent/10 p-4 shadow">
				<div className="flex items-center gap-3">
					<span className="text-4xl" aria-hidden>
						📢
					</span>
					<div>
						<p className="text-xs uppercase tracking-[0.2em] text-success font-semibold">Admin</p>
						<h2 className="text-2xl font-bold">Notices</h2>
						<p className="text-sm opacity-70">Publish and edit community announcements.</p>
					</div>
				</div>
			</div>

			<div className="card bg-base-100 shadow">
				<div className="card-body">
					<h2 className="card-title">{editingId ? "Edit Notice" : "Create Notice"}</h2>
					<form onSubmit={submit} className="space-y-3">
						<div>
							<label className="label">
								<span className="label-text">Title</span>
							</label>
							<input className="input input-bordered w-full" value={title} onChange={(e) => setTitle(e.target.value)} required />
						</div>
						<div>
							<label className="label">
								<span className="label-text">Content</span>
							</label>
							<textarea className="textarea textarea-bordered w-full" value={content} onChange={(e) => setContent(e.target.value)} required />
						</div>
						<div className="flex justify-end gap-2">
							{editingId && (
								<button type="button" className="btn" onClick={resetForm}>
									Cancel
								</button>
							)}
							<button className="btn btn-primary" type="submit">
								Save
							</button>
						</div>
					</form>
				</div>
			</div>

			<div className="card bg-base-100 shadow">
				<div className="card-body">
					<h2 className="card-title">Existing Notices</h2>
					{loading ? (
						<span className="loading loading-spinner" />
					) : error ? (
						<div className="alert alert-error text-sm">{error}</div>
					) : (
						<div className="space-y-3">
							{notices.map((n) => (
								<div key={n.id} className="border border-base-200 rounded p-3">
									<div className="flex justify-between items-start">
										<div>
											<div className="font-semibold">{n.title}</div>
											<div className="text-xs text-base-content/60">{new Date(n.createdAt).toLocaleString()}</div>
											<p className="text-sm whitespace-pre-wrap mt-1">{n.content}</p>
										</div>
										<div className="flex flex-col gap-1">
											<button className="btn btn-xs" onClick={() => edit(n)}>
												Edit
											</button>
											<button className="btn btn-xs btn-error" onClick={() => remove(n.id)}>
												Delete
											</button>
										</div>
									</div>
								</div>
							))}
							{notices.length === 0 && <p>No notices.</p>}
						</div>
					)}
				</div>
			</div>
		</div>
	);
}

export default AdminNoticesPage;
