import React, { useEffect, useState } from "react";
import api from "../../api/axiosClient.js";

const CitizenAppointmentsPage = () => {
  const [appointments, setAppointments] = useState([]);
  const [preferredDate, setPreferredDate] = useState("");
  const [reason, setReason] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const load = async () => {
    setLoading(true);
    try {
      const res = await api.get("/api/appointments/me");
      setAppointments(res.data);
    } catch (err) {
      setError(err.response?.data?.message ?? "Failed to load appointments");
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
    try {
      await api.post("/api/appointments", { preferredDate, reason });
      setPreferredDate("");
      setReason("");
      await load();
    } catch (err) {
      setError(err.response?.data?.message ?? "Failed to request appointment");
    }
  };

  return (
    <div className="space-y-6">
      <div className="text-center mb-6">
        <div className="text-5xl mb-2">📅</div>
        <h2 className="text-3xl font-bold bg-gradient-to-r from-primary to-secondary text-transparent bg-clip-text">
          My Appointments
        </h2>
        <p className="text-sm opacity-70 mt-2">Schedule and manage your appointments</p>
        <button onClick={load} className="btn btn-sm btn-ghost gap-2 mt-2" disabled={loading}>
          <span>🔄</span> {loading ? 'Refreshing...' : 'Refresh'}
        </button>
      </div>

      <div className="card bg-gradient-to-br from-primary/5 to-secondary/5 shadow-xl">
        <div className="card-body">
          <h3 className="card-title flex items-center gap-2">
            <span>➕</span> Request New Appointment
          </h3>
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div>
              <label className="label">
                <span className="label-text font-semibold">📆 Preferred Date</span>
              </label>
              <input
                type="date"
                className="input input-bordered w-full"
                value={preferredDate}
                onChange={(e) => setPreferredDate(e.target.value)}
                required
              />
            </div>
            <div>
              <label className="label">
                <span className="label-text font-semibold">📝 Reason for Appointment</span>
              </label>
              <textarea
                className="textarea textarea-bordered w-full"
                rows={3}
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                placeholder="Please describe the reason for your appointment..."
              />
            </div>
            <button className="btn btn-primary" type="submit">
              Request
            </button>
          </form>
          {error && <div className="alert alert-error text-sm mt-2">{error}</div>}
        </div>
      </div>

      <div className="card bg-base-100 shadow-xl">
        <div className="card-body">
          <h3 className="card-title flex items-center gap-2">
            <span>📊</span> My Appointment History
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
                    <th>📅 Preferred Date</th>
                    <th>📝 Reason</th>
                    <th>✅ Scheduled Date</th>
                    <th>💡 Status</th>
                    <th>📝 Remarks</th>
                  </tr>
                </thead>
                <tbody>
                  {appointments.map((a) => (
                    <tr key={a.id} className="hover:bg-primary/5">
                      <td>{a.id}</td>
                      <td>{a.preferredDate}</td>
                      <td>{a.reason || "-"}</td>
                      <td>{a.scheduledDate ?? "-"}</td>
                      <td>
                        <span className={`badge ${
                          a.status === 'APPROVED' ? 'badge-success' :
                          a.status === 'PENDING' ? 'badge-warning' :
                          a.status === 'REJECTED' ? 'badge-error' : 'badge-info'
                        }`}>
                          {a.status}
                        </span>
                      </td>
                      <td>{a.remarks ?? "-"}</td>
                    </tr>
                  ))}
                  {appointments.length === 0 && (
                    <tr>
                      <td colSpan={6} className="text-center py-8">
                        <div className="text-4xl mb-2">📅</div>
                        <p className="text-base-content/50">No appointments yet. Request your first appointment above!</p>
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

export default CitizenAppointmentsPage;

