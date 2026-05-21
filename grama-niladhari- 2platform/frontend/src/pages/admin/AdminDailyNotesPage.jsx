import React, { useEffect, useState } from "react";
import api from "../../api/axiosClient.js";

function AdminDailyNotesPage() {
	const [notes, setNotes] = useState([]);
	const [filteredNotes, setFilteredNotes] = useState([]);
	const [selectedNote, setSelectedNote] = useState(null);
	const [form, setForm] = useState({ date: "", time: "", note: "" });
	const [isEditing, setIsEditing] = useState(false);
	const [searchDate, setSearchDate] = useState("");
	const [searchText, setSearchText] = useState("");

	const fetchNotes = async () => {
		const res = await api.get("/api/admin/daily-notes");
		setNotes(res.data || []);
		setFilteredNotes(res.data || []);
	};

	useEffect(() => {
		fetchNotes();
	}, []);

	useEffect(() => {
		let filtered = [...notes];
		if (searchDate) filtered = filtered.filter((note) => note.date === searchDate);
		if (searchText) filtered = filtered.filter((note) => (note.note || "").toLowerCase().includes(searchText.toLowerCase()));
		setFilteredNotes(filtered);
	}, [searchDate, searchText, notes]);

	const clearSearch = () => {
		setSearchDate("");
		setSearchText("");
	};

	const handleChange = (e) => {
		setForm({ ...form, [e.target.name]: e.target.value });
	};

	const handleSubmit = async (e) => {
		e.preventDefault();
		if (isEditing && selectedNote) {
			await api.put(`/api/admin/daily-notes/${selectedNote.id}`, form);
		} else {
			await api.post("/api/admin/daily-notes", form);
		}
		setForm({ date: "", time: "", note: "" });
		setIsEditing(false);
		setSelectedNote(null);
		fetchNotes();
	};

	const handleEdit = (note) => {
		setForm({ date: note.date, time: note.time || "", note: note.note });
		setSelectedNote(note);
		setIsEditing(true);
	};

	const handleDelete = async (id) => {
		if (!id) return;
		await api.delete(`/api/admin/daily-notes/${id}`);
		fetchNotes();
	};

	return (
		<div className="p-4 max-w-4xl mx-auto space-y-6">
			<div className="text-center mb-6">
				<div className="text-5xl mb-2">📝</div>
				<h2 className="text-3xl font-bold bg-gradient-to-r from-primary to-secondary text-transparent bg-clip-text">Admin Daily Notes</h2>
				<p className="text-sm opacity-70 mt-2">Record and manage daily administrative notes</p>
			</div>

			<div className="card bg-base-100 shadow-xl p-6">
				<h3 className="font-semibold mb-3 flex items-center gap-2">
					<span>🔍</span> Search Notes
				</h3>
				<div className="grid grid-cols-1 md:grid-cols-3 gap-3">
					<div className="form-control">
						<label className="label">
							<span className="label-text">Search by Date</span>
						</label>
						<input type="date" className="input input-bordered" value={searchDate} onChange={(e) => setSearchDate(e.target.value)} />
					</div>
					<div className="form-control">
						<label className="label">
							<span className="label-text">Search by Text</span>
						</label>
						<input type="text" className="input input-bordered" value={searchText} onChange={(e) => setSearchText(e.target.value)} placeholder="Search in notes..." />
					</div>
					<div className="form-control">
						<label className="label">
							<span className="label-text">&nbsp;</span>
						</label>
						<button type="button" className="btn btn-outline" onClick={clearSearch}>
							Clear Search
						</button>
					</div>
				</div>
				{(searchDate || searchText) && (
					<div className="mt-3 text-sm">
						<span className="badge badge-info">{filteredNotes.length} result(s) found</span>
					</div>
				)}
			</div>

			<form onSubmit={handleSubmit} className="card bg-gradient-to-br from-primary/5 to-secondary/5 shadow-xl p-6">
				<h3 className="font-semibold mb-3 flex items-center gap-2">
					<span>{isEditing ? "✏️" : "➕"}</span>
					{isEditing ? "Edit Note" : "Add New Note"}
				</h3>
				<div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-3">
					<div>
						<label className="block mb-1">📅 Date</label>
						<input type="date" name="date" value={form.date} onChange={handleChange} className="input input-bordered w-full" required />
					</div>
					<div>
						<label className="block mb-1">🕒 Time</label>
						<input type="time" name="time" value={form.time || ""} onChange={handleChange} className="input input-bordered w-full" />
					</div>
				</div>
				<div className="mb-2">
					<label className="block mb-1">📝 Note</label>
					<textarea name="note" value={form.note} onChange={handleChange} className="textarea textarea-bordered w-full" rows={3} required />
				</div>
				<button type="submit" className="btn btn-primary">
					{isEditing ? "Update Note" : "Add Note"}
				</button>
				{isEditing && (
					<button type="button" className="btn btn-ghost ml-2" onClick={() => { setIsEditing(false); setForm({ date: "", time: "", note: "" }); setSelectedNote(null); }}>
						Cancel
					</button>
				)}
			</form>

			<div className="bg-base-100 rounded shadow overflow-x-auto">
				<table className="table table-zebra w-full">
					<thead>
						<tr>
							<th>📅 Date</th>
							<th>🕒 Time</th>
							<th>📝 Note</th>
							<th>⚙️ Actions</th>
						</tr>
					</thead>
					<tbody>
						{filteredNotes.map((note) => (
							<tr key={note.id}>
								<td>{note.date}</td>
								<td>{note.time || "-"}</td>
								<td>{note.note}</td>
								<td>
									<button className="btn btn-sm btn-primary mr-2" onClick={() => handleEdit(note)}>
										Edit
									</button>
									<button className="btn btn-sm btn-error" onClick={() => handleDelete(note.id)}>
										Delete
									</button>
								</td>
							</tr>
						))}
					</tbody>
				</table>
				{filteredNotes.length === 0 && (
					<div className="text-center py-8 text-base-content/50">
						{searchDate || searchText ? "No notes found matching your search." : "No notes available. Add your first note above."}
					</div>
				)}
			</div>
		</div>
	);
}

export default AdminDailyNotesPage;
