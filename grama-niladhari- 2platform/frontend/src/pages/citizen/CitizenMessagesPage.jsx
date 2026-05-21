import React, { useEffect, useState } from "react";
import api from "../../api/axiosClient.js";

const CitizenMessagesPage = () => {
  const [messages, setMessages] = useState([]);
  const [subject, setSubject] = useState("");
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const load = async () => {
    setLoading(true);
    try {
      const res = await api.get("/api/messages");
      setMessages(res.data);
    } catch (err) {
      setError(err.response?.data?.message ?? "Failed to load messages");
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
      await api.post("/api/messages", { subject, content });
      setSubject("");
      setContent("");
      await load();
    } catch (err) {
      setError(err.response?.data?.message ?? "Failed to send message");
    }
  };

  return (
    <div className="space-y-6">
      <div className="text-center mb-6">
        <div className="text-5xl mb-2">💬</div>
        <h2 className="text-3xl font-bold bg-gradient-to-r from-primary to-secondary text-transparent bg-clip-text">
          Messages
        </h2>
        <p className="text-sm opacity-70 mt-2">Communicate with Grama Niladhari</p>
        <button onClick={load} className="btn btn-sm btn-ghost gap-2 mt-2" disabled={loading}>
          <span>🔄</span> {loading ? 'Refreshing...' : 'Refresh'}
        </button>
      </div>

      <div className="card bg-gradient-to-br from-primary/5 to-secondary/5 shadow-xl">
        <div className="card-body">
          <h3 className="card-title flex items-center gap-2">
            <span>✉️</span> Send New Message
          </h3>
          <form onSubmit={handleSubmit} className="space-y-3">
            <div>
              <label className="label">
                <span className="label-text font-semibold">📌 Subject</span>
              </label>
              <input
                className="input input-bordered w-full"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Enter message subject"
                required
              />
            </div>
            <div>
              <label className="label">
                <span className="label-text font-semibold">📝 Message</span>
              </label>
              <textarea
                className="textarea textarea-bordered w-full"
                rows={4}
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Type your message here..."
                required
              />
            </div>
            {error && <div className="alert alert-error text-sm shadow-lg">
              <span>⚠️ {error}</span>
            </div>}
            <div className="flex justify-end">
              <button className="btn btn-primary gap-2" type="submit">
                <span>🚀</span> Send Message
              </button>
            </div>
          </form>
        </div>
      </div>

      <div className="card bg-base-100 shadow-xl">
        <div className="card-body">
          <h3 className="card-title flex items-center gap-2">
            <span>📨</span> Message History
          </h3>
          {loading ? (
            <div className="flex justify-center py-8">
              <span className="loading loading-spinner loading-lg" />
            </div>
          ) : (
            <ul className="space-y-3">
              {messages.map((m) => (
                <li key={m.id} className="card bg-base-200 shadow-sm hover:shadow-md transition-shadow">
                  <div className="card-body p-4">
                    <div className="flex items-center justify-between mb-2">
                      <div className="text-xs text-base-content/60 flex items-center gap-2">
                        <span>🕒</span> {new Date(m.createdAt).toLocaleString()}
                      </div>
                      <div className="text-xs flex items-center gap-2">
                        <span className="badge badge-sm badge-outline">
                          👤 {m.senderEmail} → {m.recipientEmail}
                        </span>
                      </div>
                    </div>
                    <h4 className="font-semibold text-lg mb-2 flex items-center gap-2">
                      <span>📧</span> {m.subject}
                    </h4>
                    <p className="text-sm whitespace-pre-wrap">{m.content}</p>
                  </div>
                </li>
              ))}
              {messages.length === 0 && (
                <div className="text-center py-12">
                  <div className="text-6xl mb-4">📩</div>
                  <p className="text-lg font-semibold text-base-content/70">No messages yet</p>
                  <p className="text-sm text-base-content/50 mt-2">Send your first message using the form above</p>
                </div>
              )}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
};

export default CitizenMessagesPage;

