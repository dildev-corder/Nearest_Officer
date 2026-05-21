import React, { useEffect, useState } from "react";
import api from "../../api/axiosClient.js";

function AdminHouseholdsPage() {
	const [housePhoto, setHousePhoto] = useState(null);
	const [households, setHouseholds] = useState([]);
	const [filteredHouseholds, setFilteredHouseholds] = useState([]);
	const [searchTerm, setSearchTerm] = useState("");
	const [showForm, setShowForm] = useState(false);
	const [isEditing, setIsEditing] = useState(false);
	const [selectedHousehold, setSelectedHousehold] = useState(null);
	const [showMembersModal, setShowMembersModal] = useState(false);
	const [form, setForm] = useState({ householdHeadNumber: "", specialNotes: "" });
	const [familyMembers, setFamilyMembers] = useState([]);
	const [memberForm, setMemberForm] = useState({
		name: "",
		nic: "",
		gender: "",
		dateOfBirth: "",
		age: 0,
		educationalStatus: "",
		occupation: "",
		isHeadOfHousehold: false,
		isRegisteredVoter: false,
		benefits: [
			{ name: "Aswesuma Assistance", checked: false },
			{ name: "Public Assistance", checked: false },
			{ name: "Elderly Assistance", checked: false },
			{ name: "Disability Assistance", checked: false },
			{ name: "Other Assistance", checked: false },
		],
		healthRecords: [{ description: "" }],
	});
	const [houseDetailsForm, setHouseDetailsForm] = useState({
		roofType: "",
		floorType: "",
		wallType: "",
		overallCondition: "",
		hasDeeds: false,
		hasPermit: false,
		isUnauthorized: false,
	});

	const educationLevels = ["No Schooling", "Primary", "O/L", "A/L", "Diploma", "Degree", "Postgraduate", "Other"];

	const fetchHouseholds = async () => {
		try {
			const res = await api.get("/api/admin/households");
			setHouseholds(res.data);
			setFilteredHouseholds(res.data);
		} catch (error) {
			console.error("Failed to fetch households", error);
		}
	};

	useEffect(() => {
		fetchHouseholds();
	}, []);

	useEffect(() => {
		if (searchTerm) {
			const filtered = households.filter((household) =>
				household.householdHeadNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
				(household.specialNotes || "").toLowerCase().includes(searchTerm.toLowerCase()) ||
				household.familyMembers?.some((member) => member.name.toLowerCase().includes(searchTerm.toLowerCase()))
			);
			setFilteredHouseholds(filtered);
		} else {
			setFilteredHouseholds(households);
		}
	}, [searchTerm, households]);

	const handleChange = (e) => {
		setForm({ ...form, [e.target.name]: e.target.value });
	};

	const handleSubmit = async (e) => {
		e.preventDefault();
		try {
			if (isEditing && selectedHousehold) {
				await api.put(`/api/admin/households/${selectedHousehold.id}`, form);
				setShowForm(false);
				setIsEditing(false);
				setSelectedHousehold(null);
				fetchHouseholds();
			} else {
				const householdRes = await api.post("/api/admin/households", form);
				const newHousehold = householdRes.data;

				for (const member of familyMembers) {
					const memberData = {
						...member,
						benefits: member.benefits?.filter((b) => b.checked).map((b) => ({ benefitName: b.name })),
						healthRecords: member.healthRecords?.filter((h) => h.description.trim()).map((h) => ({ sickness: "General", description: h.description })),
					};
					await api.post(`/api/admin/households/${newHousehold.id}/members`, memberData);
				}

				if (houseDetailsForm.roofType) {
					const formData = new FormData();
					formData.append("roofType", houseDetailsForm.roofType);
					formData.append("floorType", houseDetailsForm.floorType);
					formData.append("wallType", houseDetailsForm.wallType);
					formData.append("overallCondition", houseDetailsForm.overallCondition);
					formData.append("hasDeeds", String(houseDetailsForm.hasDeeds));
					formData.append("hasPermit", String(houseDetailsForm.hasPermit));
					formData.append("isUnauthorized", String(houseDetailsForm.isUnauthorized));
					if (housePhoto) {
						formData.append("photo", housePhoto);
					}
					await api.post(`/api/admin/households/${newHousehold.id}/house-details`, formData);
				}

				resetForm();
				fetchHouseholds();
			}
		} catch (error) {
			console.error("Failed to save household", error);
			alert("Error saving household. Please ensure Household Head Number is unique.");
		}
	};

	const resetForm = () => {
		setForm({ householdHeadNumber: "", specialNotes: "" });
		setFamilyMembers([]);
		setMemberForm({
			name: "",
			nic: "",
			gender: "",
			dateOfBirth: "",
			age: 0,
			educationalStatus: "",
			occupation: "",
			isHeadOfHousehold: false,
			isRegisteredVoter: false,
			benefits: [
				{ name: "Aswesuma Assistance", checked: false },
				{ name: "Public Assistance", checked: false },
				{ name: "Elderly Assistance", checked: false },
				{ name: "Disability Assistance", checked: false },
				{ name: "Other Assistance", checked: false },
			],
			healthRecords: [{ description: "" }],
		});
		setHouseDetailsForm({
			roofType: "",
			floorType: "",
			wallType: "",
			overallCondition: "",
			hasDeeds: false,
			hasPermit: false,
			isUnauthorized: false,
		});
		setHousePhoto(null);
		setShowForm(false);
	};

	const addFamilyMember = () => {
		if (memberForm.name && memberForm.dateOfBirth) {
			setFamilyMembers([...familyMembers, { ...memberForm }]);
			setMemberForm({
				name: "",
				nic: "",
				gender: "",
				dateOfBirth: "",
				age: 0,
				educationalStatus: "",
				occupation: "",
				isHeadOfHousehold: false,
				isRegisteredVoter: false,
				benefits: [
					{ name: "Aswesuma Assistance", checked: false },
					{ name: "Public Assistance", checked: false },
					{ name: "Elderly Assistance", checked: false },
					{ name: "Disability Assistance", checked: false },
					{ name: "Other Assistance", checked: false },
				],
				healthRecords: [{ description: "" }],
			});
		} else {
			alert("Please fill in Name and Date of Birth for the family member");
		}
	};

	const removeFamilyMember = (index) => {
		setFamilyMembers(familyMembers.filter((_, i) => i !== index));
	};

	const handleEdit = (household) => {
		setForm(household);
		setSelectedHousehold(household);
		setIsEditing(true);
		setShowForm(true);
	};

	const handleDelete = async (id) => {
		if (!id || !window.confirm("Are you sure you want to delete this household?")) return;
		try {
			await api.delete(`/api/admin/households/${id}`);
			fetchHouseholds();
		} catch (error) {
			console.error("Failed to delete household", error);
		}
	};

	const handleViewDetails = async (household) => {
		try {
			const res = await api.get(`/api/admin/households/${household.id}`);
			setSelectedHousehold(res.data);
		} catch (error) {
			console.error("Failed to fetch household details", error);
		}
	};

	return (
		<div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-6">
			<div className="max-w-7xl mx-auto">
				<div className="flex justify-between items-center mb-8">
					<div>
						<h1 className="text-4xl font-bold text-gray-800">🏠 Household Management</h1>
						<p className="text-sm text-gray-600 mt-2">Manage household records, family members, and house details</p>
					</div>
					<button
						onClick={() => {
							setShowForm(true);
							setIsEditing(false);
							setForm({ householdHeadNumber: "", specialNotes: "" });
						}}
						className="btn btn-primary gap-2"
					>
						<svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
							<path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" />
						</svg>
						Add Household
					</button>
				</div>

				<div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
					<div className="card bg-white shadow-lg">
						<div className="card-body py-4">
							<div className="flex items-center justify-between">
								<div>
									<p className="text-xs text-gray-500">Total Households</p>
									<p className="text-3xl font-bold text-blue-600">{households.length}</p>
								</div>
								<div className="text-4xl">🏠</div>
							</div>
						</div>
					</div>

					<div className="card bg-white shadow-lg">
						<div className="card-body py-4">
							<div className="flex items-center justify-between">
								<div>
									<p className="text-xs text-gray-500">Total Members</p>
									<p className="text-3xl font-bold text-green-600">
										{households.reduce((acc, h) => acc + (h.familyMembers?.length || 0), 0)}
									</p>
								</div>
								<div className="text-4xl">👨‍👩‍👧‍👦</div>
							</div>
						</div>
					</div>

					<div className="card bg-white shadow-lg">
						<div className="card-body py-4">
							<div className="flex items-center justify-between">
								<div>
									<p className="text-xs text-gray-500">With House Details</p>
									<p className="text-3xl font-bold text-purple-600">{households.filter((h) => h.houseDetails).length}</p>
								</div>
								<div className="text-4xl">📋</div>
							</div>
						</div>
					</div>

					<div className="card bg-white shadow-lg">
						<div className="card-body py-4">
							<div className="flex items-center justify-between">
								<div>
									<p className="text-xs text-gray-500">Avg. Family Size</p>
									<p className="text-3xl font-bold text-orange-600">
										{households.length > 0 ? (households.reduce((acc, h) => acc + (h.familyMembers?.length || 0), 0) / households.length).toFixed(1) : "0"}
									</p>
								</div>
								<div className="text-4xl">👥</div>
							</div>
						</div>
					</div>
				</div>

				<div className="card bg-white shadow-lg p-4 mb-6">
					<div className="flex items-center gap-4">
						<div className="flex-1">
							<label className="label">
								<span className="label-text">🔍 Search Households</span>
							</label>
							<input
								type="text"
								placeholder="Search by household number, notes, or member name..."
								value={searchTerm}
								onChange={(e) => setSearchTerm(e.target.value)}
								className="input input-bordered w-full"
							/>
						</div>
						{searchTerm && (
							<div className="flex flex-col justify-end">
								<button onClick={() => setSearchTerm("")} className="btn btn-ghost btn-sm mt-8">
									Clear
								</button>
							</div>
						)}
					</div>
					{searchTerm && <div className="mt-2 text-sm text-gray-600">Showing {filteredHouseholds.length} of {households.length} households</div>}
				</div>

				{showForm && (
					<div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 overflow-y-auto">
						<div className="bg-white rounded-lg shadow-xl p-8 max-w-6xl w-full my-8 max-h-[90vh] overflow-y-auto">
							<h2 className="text-2xl font-bold mb-6">{isEditing ? "Edit" : "Add New"} Household</h2>
							<form onSubmit={handleSubmit} className="space-y-6">
								<div className="bg-blue-50 p-6 rounded-lg">
									<h3 className="text-lg font-semibold mb-4 text-blue-800">📋 Household Information</h3>
									<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
										<div>
											<label className="label">
												<span className="label-text font-semibold">Household Head Number *</span>
											</label>
											<input type="text" name="householdHeadNumber" value={form.householdHeadNumber} onChange={handleChange} disabled={isEditing} className="input input-bordered w-full" required />
										</div>
										<div>
											<label className="label">
												<span className="label-text font-semibold">Special Notes</span>
											</label>
											<textarea name="specialNotes" value={form.specialNotes} onChange={handleChange} className="textarea textarea-bordered w-full" rows={3} />
										</div>
									</div>
								</div>

								{!isEditing && (
									<div className="bg-green-50 p-6 rounded-lg">
										<h3 className="text-lg font-semibold mb-4 text-green-800">👨‍👩‍👧‍👦 Family Members</h3>

										{familyMembers.length > 0 && (
											<div className="mb-4 bg-white p-4 rounded-lg">
												<p className="font-semibold mb-2">Added Members ({familyMembers.length}):</p>
												<div className="space-y-2">
													{familyMembers.map((member, index) => (
														<div key={index} className="bg-gray-50 p-3 rounded">
															<div className="flex items-center justify-between mb-2">
																<div className="flex-1">
																	<span className="font-semibold">{member.name}</span>
																	{member.isHeadOfHousehold && <span className="badge badge-warning ml-2">Head</span>}
																	{member.gender && <span className="badge badge-info ml-2">{member.gender}</span>}
																</div>
																<button type="button" onClick={() => removeFamilyMember(index)} className="btn btn-sm btn-error">
																	Remove
																</button>
															</div>
															<p className="text-sm text-gray-600">{member.nic} • Age: {member.age} • {member.occupation || "N/A"}</p>
															{member.benefits && member.benefits.some((b) => b.checked) && (
																<div className="text-xs text-blue-700 mt-1">
																	<span className="font-semibold">Benefits:</span> {member.benefits.filter((b) => b.checked).map((b) => b.name).join(", ")}
																</div>
															)}
															{member.healthRecords && member.healthRecords[0]?.description && (
																<div className="text-xs text-red-700 mt-1">
																	<span className="font-semibold">Health:</span> {member.healthRecords[0].description}
																</div>
															)}
														</div>
													))}
												</div>
											</div>
										)}

										<div className="grid grid-cols-1 md:grid-cols-3 gap-4">
											<div>
												<label className="label">
													<span className="label-text">Full Name *</span>
												</label>
												<input type="text" value={memberForm.name} onChange={(e) => setMemberForm({ ...memberForm, name: e.target.value })} className="input input-bordered input-sm w-full" placeholder="Enter name" />
											</div>
											<div>
												<label className="label">
													<span className="label-text">NIC Number</span>
												</label>
												<input type="text" value={memberForm.nic} onChange={(e) => setMemberForm({ ...memberForm, nic: e.target.value })} className="input input-bordered input-sm w-full" placeholder="NIC" />
											</div>
											<div>
												<label className="label">
													<span className="label-text">Gender</span>
												</label>
												<select value={memberForm.gender} onChange={(e) => setMemberForm({ ...memberForm, gender: e.target.value })} className="select select-bordered select-sm w-full">
													<option value="">Select gender</option>
													<option value="Male">Male</option>
													<option value="Female">Female</option>
													<option value="Other">Other</option>
												</select>
											</div>
											<div>
												<label className="label">
													<span className="label-text">Date of Birth *</span>
												</label>
												<input type="date" value={memberForm.dateOfBirth} onChange={(e) => setMemberForm({ ...memberForm, dateOfBirth: e.target.value })} className="input input-bordered input-sm w-full" />
											</div>
											<div>
												<label className="label">
													<span className="label-text">Age</span>
												</label>
												<input type="number" value={memberForm.age} onChange={(e) => setMemberForm({ ...memberForm, age: parseInt(e.target.value) || 0 })} className="input input-bordered input-sm w-full" placeholder="Age" />
											</div>
											<div>
												<label className="label">
													<span className="label-text">Education Level</span>
												</label>
												<select value={memberForm.educationalStatus} onChange={(e) => setMemberForm({ ...memberForm, educationalStatus: e.target.value })} className="select select-bordered select-sm w-full">
													<option value="">Select level</option>
													{educationLevels.map((level) => (
														<option key={level} value={level}>{level}</option>
													))}
												</select>
											</div>
											<div>
												<label className="label">
													<span className="label-text">Occupation</span>
												</label>
												<input type="text" value={memberForm.occupation} onChange={(e) => setMemberForm({ ...memberForm, occupation: e.target.value })} className="input input-bordered input-sm w-full" placeholder="Occupation" />
											</div>
											<div className="col-span-3">
												<label className="cursor-pointer flex items-center gap-2">
													<input type="checkbox" checked={memberForm.isHeadOfHousehold} onChange={(e) => setMemberForm({ ...memberForm, isHeadOfHousehold: e.target.checked })} className="checkbox checkbox-sm" />
													<span className="label-text">👑 Mark as Head of Household</span>
												</label>
											</div>

											<div className="col-span-3 bg-blue-50 p-4 rounded-lg mt-4">
												<label className="label">
													<span className="label-text font-semibold">🎁 Government Benefits</span>
												</label>
												<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
													{memberForm.benefits?.map((benefit, index) => (
														<label key={index} className="cursor-pointer flex items-center gap-2">
															<input type="checkbox" checked={benefit.checked} onChange={(e) => {
																const updatedBenefits = [...(memberForm.benefits || [])];
																updatedBenefits[index].checked = e.target.checked;
																setMemberForm({ ...memberForm, benefits: updatedBenefits });
															}} className="checkbox checkbox-xs checkbox-primary" />
															<span className="label-text text-xs">{benefit.name}</span>
														</label>
													))}
												</div>
											</div>

											<div className="col-span-3 bg-red-50 p-4 rounded-lg">
												<label className="label">
													<span className="label-text font-semibold">🏥 Health Condition</span>
												</label>
												<textarea value={memberForm.healthRecords?.[0]?.description || ""} onChange={(e) => {
													const updatedHealthRecords = [{ description: e.target.value }];
													setMemberForm({ ...memberForm, healthRecords: updatedHealthRecords });
												}} className="textarea textarea-bordered w-full" placeholder="Enter any health conditions, chronic illnesses, or special medical needs..." rows={3} />
											</div>

											<div className="col-span-3">
												<label className="cursor-pointer flex items-center gap-2 bg-purple-50 p-3 rounded-lg">
													<input type="checkbox" checked={memberForm.isRegisteredVoter} onChange={(e) => setMemberForm({ ...memberForm, isRegisteredVoter: e.target.checked })} className="checkbox checkbox-sm checkbox-secondary" />
													<span className="label-text font-semibold">🗳️ Registered Voter</span>
												</label>
											</div>
										</div>
										<button type="button" onClick={addFamilyMember} className="btn btn-sm btn-success mt-4">➕ Add Family Member</button>
									</div>
								)}

								{!isEditing && (
									<div className="bg-purple-50 p-6 rounded-lg">
										<h3 className="text-lg font-semibold mb-4 text-purple-800">🏠 House Details</h3>
										<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
											<div>
												<label className="label"><span className="label-text">Roof Type</span></label>
												<select value={houseDetailsForm.roofType} onChange={(e) => setHouseDetailsForm({ ...houseDetailsForm, roofType: e.target.value })} className="select select-bordered select-sm w-full">
													<option value="">Select type</option>
													<option value="Tile">Tile</option>
													<option value="Concrete">Concrete</option>
													<option value="Metal">Metal Sheet</option>
													<option value="Thatch">Thatch / Cadjan</option>
													<option value="Asbestos">Asbestos</option>
													<option value="Other">Other</option>
												</select>
											</div>
											<div>
												<label className="label"><span className="label-text">Floor Type</span></label>
												<select value={houseDetailsForm.floorType} onChange={(e) => setHouseDetailsForm({ ...houseDetailsForm, floorType: e.target.value })} className="select select-bordered select-sm w-full">
													<option value="">Select type</option>
													<option value="Cement">Cement</option>
													<option value="Tile">Tile / Mosaic</option>
													<option value="Wood">Wood</option>
													<option value="Dirt">Dirt / Earth</option>
													<option value="Marble">Marble / Granite</option>
													<option value="Other">Other</option>
												</select>
											</div>
											<div>
												<label className="label"><span className="label-text">Wall Type</span></label>
												<select value={houseDetailsForm.wallType} onChange={(e) => setHouseDetailsForm({ ...houseDetailsForm, wallType: e.target.value })} className="select select-bordered select-sm w-full">
													<option value="">Select type</option>
													<option value="Brick">Brick</option>
													<option value="Cement Block">Cement Block</option>
													<option value="Wood">Wood / Plywood</option>
													<option value="Concrete">Concrete</option>
													<option value="Clay">Clay / Wattle & Daub</option>
													<option value="Other">Other</option>
												</select>
											</div>
											<div>
												<label className="label"><span className="label-text">Overall Condition</span></label>
												<select value={houseDetailsForm.overallCondition} onChange={(e) => setHouseDetailsForm({ ...houseDetailsForm, overallCondition: e.target.value })} className="select select-bordered select-sm w-full">
													<option value="">Select condition</option>
													<option value="Excellent">Excellent</option>
													<option value="Good">Good</option>
													<option value="Fair">Fair</option>
													<option value="Poor">Poor</option>
													<option value="Very Poor">Very Poor / Dilapidated</option>
												</select>
											</div>
											<div className="col-span-2">
												<label className="label"><span className="label-text">📸 House Photo</span></label>
												<input type="file" accept="image/*" onChange={(e) => setHousePhoto(e.target.files?.[0] || null)} className="file-input file-input-bordered file-input-sm w-full" />
											</div>
											<div className="col-span-2 space-y-2">
												<label className="cursor-pointer flex items-center gap-2">
													<input type="checkbox" checked={houseDetailsForm.hasDeeds} onChange={(e) => setHouseDetailsForm({ ...houseDetailsForm, hasDeeds: e.target.checked })} className="checkbox checkbox-sm" />
													<span className="label-text">📜 Has Deed</span>
												</label>
												<label className="cursor-pointer flex items-center gap-2">
													<input type="checkbox" checked={houseDetailsForm.hasPermit} onChange={(e) => setHouseDetailsForm({ ...houseDetailsForm, hasPermit: e.target.checked })} className="checkbox checkbox-sm" />
													<span className="label-text">✅ Has Building Permit</span>
												</label>
												<label className="cursor-pointer flex items-center gap-2">
													<input type="checkbox" checked={houseDetailsForm.isUnauthorized} onChange={(e) => setHouseDetailsForm({ ...houseDetailsForm, isUnauthorized: e.target.checked })} className="checkbox checkbox-sm" />
													<span className="label-text">⚠️ Unauthorized / Informal Housing</span>
												</label>
											</div>
										</div>
									</div>
								)}

								<div className="flex gap-2 justify-end pt-4 border-t">
									<button type="button" onClick={() => { resetForm(); setIsEditing(false); }} className="btn btn-ghost">Cancel</button>
									<button type="submit" className="btn btn-success">{isEditing ? "Update Household" : "Create Complete Household"}</button>
								</div>
							</form>
						</div>
					</div>
				)}

				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
					{filteredHouseholds.map((household) => (
						<div key={household.id} className="card bg-white shadow-lg hover:shadow-xl transition-shadow">
							<div className="card-body">
								<h3 className="card-title text-lg flex items-center gap-2"><span>🏠</span>{household.householdHeadNumber}</h3>
								<div className="space-y-2 mt-2">
									<p className="text-sm text-gray-600 flex items-center gap-2"><span>👥</span><span><strong>{household.familyMembers?.length || 0}</strong> family members</span></p>
									{household.houseDetails && <p className="text-sm text-green-600 flex items-center gap-2"><span>✓</span><span>House details recorded</span></p>}
									{household.specialNotes && <p className="text-sm text-gray-700 mt-2 p-2 bg-yellow-50 rounded"><strong>📝 Notes:</strong> {household.specialNotes}</p>}
									{household.createdDate && <p className="text-xs text-gray-500">Created: {new Date(household.createdDate).toLocaleDateString()}</p>}
								</div>
								<div className="card-actions justify-end mt-4 gap-2">
									<button onClick={async () => { await handleViewDetails(household); setShowMembersModal(true); }} className="btn btn-sm btn-info gap-1" title="View and manage family members and house details">👁️ View Details</button>
									<button onClick={() => handleEdit(household)} className="btn btn-sm btn-warning gap-1" title="Edit household information">✏️ Edit</button>
									<button onClick={() => handleDelete(household.id)} className="btn btn-sm btn-error gap-1" title="Delete household">🗑️ Delete</button>
								</div>
							</div>
						</div>
					))}
				</div>

				{filteredHouseholds.length === 0 && households.length > 0 && (
					<div className="text-center py-12">
						<div className="text-6xl mb-4">🔍</div>
						<p className="text-gray-500 text-lg">No households match your search</p>
						<button onClick={() => setSearchTerm("")} className="btn btn-primary btn-sm mt-4">Clear Search</button>
					</div>
				)}

				{households.length === 0 && !showForm && (
					<div className="text-center py-12">
						<div className="text-6xl mb-4">🏠</div>
						<p className="text-gray-500 text-lg">No households found. Create one to get started!</p>
						<p className="text-sm text-gray-400 mt-2">Click "Add Household" above to create your first household.</p>
						<div className="mt-6 max-w-md mx-auto text-left bg-blue-50 p-4 rounded-lg">
							<p className="font-semibold text-blue-800 mb-2">📌 How it works:</p>
							<ol className="text-sm text-gray-700 space-y-1 list-decimal list-inside">
								<li>Create a household with Household Head Number</li>
								<li>Click "View Details" to add family members</li>
								<li>Add house details and photos in the House Details tab</li>
							</ol>
						</div>
					</div>
				)}

				{showMembersModal && selectedHousehold && (
					<div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 overflow-y-auto">
						<div className="bg-white rounded-lg shadow-xl p-8 max-w-5xl w-full my-8 max-h-[90vh] overflow-y-auto">
							<div className="flex justify-between items-center mb-6 sticky top-0 bg-white pb-4 border-b">
								<div>
									<h2 className="text-2xl font-bold">🏠 Household: {selectedHousehold.householdHeadNumber}</h2>
									<p className="text-sm text-gray-600 mt-1">{selectedHousehold.familyMembers?.length || 0} family members</p>
								</div>
								<button onClick={() => setShowMembersModal(false)} className="btn btn-ghost btn-circle">✕</button>
							</div>

							<HouseholdDetailsTabs household={selectedHousehold} onRefresh={fetchHouseholds} />
						</div>
					</div>
				)}
			</div>
		</div>
	);
}

function HouseholdDetailsTabs({ household, onRefresh }) {
	const [activeTab, setActiveTab] = useState("members");
	return (
		<div>
			<div className="tabs tabs-boxed mb-6">
				<button className={`tab ${activeTab === "members" ? "tab-active" : ""}`} onClick={() => setActiveTab("members")}>👨‍👩‍👧‍👦 Family Members</button>
				<button className={`tab ${activeTab === "house" ? "tab-active" : ""}`} onClick={() => setActiveTab("house")}>🏠 House Details</button>
			</div>
			{activeTab === "members" && <FamilyMembersTab household={household} onRefresh={onRefresh} />}
			{activeTab === "house" && <HouseDetailsTab household={household} />}
		</div>
	);
}

function FamilyMembersTab({ household, onRefresh }) {
	const [members, setMembers] = useState(household.familyMembers || []);
	const [showMemberForm, setShowMemberForm] = useState(false);
	const [memberForm, setMemberForm] = useState({
		name: "",
		nic: "",
		gender: "",
		dateOfBirth: "",
		age: 0,
		educationalStatus: "",
		occupation: "",
		isHeadOfHousehold: false,
		isRegisteredVoter: false,
		benefits: [
			{ name: "Aswesuma Assistance", checked: false },
			{ name: "Public Assistance", checked: false },
			{ name: "Elderly Assistance", checked: false },
			{ name: "Disability Assistance", checked: false },
			{ name: "Other Assistance", checked: false },
		],
		healthRecords: [{ description: "" }],
	});

	const educationLevels = ["No Schooling", "Primary", "O/L", "A/L", "Diploma", "Degree", "Postgraduate", "Other"];

	const handleAddMember = async (e) => {
		e.preventDefault();
		try {
			const memberData = {
				...memberForm,
				benefits: memberForm.benefits?.filter((b) => b.checked).map((b) => ({ benefitName: b.name })),
				healthRecords: memberForm.healthRecords?.filter((h) => h.description.trim()).map((h) => ({ sickness: "General", description: h.description })),
			};
			const res = await api.post(`/api/admin/households/${household.id}/members`, memberData);
			setMembers([...members, res.data]);
			setMemberForm({
				name: "",
				nic: "",
				gender: "",
				dateOfBirth: "",
				age: 0,
				educationalStatus: "",
				occupation: "",
				isHeadOfHousehold: false,
				isRegisteredVoter: false,
				benefits: [
					{ name: "Aswesuma Assistance", checked: false },
					{ name: "Public Assistance", checked: false },
					{ name: "Elderly Assistance", checked: false },
					{ name: "Disability Assistance", checked: false },
					{ name: "Other Assistance", checked: false },
				],
				healthRecords: [{ description: "" }],
			});
			setShowMemberForm(false);
			onRefresh();
		} catch (error) {
			console.error("Failed to add member", error);
			alert("Failed to add family member. Please try again.");
		}
	};

	const handleDeleteMember = async (memberId) => {
		if (!memberId || !window.confirm("Delete this family member?")) return;
		try {
			await api.delete(`/api/admin/households/members/${memberId}`);
			setMembers(members.filter((m) => m.id !== memberId));
			onRefresh();
		} catch (error) {
			console.error("Failed to delete member", error);
		}
	};

	return (
		<div>
			<div className="flex justify-between items-center mb-4">
				<h3 className="text-lg font-semibold">👨‍👩‍👧‍👦 Family Members ({members.length})</h3>
				<button onClick={() => setShowMemberForm(!showMemberForm)} className={`btn btn-sm ${showMemberForm ? "btn-ghost" : "btn-primary"} gap-1`}>
					{showMemberForm ? "❌ Cancel" : "➕ Add Member"}
				</button>
			</div>

			{showMemberForm && (
				<form onSubmit={handleAddMember} className="bg-gradient-to-br from-blue-50 to-indigo-50 p-6 rounded-lg mb-6 border-2 border-blue-200">
					<h4 className="font-semibold mb-4 text-blue-800">Add New Family Member</h4>
					<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
						<div className="form-control">
							<label className="label"><span className="label-text">Full Name *</span></label>
							<input type="text" placeholder="Enter full name" value={memberForm.name} onChange={(e) => setMemberForm({ ...memberForm, name: e.target.value })} className="input input-bordered" required />
						</div>
						<div className="form-control">
							<label className="label"><span className="label-text">NIC</span></label>
							<input type="text" placeholder="Enter NIC number" value={memberForm.nic} onChange={(e) => setMemberForm({ ...memberForm, nic: e.target.value })} className="input input-bordered" />
						</div>
						<div className="form-control">
							<label className="label"><span className="label-text">Gender</span></label>
							<select value={memberForm.gender} onChange={(e) => setMemberForm({ ...memberForm, gender: e.target.value })} className="select select-bordered">
								<option value="">Select gender</option>
								<option value="Male">Male</option>
								<option value="Female">Female</option>
								<option value="Other">Other</option>
							</select>
						</div>
						<div className="form-control">
							<label className="label"><span className="label-text">Date of Birth *</span></label>
							<input type="date" value={memberForm.dateOfBirth} onChange={(e) => setMemberForm({ ...memberForm, dateOfBirth: e.target.value })} className="input input-bordered" required />
						</div>
						<div className="form-control">
							<label className="label"><span className="label-text">Age</span></label>
							<input type="number" placeholder="Age" value={memberForm.age} onChange={(e) => setMemberForm({ ...memberForm, age: parseInt(e.target.value) || 0 })} className="input input-bordered" />
						</div>
						<div className="form-control">
							<label className="label"><span className="label-text">Educational Status</span></label>
							<select value={memberForm.educationalStatus} onChange={(e) => setMemberForm({ ...memberForm, educationalStatus: e.target.value })} className="select select-bordered">
								<option value="">Select education level</option>
								{educationLevels.map((level) => (
									<option key={level} value={level}>{level}</option>
								))}
							</select>
						</div>
						<div className="form-control">
							<label className="label"><span className="label-text">Occupation</span></label>
							<input type="text" placeholder="Enter occupation" value={memberForm.occupation} onChange={(e) => setMemberForm({ ...memberForm, occupation: e.target.value })} className="input input-bordered" />
						</div>

						<div className="form-control col-span-2 bg-blue-50 p-4 rounded-lg">
							<label className="label"><span className="label-text font-semibold">🎁 Government Benefits</span></label>
							<div className="grid grid-cols-2 md:grid-cols-3 gap-2">
								{memberForm.benefits?.map((benefit, index) => (
									<label key={index} className="cursor-pointer flex items-center gap-2">
										<input type="checkbox" checked={benefit.checked} onChange={(e) => {
											const updatedBenefits = [...(memberForm.benefits || [])];
											updatedBenefits[index].checked = e.target.checked;
											setMemberForm({ ...memberForm, benefits: updatedBenefits });
										}} className="checkbox checkbox-xs checkbox-primary" />
										<span className="label-text text-sm">{benefit.name}</span>
									</label>
								))}
							</div>
						</div>

						<div className="form-control col-span-2 bg-red-50 p-4 rounded-lg">
							<label className="label"><span className="label-text font-semibold">🏥 Health Condition</span></label>
							<textarea value={memberForm.healthRecords?.[0]?.description || ""} onChange={(e) => {
								const updatedHealthRecords = [{ description: e.target.value }];
								setMemberForm({ ...memberForm, healthRecords: updatedHealthRecords });
							}} className="textarea textarea-bordered" placeholder="Enter any health conditions, chronic illnesses, or special medical needs..." rows={3} />
						</div>

						<div className="form-control col-span-2">
							<label className="label cursor-pointer justify-start gap-3"><input type="checkbox" checked={memberForm.isHeadOfHousehold} onChange={(e) => setMemberForm({ ...memberForm, isHeadOfHousehold: e.target.checked })} className="checkbox checkbox-primary" /><span className="label-text font-semibold">👑 Mark as Head of Household</span></label>
						</div>
						<div className="form-control col-span-2">
							<label className="label cursor-pointer justify-start gap-3"><input type="checkbox" checked={memberForm.isRegisteredVoter} onChange={(e) => setMemberForm({ ...memberForm, isRegisteredVoter: e.target.checked })} className="checkbox checkbox-secondary" /><span className="label-text font-semibold">🗳️ Registered Voter</span></label>
						</div>
					</div>
					<button type="submit" className="btn btn-success mt-4 w-full">✓ Add Family Member</button>
				</form>
			)}

			<div className="overflow-x-auto">
				<table className="table table-zebra w-full">
					<thead className="bg-base-200">
						<tr>
							<th>Name</th><th>Gender</th><th>NIC</th><th>Age</th><th>Education</th><th>Occupation</th><th>Benefits</th><th>Health</th><th>Voter</th><th>Role</th><th>Actions</th>
						</tr>
					</thead>
					<tbody>
						{members.map((member) => (
							<tr key={member.id} className={member.isHeadOfHousehold ? "bg-yellow-50" : ""}>
								<td className="font-semibold">{member.name}</td>
								<td>{member.gender ? <span className="badge badge-info badge-sm">{member.gender}</span> : <span className="text-gray-400">-</span>}</td>
								<td>{member.nic || "-"}</td>
								<td>{member.age}</td>
								<td>{member.educationalStatus || "-"}</td>
								<td>{member.occupation || "-"}</td>
								<td className="max-w-xs">{member.benefits && member.benefits.length > 0 ? <div className="flex flex-wrap gap-1">{member.benefits.map((benefit, idx) => (<span key={idx} className="badge badge-success badge-xs">{benefit.benefitName || benefit.name}</span>))}</div> : <span className="text-gray-400">None</span>}</td>
								<td className="max-w-xs">{member.healthRecords && member.healthRecords.length > 0 ? <div className="text-xs text-red-700 truncate" title={member.healthRecords.map((h) => h.description).join(", ")}>{member.healthRecords.map((h) => h.description).join(", ")}</div> : <span className="text-gray-400">None</span>}</td>
								<td>{member.isRegisteredVoter ? <span className="badge badge-primary badge-xs">✓ Voter</span> : <span className="text-gray-400 text-xs">-</span>}</td>
								<td>{member.isHeadOfHousehold ? <span className="badge badge-warning gap-1">👑 Head</span> : <span className="badge badge-ghost">Member</span>}</td>
								<td><button onClick={() => handleDeleteMember(member.id)} className="btn btn-xs btn-error gap-1">🗑️ Delete</button></td>
							</tr>
						))}
					</tbody>
				</table>
			</div>
			{members.length === 0 && (
				<div className="text-center py-12">
					<div className="text-6xl mb-4">👨‍👩‍👧‍👦</div>
					<p className="text-gray-500 text-lg">No family members added yet</p>
					<p className="text-sm text-gray-400 mt-2">Click "Add Member" to add family members</p>
				</div>
			)}
		</div>
	);
}

function HouseDetailsTab({ household }) {
	const [details, setDetails] = useState(household.houseDetails || null);
	const [showForm, setShowForm] = useState(false);
	const [formData, setFormData] = useState({
		roofType: details?.roofType || "",
		floorType: details?.floorType || "",
		wallType: details?.wallType || "",
		overallCondition: details?.overallCondition || "",
		hasDeeds: details?.hasDeeds || false,
		hasPermit: details?.hasPermit || false,
		isUnauthorized: details?.isUnauthorized || false,
	});
	const [photo, setPhoto] = useState(null);

	const handleSaveDetails = async (e) => {
		e.preventDefault();
		try {
			const formDataObj = new FormData();
			formDataObj.append("roofType", formData.roofType);
			formDataObj.append("floorType", formData.floorType);
			formDataObj.append("wallType", formData.wallType);
			formDataObj.append("overallCondition", formData.overallCondition);
			formDataObj.append("hasDeeds", String(formData.hasDeeds));
			formDataObj.append("hasPermit", String(formData.hasPermit));
			formDataObj.append("isUnauthorized", String(formData.isUnauthorized));
			if (photo) {
				formDataObj.append("photo", photo);
			}

			const res = await api.post(`/api/admin/households/${household.id}/house-details`, formDataObj);
			setDetails(res.data);
			setShowForm(false);
			setPhoto(null);
		} catch (error) {
			console.error("Failed to save house details", error);
			alert("Failed to save house details. Please try again.");
		}
	};

	return (
		<div>
			<div className="flex justify-between items-center mb-4">
				<h3 className="text-lg font-semibold">🏠 House Information</h3>
				<button onClick={() => setShowForm(!showForm)} className={`btn btn-sm ${showForm ? "btn-ghost" : details ? "btn-warning" : "btn-primary"} gap-1`}>
					{showForm ? "❌ Cancel" : details ? "✏️ Edit Details" : "➕ Add Details"}
				</button>
			</div>

			{showForm && (
				<form onSubmit={handleSaveDetails} className="bg-gradient-to-br from-green-50 to-teal-50 p-6 rounded-lg mb-6 border-2 border-green-200">
					<h4 className="font-semibold mb-4 text-green-800">House Construction & Ownership Details</h4>
					<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
						<div className="form-control">
							<label className="label"><span className="label-text font-semibold">🏚️ Roof Type *</span></label>
							<select value={formData.roofType} onChange={(e) => setFormData({ ...formData, roofType: e.target.value })} className="select select-bordered" required>
								<option value="">Select Roof Type</option>
								<option value="Tile">Tile</option>
								<option value="Concrete">Concrete</option>
								<option value="Metal">Metal Sheet</option>
								<option value="Thatch">Thatch / Cadjan</option>
								<option value="Asbestos">Asbestos</option>
								<option value="Other">Other</option>
							</select>
						</div>
						<div className="form-control">
							<label className="label"><span className="label-text font-semibold">🏗️ Floor Type *</span></label>
							<select value={formData.floorType} onChange={(e) => setFormData({ ...formData, floorType: e.target.value })} className="select select-bordered" required>
								<option value="">Select Floor Type</option>
								<option value="Cement">Cement</option>
								<option value="Tile">Tile / Mosaic</option>
								<option value="Wood">Wood</option>
								<option value="Dirt">Dirt / Earth</option>
								<option value="Marble">Marble / Granite</option>
								<option value="Other">Other</option>
							</select>
						</div>
						<div className="form-control">
							<label className="label"><span className="label-text font-semibold">🧱 Wall Type *</span></label>
							<select value={formData.wallType} onChange={(e) => setFormData({ ...formData, wallType: e.target.value })} className="select select-bordered" required>
								<option value="">Select Wall Type</option>
								<option value="Brick">Brick</option>
								<option value="Cement Block">Cement Block</option>
								<option value="Wood">Wood / Plywood</option>
								<option value="Concrete">Concrete</option>
								<option value="Clay">Clay / Wattle & Daub</option>
								<option value="Other">Other</option>
							</select>
						</div>
						<div className="form-control">
							<label className="label"><span className="label-text font-semibold">📊 Overall Condition *</span></label>
							<select value={formData.overallCondition} onChange={(e) => setFormData({ ...formData, overallCondition: e.target.value })} className="select select-bordered" required>
								<option value="">Select Condition</option>
								<option value="Excellent">Excellent</option>
								<option value="Good">Good</option>
								<option value="Fair">Fair</option>
								<option value="Poor">Poor</option>
								<option value="Very Poor">Very Poor / Dilapidated</option>
							</select>
						</div>
						<div className="form-control col-span-2">
							<label className="label"><span className="label-text font-semibold">📸 House Photo</span></label>
							<input type="file" accept="image/*" onChange={(e) => setPhoto(e.target.files?.[0] || null)} className="file-input file-input-bordered w-full" />
						</div>
						<div className="col-span-2 divider">Ownership & Legal Status</div>
						<div className="form-control col-span-2 space-y-3">
							<label className="label cursor-pointer justify-start gap-3 bg-white p-4 rounded-lg border"><input type="checkbox" checked={formData.hasDeeds} onChange={(e) => setFormData({ ...formData, hasDeeds: e.target.checked })} className="checkbox checkbox-success" /><div><span className="label-text font-semibold">📜 Has Deed</span><p className="text-xs text-gray-500">Property has legal ownership deed</p></div></label>
							<label className="label cursor-pointer justify-start gap-3 bg-white p-4 rounded-lg border"><input type="checkbox" checked={formData.hasPermit} onChange={(e) => setFormData({ ...formData, hasPermit: e.target.checked })} className="checkbox checkbox-info" /><div><span className="label-text font-semibold">✅ Has Building Permit</span><p className="text-xs text-gray-500">Construction approved by local authority</p></div></label>
							<label className="label cursor-pointer justify-start gap-3 bg-white p-4 rounded-lg border"><input type="checkbox" checked={formData.isUnauthorized} onChange={(e) => setFormData({ ...formData, isUnauthorized: e.target.checked })} className="checkbox checkbox-warning" /><div><span className="label-text font-semibold">⚠️ Unauthorized / Informal Housing</span><p className="text-xs text-gray-500">Constructed without proper authorization</p></div></label>
						</div>
					</div>
					<button type="submit" className="btn btn-success mt-6 w-full">✓ Save House Details</button>
				</form>
			)}

			{details && !showForm && (
				<div className="bg-gradient-to-br from-gray-50 to-slate-50 p-6 rounded-lg border-2 border-gray-200">
					<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
						<div className="space-y-4">
							<div className="bg-white p-4 rounded-lg shadow-sm"><p className="text-xs text-gray-500 mb-1">Roof Type</p><p className="font-semibold text-lg">🏚️ {details.roofType}</p></div>
							<div className="bg-white p-4 rounded-lg shadow-sm"><p className="text-xs text-gray-500 mb-1">Floor Type</p><p className="font-semibold text-lg">🏗️ {details.floorType}</p></div>
						</div>
						<div className="space-y-4">
							<div className="bg-white p-4 rounded-lg shadow-sm"><p className="text-xs text-gray-500 mb-1">Wall Type</p><p className="font-semibold text-lg">🧱 {details.wallType}</p></div>
							<div className="bg-white p-4 rounded-lg shadow-sm"><p className="text-xs text-gray-500 mb-1">Overall Condition</p><p className={`font-semibold text-lg ${details.overallCondition === "Excellent" || details.overallCondition === "Good" ? "text-green-600" : details.overallCondition === "Fair" ? "text-yellow-600" : "text-red-600"}`}>📊 {details.overallCondition}</p></div>
						</div>
						<div className="col-span-2 bg-white p-4 rounded-lg shadow-sm">
							<p className="font-semibold mb-3">Legal Status & Ownership</p>
							<div className="grid grid-cols-3 gap-3">
								<div className={`p-3 rounded-lg text-center ${details.hasDeeds ? "bg-green-100 text-green-800" : "bg-gray-100 text-gray-500"}`}><div className="text-2xl mb-1">{details.hasDeeds ? "✓" : "✗"}</div><div className="text-xs font-semibold">Has Deed</div></div>
								<div className={`p-3 rounded-lg text-center ${details.hasPermit ? "bg-blue-100 text-blue-800" : "bg-gray-100 text-gray-500"}`}><div className="text-2xl mb-1">{details.hasPermit ? "✓" : "✗"}</div><div className="text-xs font-semibold">Has Permit</div></div>
								<div className={`p-3 rounded-lg text-center ${details.isUnauthorized ? "bg-orange-100 text-orange-800" : "bg-gray-100 text-gray-500"}`}><div className="text-2xl mb-1">{details.isUnauthorized ? "⚠️" : "✓"}</div><div className="text-xs font-semibold">{details.isUnauthorized ? "Unauthorized" : "Authorized"}</div></div>
							</div>
						</div>
						{details.photoPath && (
							<div className="col-span-2">
								<p className="font-semibold mb-3">📸 House Photo</p>
								<img src={`/uploads/${details.photoPath}`} alt="House" className="w-full max-w-md rounded-lg shadow-lg mx-auto" />
							</div>
						)}
					</div>
				</div>
			)}

			{!details && !showForm && (
				<div className="text-center py-12">
					<div className="text-6xl mb-4">🏠</div>
					<p className="text-gray-500 text-lg">No house details recorded yet</p>
					<p className="text-sm text-gray-400 mt-2">Click "Add Details" to add house construction and ownership information</p>
				</div>
			)}
		</div>
	);
}

export default AdminHouseholdsPage;
