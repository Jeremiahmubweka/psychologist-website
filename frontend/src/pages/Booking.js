// frontend/pages/Booking.js
import React, { useState } from "react";
import axios from "axios";

function Booking() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    message: ""
  });

  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("Submitting...");

    try {
      const response = await axios.post("http://localhost:5000/api/bookings", form);
      console.log(response.data);

      setStatus("Appointment request submitted successfully!");

      setForm({ name: "", email: "", phone: "", date: "", message: "" });
    } catch (error) {
      console.error(error);
      setStatus("There was an error submitting your request. Please try again.");
    }
  };

  return (
    <div className="container">
      <h1 style={{ marginBottom: "30px" }}>Book an Appointment</h1>

      {status && <p>{status}</p>}

      <form
        onSubmit={handleSubmit}
        style={{ maxWidth: "600px", display: "flex", flexDirection: "column", gap: "20px" }}
      >
        <input
          type="text"
          name="name"
          placeholder="Full Name"
          value={form.name}
          onChange={handleChange}
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Email Address"
          value={form.email}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="phone"
          placeholder="Phone Number"
          value={form.phone}
          onChange={handleChange}
          required
        />

        <input
          type="date"
          name="date"
          value={form.date}
          onChange={handleChange}
          required
        />

        <textarea
          name="message"
          placeholder="Brief message..."
          rows="4"
          value={form.message}
          onChange={handleChange}
        />

        <button className="btn btn-primary" type="submit">
          Submit Request
        </button>
      </form>
    </div>
  );
}

export default Booking;