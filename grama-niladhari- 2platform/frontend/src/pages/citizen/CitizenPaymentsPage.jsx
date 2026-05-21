import React, { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import api from "../../api/axiosClient.js";

const GOVPAY_URL = "https://www.govpay.lk/en/disaster-relief";

const CitizenPaymentsPage = () => {
  const uploadSectionRef = useRef(null);
  const [paymentProof, setPaymentProof] = useState(null);
  const [paymentDescription, setPaymentDescription] = useState("");
  const [transactionRef, setTransactionRef] = useState("");
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [myProofs, setMyProofs] = useState([]);

  const scrollToUpload = () => {
    uploadSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!paymentProof) return;

    setUploading(true);
    setError(null);
    setSuccess(null);

    try {
      const formData = new FormData();
      formData.append("file", paymentProof);
      formData.append("transactionReference", transactionRef);
      formData.append("description", paymentDescription);

      console.log("Uploading payment proof:", {
        fileName: paymentProof.name,
        fileSize: paymentProof.size,
        transactionRef,
        description: paymentDescription
      });

      const response = await api.post("/api/payment-proofs", formData);
      
      console.log("Upload successful:", response.data);
      
      setSuccess("Payment proof uploaded successfully! The GS will review it.");
        // Reload my proofs
        await loadMyProofs();
      setPaymentProof(null);
      setPaymentDescription("");
      setTransactionRef("");
      
      // Reset file input
      const fileInput = document.getElementById("payment-proof-file");
      if (fileInput) fileInput.value = "";
    } catch (err) {
      console.error("Upload error:", err);
      console.error("Error response:", err.response?.data);
      setError(err.response?.data?.message || err.message || "Failed to upload payment proof");
    } finally {
      setUploading(false);
    }
  };

  const loadMyProofs = async () => {
    try {
      const res = await api.get("/api/payment-proofs/me");
      setMyProofs(res.data || []);
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    loadMyProofs();
  }, []);

  return (
    <div className="space-y-6">
      <div className="text-center mb-6">
        <div className="text-5xl mb-2">💳</div>
        <h2 className="text-3xl font-bold bg-gradient-to-r from-primary to-secondary text-transparent bg-clip-text">
          Payments
        </h2>
        <p className="text-sm opacity-70 mt-2">
          Pay government relief fees or settle dues with your Grama Niladhari (GS)
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <div className="card bg-gradient-to-br from-primary/5 to-secondary/5 shadow-xl border border-primary/10">
          <div className="card-body space-y-3">
            <div className="flex items-center gap-2">
              <span className="text-2xl">🏦</span>
              <div>
                <p className="text-xs uppercase tracking-widest text-primary/80">Government</p>
                <h3 className="card-title">Relief & Treasury Payments</h3>
              </div>
            </div>
            <p className="text-sm leading-relaxed">
              Pay disaster relief and other government fees securely via GovPay. You will be redirected to the
              official payment portal.
            </p>
            <ul className="list-disc list-inside text-sm space-y-1 text-base-content/70">
              <li>Use your NIC and reference details when completing the form.</li>
              <li>Download the receipt after payment for your records.</li>
              <li>Share the receipt with your GS if the payment relates to a local request.</li>
            </ul>
            <a
              href={GOVPAY_URL}
              target="_blank"
              rel="noreferrer"
              className="btn btn-primary w-full gap-2"
            >
              <span>🚀</span> Go to GovPay
            </a>
            <p className="text-xs text-base-content/60 text-center">
              Opens in a secure government payment page
            </p>
          </div>
        </div>

        <div className="card bg-base-100 shadow-xl border border-base-200">
          <div className="card-body space-y-3">
            <div className="flex items-center gap-2">
              <span className="text-2xl">🏠</span>
              <div>
                <p className="text-xs uppercase tracking-widest text-secondary/80">Local GS</p>
                <h3 className="card-title">Payments to GS Office</h3>
              </div>
            </div>
            <p className="text-sm leading-relaxed">
              Settle local GS fees (certificates, letters, etc.). Pay at the GS office or via the instructed bank
              deposit/QR method and keep your receipt.
            </p>
            <div className="bg-base-200 rounded-lg p-3 text-sm space-y-1">
              <div className="flex items-start gap-2">
                <span>🧾</span>
                <span>Write your request ID or NIC on the payment slip.</span>
              </div>
              <div className="flex items-start gap-2">
                <span>📄</span>
                <span>Keep a photo/PDF of the receipt for verification.</span>
              </div>
              <div className="flex items-start gap-2">
                <span>📨</span>
                <span>Send proof to the GS after paying.</span>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
              <a
                href="tel:+94"
                className="btn btn-outline btn-secondary w-full gap-2"
              >
                <span>📞</span> Call GS Office
              </a>
              <button
                onClick={scrollToUpload}
                className="btn btn-outline w-full gap-2"
              >
                <span>📤</span> Upload Payment Proof
              </button>
            </div>
            <p className="text-xs text-base-content/60">
              If you already paid via GovPay, share the receipt reference with the GS for faster approval.
            </p>
          </div>
        </div>
      </div>

      <div ref={uploadSectionRef} className="card bg-gradient-to-br from-success/5 to-accent/5 shadow-xl border border-success/20">
        <div className="card-body">
          <div className="flex items-center gap-2 mb-3">
            <span className="text-2xl">📤</span>
            <div>
              <h3 className="card-title">Upload Payment Proof</h3>
              <p className="text-sm opacity-70">Already paid? Submit your payment receipt or proof here</p>
            </div>
          </div>

          {error && (
            <div className="alert alert-error text-sm shadow-lg mb-3">
              <span>⚠️ {error}</span>
            </div>
          )}

          {success && (
            <div className="alert alert-success text-sm shadow-lg mb-3">
              <span>✅ {success}</span>
            </div>
          )}

          <form onSubmit={handleUpload} className="space-y-4">
            <div>
              <label className="label">
                <span className="label-text font-semibold">📄 Payment Receipt/Proof</span>
              </label>
              <input
                id="payment-proof-file"
                type="file"
                accept="image/*,.pdf"
                className="file-input file-input-bordered w-full"
                onChange={(e) => setPaymentProof(e.target.files?.[0] || null)}
                required
              />
              <label className="label">
                <span className="label-text-alt">Accepted: Images (JPG, PNG) or PDF files</span>
              </label>
            </div>

            <div>
              <label className="label">
                <span className="label-text font-semibold">💳 Transaction Reference/ID</span>
              </label>
              <input
                type="text"
                className="input input-bordered w-full"
                placeholder="e.g., TXN123456, Bank slip number"
                value={transactionRef}
                onChange={(e) => setTransactionRef(e.target.value)}
                required
              />
            </div>

            <div>
              <label className="label">
                <span className="label-text font-semibold">📝 Payment Description</span>
              </label>
              <textarea
                className="textarea textarea-bordered w-full"
                rows={3}
                placeholder="Describe what you paid for (e.g., Certificate fee for Request #123, Land registration fee)"
                value={paymentDescription}
                onChange={(e) => setPaymentDescription(e.target.value)}
                required
              />
            </div>

            <button
              type="submit"
              className="btn btn-success w-full gap-2"
              disabled={uploading || !paymentProof}
            >
              {uploading ? (
                <>
                  <span className="loading loading-spinner loading-sm"></span> Uploading...
                </>
              ) : (
                <>
                  <span>📤</span> Submit Payment Proof
                </>
              )}
            </button>
          </form>
        </div>
      </div>

      <div className="alert alert-info shadow-lg">
        <span className="text-sm">
          Need help? Contact your GS office before paying if you are unsure about the amount or reference details.
        </span>
      </div>

      <div className="card bg-base-100 shadow-xl border border-base-200">
        <div className="card-body">
          <div className="flex items-center gap-2 mb-3">
            <span className="text-2xl">🧾</span>
            <div>
              <h3 className="card-title">My Payment Proofs</h3>
              <p className="text-sm opacity-70">Track approval status from your GS</p>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="table table-sm w-full">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Reference</th>
                  <th>Description</th>
                  <th>File</th>
                  <th>Status</th>
                  <th>Submitted</th>
                </tr>
              </thead>
              <tbody>
                {myProofs.map((p) => (
                  <tr key={p.id}>
                    <td>{p.id}</td>
                    <td className="font-mono text-xs">{p.transactionReference}</td>
                    <td className="text-xs">{p.description}</td>
                    <td className="text-xs">{p.originalFileName || "(no file)"}</td>
                    <td>
                      {p.status === "PENDING" && <span className="badge badge-warning">Pending</span>}
                      {p.status === "VERIFIED" && <span className="badge badge-success">Verified</span>}
                      {p.status === "REJECTED" && <span className="badge badge-error">Rejected</span>}
                    </td>
                    <td className="text-xs">{new Date(p.createdAt).toLocaleString()}</td>
                  </tr>
                ))}
                {myProofs.length === 0 && (
                  <tr>
                    <td colSpan={6} className="text-center text-sm opacity-60 py-4">No proofs submitted yet.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CitizenPaymentsPage;

