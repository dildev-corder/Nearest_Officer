import React, { useEffect, useState } from "react";
import api from "../../api/axiosClient.js";

function AdminPublicInstitutionsPage() {
	const [institutions, setInstitutions] = useState([]);
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState(null);
	const [showForm, setShowForm] = useState(false);
	const [editingId, setEditingId] = useState(null);
	const [formData, setFormData] = useState({ name: "", type: "", address: "", contactNumber: "", description: "" });

	useEffect(() => {
		loadInstitutions();
	}, []);

	const loadInstitutions = async () => {
		setLoading(true);
		try {
			const res = await api.get("/api/admin/public-institutions");
			setInstitutions(res.data || []);
			setError(null);
		} catch (err) {
			setError(err?.response?.data?.message ?? "Failed to load institutions");
		} finally {
			setLoading(false);
		}
	};

	const handleSubmit = async (e) => {
		e.preventDefault();
		try {
			if (editingId) {
				await api.put(`/api/admin/public-institutions/${editingId}`, formData);
			} else {
				await api.post("/api/admin/public-institutions", formData);
			}
			await loadInstitutions();
			resetForm();
		} catch (err) {
			setError(err?.response?.data?.message ?? "Failed to save institution");
		}
	};

	const handleEdit = (institution) => {
		setEditingId(institution.id);
		setFormData(institution);
		setShowForm(true);
	};

	const handleDelete = async (id) => {
		if (!confirm("Are you sure you want to delete this institution?")) return;
		try {
			await api.delete(`/api/admin/public-institutions/${id}`);
			await loadInstitutions();
		} catch (err) {
			setError(err?.response?.data?.message ?? "Failed to delete institution");
		}
	};

	const resetForm = () => {
		setFormData({ name: "", type: "", address: "", contactNumber: "", description: "" });
		setEditingId(null);
		setShowForm(false);
	};

	const institutionTypes = [
		"School",
		"Hospital",
		"Police Station",
		"Post Office",
		"Bank",
		"Temple",
		"Church",
		"Mosque",
		"Community Center",
		"Library",
		"Other",
	];

	if (loading && institutions.length === 0) {
		return (
			<div className="flex justify-center items-center min-h-[400px]">
				<span className="loading loading-spinner loading-lg" />
			</div>
		);
	}

	return (
		<div className="space-y-6">
			<div className="flex justify-between items-center">
				<h1 className="text-3xl font-bold">Public Institutions</h1>
				<button className="btn btn-primary" onClick={() => setShowForm(!showForm)}>
					{showForm ? "Cancel" : "+ Add Institution"}
				</button>
			</div>

			{error && <div className="alert alert-error">{error}</div>}

			{showForm && (
				<div className="card bg-base-100 shadow-xl">
					<div className="card-body">
						<h2 className="card-title">{editingId ? "Edit Institution" : "Add New Institution"}</h2>
						<form onSubmit={handleSubmit} className="space-y-4">
							<div className="grid md:grid-cols-2 gap-4">
								<div className="form-control">
									<label className="label">
										<span className="label-text">Institution Name *</span>
									</label>
									<input type="text" className="input input-bordered" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} required />
								</div>

								<div className="form-control">
									<label className="label">
										<span className="label-text">Type *</span>
									</label>
									<select className="select select-bordered" value={formData.type} onChange={(e) => setFormData({ ...formData, type: e.target.value })} required>
										<option value="">Select type</option>
										{institutionTypes.map((type) => (
											<option key={type} value={type}>
												{type}
											</option>
										))}
									</select>
								</div>

								<div className="form-control">
									<label className="label">
										<span className="label-text">Address *</span>
									</label>
									<input type="text" className="input input-bordered" value={formData.address} onChange={(e) => setFormData({ ...formData, address: e.target.value })} required />
								</div>

								<div className="form-control">
									<label className="label">
										<span className="label-text">Contact Number *</span>
									</label>
									<input type="text" className="input input-bordered" value={formData.contactNumber} onChange={(e) => setFormData({ ...formData, contactNumber: e.target.value })} required />
								</div>
							</div>

							<div className="form-control">
								<label className="label">
									<span className="label-text">Description</span>
								</label>
								<textarea className="textarea textarea-bordered h-24" value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} />
							</div>

							<div className="flex gap-2 justify-end">
								<button type="button" className="btn" onClick={resetForm}>
									Cancel
								</button>
								<button type="submit" className="btn btn-primary">
									{editingId ? "Update" : "Create"}
								</button>
							</div>
						</form>
					</div>
				</div>
			)}

			<div className="card bg-base-100 shadow-xl">
				<div className="card-body">
					{institutions.length === 0 ? (
						<div className="text-center py-8 text-base-content/60">No public institutions registered yet. Add one to get started.</div>
					) : (
						<div className="overflow-x-auto">
							<table className="table table-zebra">
								<thead>
									<tr>
										<th>Name</th>
										<th>Type</th>
										<th>Address</th>
										<th>Contact</th>
										<th>Actions</th>
									</tr>
								</thead>
								<tbody>
									{institutions.map((institution) => (
										<tr key={institution.id}>
											<td className="font-semibold">{institution.name}</td>
											<td>
												<span className="badge badge-ghost">{institution.type}</span>
											</td>
											<td>{institution.address || "N/A"}</td>
											<td>{institution.contactNumber || "N/A"}</td>
											<td>
												<div className="flex gap-2">
													<button className="btn btn-sm btn-ghost" onClick={() => handleEdit(institution)}>
														Edit
													</button>
													<button className="btn btn-sm btn-ghost text-error" onClick={() => handleDelete(institution.id)}>
														Delete
													</button>
												</div>
											</td>
										</tr>
									))}
								</tbody>
							</table>
						</div>
					)}
				</div>
			</div>
		</div>
	);
}

export default AdminPublicInstitutionsPage;
