import React, { useEffect, useState } from "react";
import axios from "axios";

function AdminBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch all bookings
  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const response = await axios.get("http://localhost:5000/api/bookings");
      setBookings(response.data);
      setLoading(false);
    } catch (err) {
      console.error(err);
      setError("Failed to fetch bookings.");
      setLoading(false);
    }
  };

  // Delete booking by ID
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this booking?")) return;

    try {
      await axios.delete(`http://localhost:5000/api/bookings/${id}`);
      setBookings(bookings.filter((booking) => booking._id !== id)); // update frontend state
      alert("Booking deleted successfully!");
    } catch (err) {
      console.error(err);
      alert("Failed to delete booking.");
    }
  };

  if (loading) return <p>Loading bookings...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div className="container">
      <h1 style={{ marginBottom: "20px" }}>All Bookings</h1>

      {bookings.length === 0 ? (
        <p>No bookings found.</p>
      ) : (
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr>
              <th style={{ border: "1px solid #ddd", padding: "8px" }}>Name</th>
              <th style={{ border: "1px solid #ddd", padding: "8px" }}>Email</th>
              <th style={{ border: "1px solid #ddd", padding: "8px" }}>Phone</th>
              <th style={{ border: "1px solid #ddd", padding: "8px" }}>Date</th>
              <th style={{ border: "1px solid #ddd", padding: "8px" }}>Message</th>
              <th style={{ border: "1px solid #ddd", padding: "8px" }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {bookings.map((booking) => (
              <tr key={booking._id}>
                <td style={{ border: "1px solid #ddd", padding: "8px" }}>{booking.name}</td>
                <td style={{ border: "1px solid #ddd", padding: "8px" }}>{booking.email}</td>
                <td style={{ border: "1px solid #ddd", padding: "8px" }}>{booking.phone}</td>
                <td style={{ border: "1px solid #ddd", padding: "8px" }}>{booking.date}</td>
                <td style={{ border: "1px solid #ddd", padding: "8px" }}>{booking.message}</td>
                <td style={{ border: "1px solid #ddd", padding: "8px" }}>
                  <button
                    className="btn btn-secondary"
                    onClick={() => handleDelete(booking._id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default AdminBookings;