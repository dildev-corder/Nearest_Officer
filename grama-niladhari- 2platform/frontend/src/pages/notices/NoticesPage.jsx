import React, { useEffect, useState } from "react";
import api from "../../api/axiosClient.js";

function NoticesPage() {
  const [notices, setNotices] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const load = async () => {
    setLoading(true);
    try {
      const res = await api.get("/api/notices");
      setNotices(res.data);
    } catch (err) {
      setError((err && err.response && err.response.data && err.response.data.message) || "Failed to load notices");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
    const interval = setInterval(load, 30000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-semibold">Notices</h2>
        <button onClick={load} className="btn btn-sm btn-ghost gap-2" disabled={loading}>
          <span>🔄</span> {loading ? "Refreshing..." : "Refresh"}
        </button>
      </div>
      {loading ? (
        <span className="loading loading-spinner" />
      ) : error ? (
        <div className="alert alert-error text-sm">{error}</div>
      ) : (
        <div className="space-y-3">
          {notices.map((n) => (
            <div key={n.id} className="card bg-base-100 shadow">
              <div className="card-body">
                <h3 className="card-title">{n.title}</h3>
                <p className="text-xs text-base-content/60">{new Date(n.createdAt).toLocaleString()}</p>
                <p className="whitespace-pre-wrap">{n.content}</p>
              </div>
            </div>
          ))}
          {notices.length === 0 && <p>No notices available.</p>}
        </div>
      )}
    </div>
  );
}

export default NoticesPage;
