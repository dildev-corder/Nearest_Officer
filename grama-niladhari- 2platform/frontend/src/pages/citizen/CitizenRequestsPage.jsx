import React, { useEffect, useState } from "react";
import api from "../../api/axiosClient.js";

const CitizenRequestsPage = () => {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const [type, setType] = useState("NIC_REQUEST");
  const [otherTypeDescription, setOtherTypeDescription] = useState("");
  const [files, setFiles] = useState(null);

  const load = async () => {
    setLoading(true);
    try {
      const res = await api.get("/api/certificate-requests/me");
      setRequests(res.data);
    } catch (err) {
      setError(err.response?.data?.message ?? "Failed to load requests");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
    // Auto-refresh every 30 seconds
    const interval = setInterval(load, 30000);
    return () => clearInterval(interval);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    const formData = new FormData();

    const payload = {
      type,
      otherTypeDescription: type === "OTHER" ? otherTypeDescription : null
    };

    // Send JSON as a proper application/json part so Spring can bind it to @RequestPart
    formData.append(
      "data",
      new Blob([JSON.stringify(payload)], { type: "application/json" })
    );
    if (files) {
      Array.from(files).forEach((f) => formData.append("documents", f));
    }
    try {
      // Let axios/browser set the correct multipart/form-data headers for FormData
      await api.post("/api/certificate-requests", formData);
      setType("NIC_REQUEST");
      setOtherTypeDescription("");
      setFiles(null);
      await load();
    } catch (err) {
      setError(err.response?.data?.message ?? "Failed to submit request");
    }
  };

  const downloadApproved = async (id) => {
    const res = await api.get(`/api/certificate-requests/${id}/approved-certificate`, {
      responseType: "blob"
    });
    const url = window.URL.createObjectURL(res.data);
    const a = document.createElement("a");
    a.href = url;
    a.download = `certificate-${id}.pdf`;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <div className="text-center mb-6">
        <div className="text-5xl mb-2">📋</div>
        <h2 className="text-3xl font-bold bg-gradient-to-r from-primary to-secondary text-transparent bg-clip-text">
          Certificate Requests
        </h2>
        <p className="text-sm opacity-70 mt-2">Submit and track your certificate applications</p>
        <button onClick={load} className="btn btn-sm btn-ghost gap-2 mt-2" disabled={loading}>
          <span>🔄</span> {loading ? 'Refreshing...' : 'Refresh'}
        </button>
      </div>

      <div className="card bg-gradient-to-br from-primary/5 to-secondary/5 shadow-xl">
        <div className="card-body">
          <h3 className="card-title flex items-center gap-2">
            <span>➕</span> New Certificate Request
          </h3>
          <form className="grid md:grid-cols-2 gap-4" onSubmit={handleSubmit}>
            <div>
              <label className="label">
                <span className="label-text font-semibold">📄 Request Type</span>
              </label>
              <select
                className="select select-bordered w-full"
                value={type}
                onChange={(e) => setType(e.target.value)}
              >
                <option value="NIC_REQUEST">NIC Request</option>
                <option value="RESIDENCE_CERTIFICATE">Residence Certificate</option>
                <option value="INCOME_CERTIFICATE">Income Certificate</option>
                <option value="BIRTH_CERTIFICATE">Birth Certificate</option>
                <option value="DEATH_CERTIFICATE">Death Certificate</option>
                <option value="OTHER">Other</option>
              </select>
              {type === "OTHER" && (
                <div className="mt-2">
                  <label className="label">
                    <span className="label-text">Other Description</span>
                  </label>
                  <input
                    className="input input-bordered w-full"
                    value={otherTypeDescription}
                    onChange={(e) => setOtherTypeDescription(e.target.value)}
                    required
                  />
                </div>
              )}
            </div>
            <div>
              <label className="label">
                <span className="label-text font-semibold">📁 Supporting Documents</span>
              </label>
              <input
                type="file"
                multiple
                className="file-input file-input-bordered w-full"
                onChange={(e) => setFiles(e.target.files)}
              />
            </div>
            {error && (
              <div className="md:col-span-2">
                <div className="alert alert-error text-sm shadow-lg">
                  <span>⚠️ {error}</span>
                </div>
              </div>
            )}
            <div className="md:col-span-2 flex justify-end">
              <button className="btn btn-primary gap-2" type="submit">
                <span>🚀</span> Submit Request
              </button>
            </div>
          </form>
        </div>
      </div>

      <div className="card bg-base-100 shadow-xl">
        <div className="card-body">
          <h3 className="card-title flex items-center gap-2">
            <span>📊</span> My Request History
          </h3>
          {loading ? (
            <div className="flex justify-center py-8">
              <span className="loading loading-spinner loading-lg" />
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="table table-zebra">
                <thead className="bg-base-200">
                  <tr>
                    <th>🏷️ ID</th>
                    <th>📄 Type</th>
                    <th>💡 Status</th>
                    <th>📝 Remarks</th>
                    <th>🕒 Created</th>
                    <th>📥 Certificate</th>
                  </tr>
                </thead>
                <tbody>
                  {requests.map((r) => (
                    <tr key={r.id} className="hover:bg-primary/5">
                      <td>{r.id}</td>
                      <td>
                        <span className="badge badge-outline">
                          {r.type === "OTHER" ? r.otherTypeDescription ?? "Other" : r.type.replace(/_/g, ' ')}
                        </span>
                      </td>
                      <td>
                        <span className={`badge ${
                          r.status === 'APPROVED' ? 'badge-success' :
                          r.status === 'PENDING' ? 'badge-warning' :
                          r.status === 'PROCESSING' ? 'badge-info' :
                          r.status === 'REJECTED' ? 'badge-error' : 'badge-ghost'
                        }`}>
                          {r.status}
                        </span>
                      </td>
                      <td>{r.remarks || '-'}</td>
                      <td className="text-sm">{new Date(r.createdAt).toLocaleString()}</td>
                      <td>
                        {r.hasApprovedCertificate && (
                          <button
                            className="btn btn-xs btn-success gap-1"
                            onClick={() => downloadApproved(r.id)}
                          >
                            <span>📥</span> Download
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                  {requests.length === 0 && (
                    <tr>
                      <td colSpan={6} className="text-center py-12">
                        <div className="text-6xl mb-4">📋</div>
                        <p className="text-lg font-semibold text-base-content/70">No requests yet</p>
                        <p className="text-sm text-base-content/50 mt-2">Submit your first certificate request using the form above</p>
                      </td>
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
};

export default CitizenRequestsPage;
