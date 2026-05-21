import React, { useEffect, useState } from "react";
import api from "../../api/axiosClient.js";

function AdminMessagesPage() {
	const [messages, setMessages] = useState([]);
	const [replyContent, setReplyContent] = useState({});
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState(null);

	const load = async () => {
		setLoading(true);
		try {
			const res = await api.get("/api/messages");
			setMessages(res.data || []);
			setError(null);
		} catch (err) {
			setError(err?.response?.data?.message ?? "Failed to load messages");
		} finally {
			setLoading(false);
		}
	};

	useEffect(() => {
		load();
	}, []);

	const reply = async (id, subject) => {
		const content = replyContent[id];
		if (!content) return;
		try {
			await api.post("/api/messages", { subject: `Re: ${subject}`, content, inReplyToId: id });
			setReplyContent((prev) => ({ ...prev, [id]: "" }));
			await load();
		} catch (err) {
			alert(err?.response?.data?.message ?? "Failed to send reply");
		}
	};

	return (
		<div className="space-y-4">
			<div className="rounded-2xl border border-accent/20 bg-gradient-to-r from-accent/10 via-secondary/10 to-primary/10 p-4 shadow">
				<div className="flex items-center gap-3">
					<span className="text-4xl" aria-hidden>
						💬
					</span>
					<div>
						<p className="text-xs uppercase tracking-[0.2em] text-accent font-semibold">Admin</p>
						<h2 className="text-2xl font-bold">Messages</h2>
						<p className="text-sm opacity-70">Review inbox threads and reply to citizens.</p>
					</div>
				</div>
			</div>

			<div className="card bg-base-100 shadow">
				<div className="card-body">
					<h2 className="card-title">Messages</h2>
					{loading ? (
						<span className="loading loading-spinner" />
					) : error ? (
						<div className="alert alert-error text-sm">{error}</div>
					) : (
						<ul className="space-y-3">
							{messages.map((m) => (
								<li key={m.id} className="border border-base-200 rounded p-3">
									<div className="text-xs text-base-content/60 mb-1">
										{new Date(m.createdAt).toLocaleString()} - From {m.senderEmail} to {m.recipientEmail}
									</div>
									<div className="font-semibold">{m.subject}</div>
									<div className="text-sm whitespace-pre-wrap mb-2">{m.content}</div>
									<div className="mt-2">
										<textarea
											className="textarea textarea-bordered w-full"
											placeholder="Reply..."
											value={replyContent[m.id] ?? ""}
											onChange={(e) => setReplyContent((prev) => ({ ...prev, [m.id]: e.target.value }))}
										/>
										<button className="btn btn-xs btn-primary mt-1" onClick={() => reply(m.id, m.subject)}>
											Reply
										</button>
									</div>
								</li>
							))}
							{messages.length === 0 && <li>No messages.</li>}
						</ul>
					)}
				</div>
			</div>
		</div>
	);
}

export default AdminMessagesPage;
