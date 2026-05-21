import React, { useEffect, useState } from "react";
import api from "../../api/axiosClient.js";

const landCategories = [
	"GOVERNMENT_LAND",
	"FOREST_LAND",
	"PRIVATE_LAND",
	"AGRICULTURE_LAND",
	"OTHER",
];

function AdminLandsPage() {
	const [lands, setLands] = useState([]);
	const [members, setMembers] = useState([]);
	const [selectedLand, setSelectedLand] = useState(null);
	const [form, setForm] = useState({ name: "", area: 0, category: "PRIVATE_LAND" });
	const [isEditing, setIsEditing] = useState(false);
	const [selectedMemberId, setSelectedMemberId] = useState(null);

	const fetchLands = async () => {
		try {
			const res = await api.get("/api/admin/lands");
			const data = res.data;
			const list = Array.isArray(data) ? data : Array.isArray(data?.content) ? data.content : [];
			setLands(list);
		} catch {
			setLands([]);
		}
	};

	const fetchMembers = async () => {
		try {
			const res = await api.get("/api/admin/members");
			const data = res.data;
			const list = Array.isArray(data) ? data : Array.isArray(data?.content) ? data.content : [];
			setMembers(list);
		} catch {
			setMembers([]);
		}
	};

	useEffect(() => {
		fetchLands();
		fetchMembers();
	}, []);

	const handleChange = (e) => {
		const { name, value } = e.target;
		setForm({ ...form, [name]: name === "area" ? parseFloat(value) : value });
	};

	const handleSubmit = async (e) => {
		e.preventDefault();
		const payload = {
			name: form.name,
			area: form.area,
			category: form.category,
			memberId: selectedMemberId,
		};

		if (isEditing && selectedLand) {
			await api.put(`/api/admin/lands/${selectedLand.id}`, payload);
		} else {
			await api.post("/api/admin/lands", payload);
		}
		setForm({ name: "", area: 0, category: "PRIVATE_LAND" });
		setIsEditing(false);
		setSelectedLand(null);
		setSelectedMemberId(null);
		fetchLands();
	};

	const handleEdit = (land) => {
		setForm({ name: land.name, area: land.area, category: land.category ?? "PRIVATE_LAND" });
		setSelectedLand(land);
		setIsEditing(true);
		setSelectedMemberId(land.member?.id || null);
	};

	const handleDelete = async (id) => {
		if (!id) return;
		if (confirm("Are you sure you want to delete this land record?")) {
			await api.delete(`/api/admin/lands/${id}`);
			fetchLands();
		}
	};

	const handleCancel = () => {
		setIsEditing(false);
		setForm({ name: "", area: 0, category: "PRIVATE_LAND" });
		setSelectedLand(null);
		setSelectedMemberId(null);
	};

	return (
		<div className="space-y-6">
			<div className="text-center mb-6">
				<div className="text-5xl mb-2">🏞️</div>
				<h2 className="text-3xl font-bold bg-gradient-to-r from-primary to-secondary text-transparent bg-clip-text">Land Management</h2>
				<p className="text-sm opacity-70 mt-2">Track and manage land records and ownership</p>
			</div>

			<form onSubmit={handleSubmit} className="card bg-gradient-to-br from-primary/5 to-secondary/5 shadow-xl p-6">
				<h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
					<span>{isEditing ? "✏️" : "➕"}</span>
					{isEditing ? "Edit Land Record" : "Add New Land Record"}
				</h3>

				<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
					<div className="form-control">
						<label className="label">
							<span className="label-text">Land Name/Location</span>
						</label>
						<input type="text" name="name" value={form.name} onChange={handleChange} className="input input-bordered" placeholder="e.g., Block A, Plot 123" required />
					</div>

					<div className="form-control">
						<label className="label">
							<span className="label-text">Area (in perches)</span>
						</label>
						<input type="number" step="0.01" name="area" value={form.area} onChange={handleChange} className="input input-bordered" required />
					</div>

					<div className="form-control">
						<label className="label">
							<span className="label-text">Category</span>
						</label>
						<select name="category" value={form.category} onChange={handleChange} className="select select-bordered" required>
							{landCategories.map((cat) => (
								<option key={cat} value={cat}>
									{cat.replace(/_/g, " ")}
								</option>
							))}
						</select>
					</div>

					<div className="form-control">
						<label className="label">
							<span className="label-text">Owner (Optional)</span>
						</label>
						<select value={selectedMemberId || ""} onChange={(e) => setSelectedMemberId(e.target.value ? parseInt(e.target.value) : null)} className="select select-bordered">
							<option value="">No Owner</option>
							{Array.isArray(members) && members.map((member) => (
								<option key={member.id} value={member.id}>
									{member.name} ({member.nic})
								</option>
							))}
						</select>
					</div>
				</div>

				<div className="mt-4 flex gap-2">
					<button type="submit" className="btn btn-primary">
						{isEditing ? "Update Land" : "Add Land"}
					</button>
					{isEditing && (
						<button type="button" className="btn btn-ghost" onClick={handleCancel}>
							Cancel
						</button>
					)}
				</div>
			</form>

			<div className="card bg-base-100 shadow-xl overflow-x-auto">
				<table className="table table-zebra w-full">
					<thead className="bg-base-200">
						<tr>
							<th>
								<span className="flex items-center gap-1">🏷️ ID</span>
							</th>
							<th>
								<span className="flex items-center gap-1">📍 Name/Location</span>
							</th>
							<th>
								<span className="flex items-center gap-1">📏 Area (perches)</span>
							</th>
							<th>
								<span className="flex items-center gap-1">🏷️ Category</span>
							</th>
							<th>
								<span className="flex items-center gap-1">👤 Owner</span>
							</th>
							<th>Actions</th>
						</tr>
					</thead>
					<tbody>
						{lands.map((land) => (
							<tr key={land.id} className="hover:bg-primary/5">
								<td>{land.id}</td>
								<td className="font-semibold">{land.name}</td>
								<td>{land.area}</td>
								<td>
									<span className="badge badge-outline">{land.category ? land.category.replace(/_/g, " ") : "N/A"}</span>
								</td>
								<td>{land.member?.name || "N/A"}</td>
								<td>
									<div className="flex gap-2">
										<button className="btn btn-sm btn-primary" onClick={() => handleEdit(land)}>
											Edit
										</button>
										<button className="btn btn-sm btn-error" onClick={() => handleDelete(land.id)}>
											Delete
										</button>
									</div>
								</td>
							</tr>
						))}
					</tbody>
				</table>
				{lands.length === 0 && (
					<div className="text-center py-16">
						<div className="text-6xl mb-4">🌾</div>
						<p className="text-lg font-semibold text-base-content/70">No land records yet</p>
						<p className="text-sm text-base-content/50 mt-2">Add your first land record using the form above</p>
					</div>
				)}
			</div>
		</div>
	);
}

export default AdminLandsPage;
