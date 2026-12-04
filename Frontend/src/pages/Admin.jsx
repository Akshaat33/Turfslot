import axios from "axios";
import { API } from "../api";
import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import Header from "../components/Header";
import BookingRow from "../componentsadmin/BookingRow";

export default function Admin() {
  const token = localStorage.getItem("token");
  const [bookings, setBookings] = useState([]);
  const [message, setMessage] = useState("");

  // the backend sends ALL bookings only if this user is the owner
  useEffect(() => {
    if (!token) return;
    axios
      .get(`${API}/api/bookings`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => setBookings(res.data))
      .catch((error) => setMessage(error.response?.data?.message || "Server error"));
  }, [token]);

  if (!token) return <Navigate to="/login" />;

  const cancel = async (id) => {
    if (!window.confirm("Cancel this booking?")) return;
    try {
      await axios.delete(`${API}/api/bookings/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setBookings(bookings.filter((b) => b.id !== id));
    } catch (error) {
      setMessage(error.response?.data?.message || "Server error");
    }
  };

  return (
    <div className="space-y-3">
      <Header title="All bookings" />
      <p className="text-sm text-red-700">{message}</p>
      {bookings.length === 0 && <p>No bookings yet</p>}
      <ul className="space-y-2">
        {bookings.map((b) => (
          <BookingRow key={b.id} booking={b} onCancel={cancel} />
        ))}
      </ul>
    </div>
  );
}
