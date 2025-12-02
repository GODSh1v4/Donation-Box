import React, { useState } from "react";
import "./App.css";

function App() {
  const [form, setForm] = useState({
    donorName: "",
    donorEmail: "",
    donorPhone: "",
    donationType: "MONEY",
    amount: "",
    paymentMethod: "UPI",
    paymentProvider: "",
    notes: "",
  });

  const [message, setMessage] = useState("");
  const [showThankYou, setShowThankYou] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    try {
      const res = await fetch("http://localhost:5000/api/donations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          amount: form.amount ? Number(form.amount) : undefined,
        }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Failed to save donation");
      }

      setMessage("Donation saved successfully!");
      setShowThankYou(true);

      setForm({
        donorName: "",
        donorEmail: "",
        donorPhone: "",
        donationType: "MONEY",
        amount: "",
        paymentMethod: "UPI",
        paymentProvider: "",
        notes: "",
      });
    } catch (err) {
      setMessage(err.message);
    }
  };

  const handleCloseThankYou = () => {
    setShowThankYou(false);
  };

  return (
    <>
      <div className="app-container">
        <h1 className="app-title">
          <span className="app-title-glow"></span>
          Donation Box
        </h1>
        <p className="app-subtitle">
          Please fill your details and choose how you want to donate.
        </p>

        {message && (
          <p
            className={`message ${
              message.includes("successfully") ? "success" : "error"
            }`}
          >
            {message}
          </p>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Name</label>
            <input
              name="donorName"
              value={form.donorName}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Email</label>
            <input
              name="donorEmail"
              type="email"
              value={form.donorEmail}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Phone</label>
            <input
              name="donorPhone"
              value={form.donorPhone}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Donation Type</label>
            <select
              name="donationType"
              value={form.donationType}
              onChange={handleChange}
            >
              <option value="MONEY">Money</option>
              <option value="FOOD">Food</option>
              <option value="CLOTHES">Clothes</option>
              <option value="OTHER">Other</option>
            </select>
          </div>

          {form.donationType === "MONEY" && (
            <div className="form-group">
              <label>Amount</label>
              <input
                name="amount"
                type="number"
                value={form.amount}
                onChange={handleChange}
              />
            </div>
          )}

          <div className="form-group">
            <label>Payment Method</label>
            <select
              name="paymentMethod"
              value={form.paymentMethod}
              onChange={handleChange}
            >
              <option value="UPI">UPI</option>
              <option value="CARD">Card</option>
              <option value="CASH">Cash</option>
              <option value="OTHER">Other</option>
            </select>
          </div>

          {form.paymentMethod === "UPI" && (
            <div className="qr-section">
              <p>Scan this QR to complete your UPI payment.</p>
              <img src="/upi-qr.jpg" alt="UPI QR code" />
            </div>
          )}

          <div className="form-group">
            <label>Payment Provider (GPay, PhonePe, etc.)</label>
            <input
              name="paymentProvider"
              value={form.paymentProvider}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Notes</label>
            <textarea
              name="notes"
              value={form.notes}
              onChange={handleChange}
            />
          </div>

          <button className="button-primary" type="submit">
            Submit Donation
          </button>
        </form>
      </div>

      {showThankYou && (
        <div className="thankyou-backdrop" onClick={handleCloseThankYou}>
          <div
            className="thankyou-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <h2>Thank you for your donation!</h2>
            <p>Your support helps us continue this work.</p>
            <button className="button-primary" onClick={handleCloseThankYou}>
              Close
            </button>
          </div>
        </div>
      )}
    </>
  );
}

export default App;
